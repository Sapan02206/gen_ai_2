import type { RotationItem, TimeTag } from "../types";
import { readJSON, writeJSON, type KV } from "./storage";
import { nextEligibleAt } from "./schedule";
import { timeSlot, TZ } from "./time";

export const ROTATION_KEY = "rotation.v1";

export interface RotationState {
  version: 1;
  /** Id of the experience currently on display. */
  currentId: string;
  /** Epoch ms when `currentId` first appeared. The cooldown is measured from here. */
  shownAt: number;
  /**
   * Every id ever shown, oldest first, each id at most once. The last entry is
   * the most recently shown. Once every id is in here, the library has been
   * exhausted and the oldest ones start coming round again.
   */
  seen: string[];
}

export interface Resolved<T extends RotationItem> {
  state: RotationState;
  experience: T;
  /** True when this call generated a new experience. */
  isNew: boolean;
  /** When the next experience becomes available. */
  nextAt: number;
}

const ACCEPTED: Record<TimeTag, TimeTag[]> = {
  morning: ["morning"],
  afternoon: ["afternoon"],
  evening: ["evening"],
  night: ["night"],
  midnight: ["midnight"],
};

const TAGGED_WEIGHT = 6;

/** Experiences suited to this moment: untagged ones, plus ones tagged for it. */
export function suitableFor<T extends RotationItem>(library: T[], slot: TimeTag): T[] {
  const ok = ACCEPTED[slot];
  return library.filter((e) => !e.times || e.times.some((t) => ok.includes(t)));
}

/**
 * Chooses the next experience.
 *  1. Never repeats until every suitable experience has been shown once.
 *  2. Night (10 pm-12) and midnight (12-6 am) have their own separate pools, so the
 *     midnight stories only ever appear after 12:00. Within a pool, items tagged for
 *     the exact slot are six times as likely as the rest.
 *  3. If every suitable one has already been seen (e.g. a long run of nights),
 *     the one seen longest ago comes back first.
 */
export function pickNext<T extends RotationItem>(opts: {
  now: number;
  library: T[];
  seen: string[];
  currentId?: string;
  rng?: () => number;
  tz?: string;
}): T {
  const { now, library, seen, currentId, rng = Math.random, tz = TZ } = opts;
  const slot = timeSlot(now, tz);
  let pool = suitableFor(library, slot).filter((e) => e.id !== currentId);
  if (pool.length === 0) pool = library.filter((e) => e.id !== currentId);
  if (pool.length === 0) return library[0];

  const seenSet = new Set(seen);
  const unseen = pool.filter((e) => !seenSet.has(e.id));

  if (unseen.length > 0) {
    const ok = ACCEPTED[slot];
    const weight = (e: T) => (e.times && e.times.some((t) => ok.includes(t)) ? TAGGED_WEIGHT : 1);
    const total = unseen.reduce((s, e) => s + weight(e), 0);
    let r = rng() * total;
    for (const e of unseen) {
      r -= weight(e);
      if (r < 0) return e;
    }
    return unseen[unseen.length - 1];
  }

  // Everything suitable has been seen: bring back the one seen longest ago.
  const order = new Map(seen.map((id, i) => [id, i]));
  return pool.reduce((best, e) => ((order.get(e.id) ?? -1) < (order.get(best.id) ?? -1) ? e : best), pool[0]);
}

function isRotationState(v: unknown): v is RotationState {
  if (typeof v !== "object" || v === null) return false;
  const s = v as Record<string, unknown>;
  return (
    s.version === 1 &&
    typeof s.currentId === "string" &&
    typeof s.shownAt === "number" &&
    Number.isFinite(s.shownAt) &&
    Array.isArray(s.seen) &&
    s.seen.every((x) => typeof x === "string")
  );
}

const DAY = 86_400_000;

/**
 * The single entry point. Call it on load, on tab focus, and whenever the page
 * becomes visible again. It only generates a new experience when the cooldown,
 * measured from the previous experience's timestamp, has expired.
 */
export function resolveExperience<T extends RotationItem>(opts: {
  now: number;
  library: T[];
  storage: KV;
  key?: string;
  rng?: () => number;
  tz?: string;
}): Resolved<T> {
  const { now, library, storage, key = ROTATION_KEY, rng, tz = TZ } = opts;
  const byId = new Map(library.map((e) => [e.id, e]));
  const saved = readJSON<RotationState | null>(storage, key, null, isRotationState as (v: unknown) => v is RotationState | null);

  const create = (previous: RotationState | null): Resolved<T> => {
    const seen = (previous?.seen ?? []).filter((id) => byId.has(id));
    const exp = pickNext({ now, library, seen, currentId: previous?.currentId, rng, tz });
    const state: RotationState = {
      version: 1,
      currentId: exp.id,
      shownAt: now,
      seen: [...seen.filter((id) => id !== exp.id), exp.id],
    };
    writeJSON(storage, key, state);
    return { state, experience: exp, isNew: true, nextAt: nextEligibleAt(now, tz) };
  };

  // First visit, or storage was cleared / corrupted / points at a removed experience.
  if (!saved || !byId.has(saved.currentId)) return create(saved);

  let { shownAt } = saved;
  // The device clock was set far into the past since we last saved: don't freeze for days.
  if (shownAt - now > DAY) {
    shownAt = now;
    writeJSON(storage, key, { ...saved, shownAt });
  }

  const nextAt = nextEligibleAt(shownAt, tz);
  if (now >= nextAt) return create(saved);

  return {
    state: { ...saved, shownAt },
    experience: byId.get(saved.currentId) as T,
    isNew: false,
    nextAt,
  };
}
