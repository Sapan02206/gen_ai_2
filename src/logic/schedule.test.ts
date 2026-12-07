import { describe, expect, it } from "vitest";
import { stories as experiences } from "../data/stories";
import type { RotationItem } from "../types";
import { cooldownMinutes, isEligible, nextEligibleAt } from "./schedule";
import { pickNext, resolveExperience, ROTATION_KEY, suitableFor } from "./rotation";
import { memoryStore } from "./storage";
import { kolkataToMs, nightProgress, phaseOf, timeSlot, wallTime } from "./time";

const MIN = 60_000;
/** An India wall-clock time on 5 Dec 2026 (plus optional day offset). */
const at = (h: number, m = 0, dayOffset = 0) => kolkataToMs(2026, 12, 5 + dayOffset, h, m);

/** Deterministic pseudo-random generator so the tests are repeatable. */
function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const fakeLibrary = (n: number): RotationItem[] => Array.from({ length: n }, (_, i) => ({ id: `x-${i}` }));

describe("time zone handling (Asia/Kolkata)", () => {
  it("reads IST wall time from an absolute instant, whatever the device zone", () => {
    // 2026-12-05T17:00:00Z is 22:30 in India.
    const ms = Date.UTC(2026, 11, 5, 17, 0, 0);
    expect(wallTime(ms)).toMatchObject({ year: 2026, month: 12, day: 5, hour: 22, minute: 30 });
    expect(phaseOf(ms)).toBe("night");
    // 18:30Z is exactly midnight in India, and it's already the next day there.
    const mid = Date.UTC(2026, 11, 5, 18, 30, 0);
    expect(wallTime(mid)).toMatchObject({ day: 6, hour: 0, minute: 0 });
    expect(phaseOf(mid)).toBe("midnight");
  });

  it("classifies the phase boundaries exactly", () => {
    expect(phaseOf(at(5, 59))).toBe("midnight");
    expect(phaseOf(at(6, 0))).toBe("day");
    expect(phaseOf(at(21, 59))).toBe("day");
    expect(phaseOf(at(22, 0))).toBe("night");
    expect(phaseOf(at(23, 59))).toBe("night");
    expect(phaseOf(at(24, 0))).toBe("midnight");
    expect(phaseOf(at(0, 0, 1))).toBe("midnight");
  });

  it("maps phases to the required cooldowns", () => {
    expect(cooldownMinutes("day")).toBe(45);
    expect(cooldownMinutes("night")).toBe(30);
    expect(cooldownMinutes("midnight")).toBe(20);
  });

  it("assigns time slots", () => {
    expect(timeSlot(at(7))).toBe("morning");
    expect(timeSlot(at(13))).toBe("afternoon");
    expect(timeSlot(at(19))).toBe("evening");
    expect(timeSlot(at(22, 30))).toBe("night");
    expect(timeSlot(at(2))).toBe("midnight");
  });

  it("eases the night look in from 10 pm and out by 7 am", () => {
    expect(nightProgress(at(21, 59))).toBe(0);
    expect(nightProgress(at(22, 0))).toBe(0);
    expect(nightProgress(at(22, 30))).toBeCloseTo(0.5, 5);
    expect(nightProgress(at(23, 0))).toBe(1);
    expect(nightProgress(at(3, 0))).toBe(1);
    expect(nightProgress(at(6, 30))).toBeCloseTo(0.5, 5);
    expect(nightProgress(at(7, 0))).toBe(0);
  });
});

describe("cooldown calculation", () => {
  it("waits 45 minutes in normal hours", () => {
    const shown = at(14, 0);
    expect(nextEligibleAt(shown)).toBe(shown + 45 * MIN);
    expect(isEligible(shown, shown + 44 * MIN + 59_000)).toBe(false);
    expect(isEligible(shown, shown + 45 * MIN)).toBe(true);
  });

  it("waits 30 minutes between 10 pm and midnight", () => {
    const shown = at(22, 10);
    expect(nextEligibleAt(shown)).toBe(shown + 30 * MIN);
  });

  it("waits 20 minutes between midnight and 6 am", () => {
    const shown = at(2, 0);
    expect(nextEligibleAt(shown)).toBe(shown + 20 * MIN);
  });

  it("handles the 10 pm transition: shown 9:50 pm becomes available at 10:20 pm, not 10:35", () => {
    expect(nextEligibleAt(at(21, 50))).toBe(at(22, 20));
  });

  it("12:00 am is special: shown 11:50 pm, the midnight story is ready at exactly 12:00", () => {
    expect(nextEligibleAt(at(23, 50))).toBe(at(0, 0, 1));
  });

  it("12:00 am is special: shown 11:59 pm, the midnight story is ready one minute later", () => {
    expect(nextEligibleAt(at(23, 59))).toBe(at(0, 0, 1));
  });

  it("a story shown early in the night is not cut short by midnight", () => {
    expect(nextEligibleAt(at(22, 10))).toBe(at(22, 40));
    expect(nextEligibleAt(at(23, 20))).toBe(at(23, 50));
  });

  it("handles the midnight transition: shown 11:40 pm becomes available exactly at midnight", () => {
    expect(nextEligibleAt(at(23, 40))).toBe(at(0, 0, 1));
  });

  it("never lengthens the wait when morning arrives: shown 5:50 am is ready at 6:10 am", () => {
    expect(nextEligibleAt(at(5, 50))).toBe(at(6, 10));
  });

  it("is monotonic: once eligible, always eligible later", () => {
    for (let h = 0; h < 24; h++) {
      const shown = at(h, 7);
      let became = false;
      for (let k = 0; k <= 120; k++) {
        const el = isEligible(shown, shown + k * MIN);
        if (became) expect(el).toBe(true);
        if (el) became = true;
      }
      expect(became).toBe(true);
    }
  });
});

describe("refresh persistence and revisits", () => {
  it("shows the same experience on refresh and on revisits after 5, 10 and 15 minutes", () => {
    const storage = memoryStore();
    const t0 = at(14, 0);
    const first = resolveExperience({ now: t0, library: experiences, storage, rng: seeded(7) });
    expect(first.isNew).toBe(true);

    for (const minutes of [0, 1, 5, 10, 15, 30, 44]) {
      const again = resolveExperience({ now: t0 + minutes * MIN, library: experiences, storage, rng: seeded(99) });
      expect(again.isNew).toBe(false);
      expect(again.experience.id).toBe(first.experience.id);
      expect(again.state.shownAt).toBe(t0);
    }
  });

  it("does not move the cooldown when she refreshes repeatedly", () => {
    const storage = memoryStore();
    const t0 = at(14, 0);
    const first = resolveExperience({ now: t0, library: experiences, storage });
    // Hammer refresh every minute for 44 minutes: the timestamp must not slide forward.
    for (let k = 1; k <= 44; k++) {
      const r = resolveExperience({ now: t0 + k * MIN, library: experiences, storage });
      expect(r.state.shownAt).toBe(t0);
      expect(r.experience.id).toBe(first.experience.id);
    }
    const next = resolveExperience({ now: t0 + 45 * MIN, library: experiences, storage });
    expect(next.isNew).toBe(true);
    expect(next.experience.id).not.toBe(first.experience.id);
    expect(next.state.shownAt).toBe(t0 + 45 * MIN);
  });

  it("persists id, timestamp and seen list in storage", () => {
    const storage = memoryStore();
    const r = resolveExperience({ now: at(10, 0), library: experiences, storage });
    const raw = JSON.parse(storage.getItem(ROTATION_KEY) as string);
    expect(raw.currentId).toBe(r.experience.id);
    expect(raw.shownAt).toBe(at(10, 0));
    expect(raw.seen).toEqual([r.experience.id]);
  });

  it("recovers from corrupted storage", () => {
    const storage = memoryStore();
    storage.setItem(ROTATION_KEY, "{not json");
    const r = resolveExperience({ now: at(10, 0), library: experiences, storage });
    expect(r.isNew).toBe(true);
    storage.setItem(ROTATION_KEY, JSON.stringify({ version: 1, currentId: "gone", shownAt: at(10, 0), seen: ["gone"] }));
    const r2 = resolveExperience({ now: at(10, 5), library: experiences, storage });
    expect(r2.isNew).toBe(true);
    expect(experiences.some((e) => e.id === r2.experience.id)).toBe(true);
  });

  it("does not freeze if the device clock was set far into the past", () => {
    const storage = memoryStore();
    const future = at(10, 0, 30); // saved with a date 30 days ahead
    storage.setItem(ROTATION_KEY, JSON.stringify({ version: 1, currentId: experiences[0].id, shownAt: future, seen: [experiences[0].id] }));
    const now = at(10, 0);
    const r = resolveExperience({ now, library: experiences, storage });
    expect(r.state.shownAt).toBe(now);
    expect(r.nextAt).toBe(now + 45 * MIN);
  });
});

describe("full-day simulation across midnight", () => {
  it("follows 45 / 30 / 20 minute rules through a whole day, with no early changes", () => {
    const storage = memoryStore();
    const rng = seeded(3);
    let now = at(18, 0);
    const end = at(8, 0, 1);
    let last = resolveExperience({ now, library: experiences, storage, rng });
    let changes = 0;
    // Visit every single minute: the experience may change only when eligible.
    for (; now <= end; now += MIN) {
      const r = resolveExperience({ now, library: experiences, storage, rng });
      if (r.isNew) {
        changes++;
        // Visiting every minute, a new story must appear at exactly the first eligible minute.
        expect(now).toBe(nextEligibleAt(last.state.shownAt));
        expect((now - last.state.shownAt) / MIN).toBeLessThanOrEqual(cooldownMinutes(phaseOf(last.state.shownAt)));
        last = r;
      } else {
        expect(r.experience.id).toBe(last.experience.id);
      }
    }
    // 14 hours: between 14 * 60 / 45 and 14 * 60 / 20 changes.
    expect(changes).toBeGreaterThan(20);
    expect(changes).toBeLessThan(45);
  });
});

describe("no repeats until the library is exhausted", () => {
  it("cycles through a small library without repeating, then starts again with the oldest", () => {
    const lib = fakeLibrary(12);
    const storage = memoryStore();
    const rng = seeded(11);
    const ids: string[] = [];
    let now = at(10, 0);
    for (let i = 0; i < 36; i++) {
      const r = resolveExperience({ now, library: lib, storage, rng });
      expect(r.isNew).toBe(true);
      ids.push(r.experience.id);
      now = r.nextAt;
    }
    for (let c = 0; c < 3; c++) {
      expect(new Set(ids.slice(c * 12, c * 12 + 12)).size).toBe(12);
    }
    // Second lap starts with whichever was shown longest ago: the very first one.
    expect(ids[12]).toBe(ids[0]);
  });

  it("never repeats the current experience back-to-back", () => {
    const lib = fakeLibrary(3);
    const storage = memoryStore();
    let now = at(10, 0);
    let prev = "";
    for (let i = 0; i < 40; i++) {
      const r = resolveExperience({ now, library: lib, storage, rng: seeded(i + 1) });
      expect(r.experience.id).not.toBe(prev);
      prev = r.experience.id;
      now = r.nextAt;
    }
  });

  it("shows every suitable experience once before any repeat in the real library (afternoon)", () => {
    const now = at(14, 0);
    const suitable = suitableFor(experiences, "afternoon");
    const seen: string[] = [];
    const rng = seeded(5);
    let current: string | undefined;
    const drawn: string[] = [];
    for (let i = 0; i < suitable.length; i++) {
      const e = pickNext({ now, library: experiences, seen, currentId: current, rng });
      drawn.push(e.id);
      seen.push(e.id);
      current = e.id;
    }
    expect(new Set(drawn).size).toBe(suitable.length);
  });
});

describe("time-of-day suitability", () => {
  it("never shows midnight-only content at noon, or morning-only content at midnight", () => {
    const rng = seeded(21);
    for (let i = 0; i < 300; i++) {
      const noon = pickNext({ now: at(13, 0), library: experiences, seen: [], rng });
      if (noon.times) expect(noon.times).toContain("afternoon");
      const mid = pickNext({ now: at(2, 0), library: experiences, seen: [], rng });
      if (mid.times) expect(mid.times.some((t) => t === "midnight" || t === "night")).toBe(true);
    }
  });

  it("leans towards midnight content at 2 am", () => {
    const rng = seeded(8);
    let tagged = 0;
    const n = 400;
    for (let i = 0; i < n; i++) {
      const e = pickNext({ now: at(2, 0), library: experiences, seen: [], rng });
      if (e.times) tagged++;
    }
    expect(tagged / n).toBeGreaterThan(0.5);
  });
});


describe("stories only appear at their own hour", () => {
  it("only midnight stories are ever chosen between 12:00 am and 6 am", () => {
    const rng = seeded(31);
    for (let h = 0; h < 6; h++) {
      for (let i = 0; i < 80; i++) {
        const st = pickNext({ now: at(h, (i * 7) % 60, 1), library: experiences, seen: [], rng });
        expect(st.id.startsWith("mn-")).toBe(true);
      }
    }
  });

  it("midnight stories never appear before 12:00 am or after 6 am", () => {
    const rng = seeded(32);
    for (const h of [6, 9, 12, 15, 18, 21, 22, 23]) {
      for (let i = 0; i < 80; i++) {
        const st = pickNext({ now: at(h, (i * 7) % 60), library: experiences, seen: [], rng });
        expect(st.id.startsWith("mn-")).toBe(false);
      }
    }
  });

  it("the first story after midnight is a midnight story, and is new", () => {
    const storage = memoryStore();
    const shown = resolveExperience({ now: at(23, 50), library: experiences, storage, rng: seeded(2) });
    expect(shown.experience.id.startsWith("mn-")).toBe(false);
    const before = resolveExperience({ now: at(23, 59), library: experiences, storage });
    expect(before.isNew).toBe(false);
    expect(before.experience.id).toBe(shown.experience.id);
    const after = resolveExperience({ now: at(0, 0, 1), library: experiences, storage, rng: seeded(3) });
    expect(after.isNew).toBe(true);
    expect(after.experience.id.startsWith("mn-")).toBe(true);
  });

  it("a night story (10 pm-12) is chosen between 10 pm and midnight", () => {
    const rng = seeded(33);
    for (let i = 0; i < 60; i++) {
      const st = pickNext({ now: at(22, i % 60), library: experiences, seen: [], rng });
      expect(st.id.startsWith("ni-") || st.id.startsWith("ev-")).toBe(true);
    }
  });
});
