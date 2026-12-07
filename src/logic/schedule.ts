import { phaseOf, TZ, type Phase } from "./time";

const MINUTE = 60_000;

/** Minutes between experiences, by the phase of the day. */
export const COOLDOWN_MINUTES: Record<Phase, number> = {
  day: 45, // before 10 pm (and after 6 am)
  night: 30, // 10 pm – midnight
  midnight: 20, // midnight – 6 am
};

export function cooldownMinutes(phase: Phase): number {
  return COOLDOWN_MINUTES[phase];
}

/**
 * When does the experience shown at `shownAt` stop being current?
 *
 * The cooldown is anchored to the moment the experience was shown, never to
 * page loads. It starts out as the cooldown of the phase it was shown in. If
 * the clock then crosses into a phase with a *shorter* cooldown (for example
 * 9:50 pm → 10 pm, or 11:50 pm → midnight), the shorter one applies from that
 * point on: the person is never made to wait longer than the current phase
 * would ask of them. The cooldown never gets longer than it started. And if the
 * clock reaches midnight first, the next story is ready exactly at 12:00 am.
 */
export function nextEligibleAt(shownAt: number, tz: string = TZ): number {
  const startPhase = phaseOf(shownAt, tz);
  const base = cooldownMinutes(startPhase);
  let result = shownAt + base * MINUTE;
  for (let k = 1; k <= base; k++) {
    const t = shownAt + k * MINUTE;
    const need = Math.min(base, cooldownMinutes(phaseOf(t, tz)));
    if (k >= need) {
      result = t;
      break;
    }
  }
  // 12:00 am is special: whatever was shown before midnight, the midnight story is
  // ready at 12:00 sharp. It is never made to wait for the old cooldown to run out.
  if (startPhase !== "midnight") {
    for (let k = 1; k <= base; k++) {
      const t = shownAt + k * MINUTE;
      if (phaseOf(t, tz) === "midnight" && phaseOf(t - MINUTE, tz) !== "midnight") {
        const boundary = Math.floor(t / MINUTE) * MINUTE;
        if (boundary < result) result = boundary;
        break;
      }
    }
  }
  return result;
}

export function isEligible(shownAt: number, now: number, tz: string = TZ): boolean {
  return now >= nextEligibleAt(shownAt, tz);
}
