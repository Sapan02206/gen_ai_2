import type { TimeTag } from "../types";

/** All schedule maths is done in this zone, regardless of the device's own zone. */
export const TZ = "Asia/Kolkata";

export interface WallTime {
  year: number;
  month: number; // 1-12
  day: number;
  hour: number; // 0-23
  minute: number;
  second: number;
}

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatter(tz: string): Intl.DateTimeFormat {
  let f = formatters.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    formatters.set(tz, f);
  }
  return f;
}

/** The wall-clock reading in `tz` at the instant `ms` (UTC epoch milliseconds). */
export function wallTime(ms: number, tz: string = TZ): WallTime {
  const parts = formatter(tz).formatToParts(new Date(ms));
  const get = (t: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour") % 24, // some engines report midnight as 24
    minute: get("minute"),
    second: get("second"),
  };
}

/**
 * Converts an India wall-clock reading to epoch milliseconds.
 * India has no daylight saving, so a fixed +05:30 offset is exact. Used by
 * tests and by the ?at= preview mode.
 */
export function kolkataToMs(year: number, month: number, day: number, hour = 0, minute = 0, second = 0): number {
  return Date.UTC(year, month - 1, day, hour, minute, second) - (5 * 60 + 30) * 60_000;
}

export type Phase = "day" | "night" | "midnight";

/** day: 06:00–22:00 · night: 22:00–24:00 · midnight: 00:00–06:00 */
export function phaseOf(ms: number, tz: string = TZ): Phase {
  const { hour } = wallTime(ms, tz);
  if (hour >= 22) return "night";
  if (hour < 6) return "midnight";
  return "day";
}

export function timeSlot(ms: number, tz: string = TZ): TimeTag {
  const { hour } = wallTime(ms, tz);
  if (hour >= 22) return "night";
  if (hour < 6) return "midnight";
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}

/**
 * 0 = full daytime look, 1 = full night look.
 * Ramps up from 22:00 to 23:00, stays at 1 until 06:00, then fades out by 07:00.
 */
export function nightProgress(ms: number, tz: string = TZ): number {
  const { hour, minute } = wallTime(ms, tz);
  const m = hour * 60 + minute;
  let t: number;
  if (m >= 22 * 60 && m < 23 * 60) t = (m - 22 * 60) / 60;
  else if (m >= 23 * 60 || m < 6 * 60) t = 1;
  else if (m < 7 * 60) t = 1 - (m - 6 * 60) / 60;
  else t = 0;
  return t * t * (3 - 2 * t); // smoothstep
}

/** "11:40 pm" in the schedule's time zone. */
export function clockLabel(ms: number, tz: string = TZ): string {
  return new Intl.DateTimeFormat("en-IN", { timeZone: tz, hour: "numeric", minute: "2-digit", hour12: true })
    .format(new Date(ms))
    .toLowerCase();
}

/** "MM-DD" and "YYYY-MM-DD" keys for the calendar day in `tz`. */
export function dayKeys(ms: number, tz: string = TZ): { monthDay: string; full: string } {
  const w = wallTime(ms, tz);
  const mm = String(w.month).padStart(2, "0");
  const dd = String(w.day).padStart(2, "0");
  return { monthDay: `${mm}-${dd}`, full: `${w.year}-${mm}-${dd}` };
}
