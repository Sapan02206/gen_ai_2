import { useCallback, useEffect, useState } from "react";
import { stories } from "./data/stories";
import { getNow } from "./logic/clock";
import { resolveExperience, ROTATION_KEY, type Resolved } from "./logic/rotation";
import { nightProgress, phaseOf, timeSlot } from "./logic/time";
import { store } from "./state";
import type { Route, Story } from "./types";

/** Wall-clock "now" that refreshes on a gentle tick and whenever the page becomes active. */
export function useNow(tickMs = 20_000): number {
  const [now, setNow] = useState(getNow);
  useEffect(() => {
    const update = () => setNow(getNow());
    const id = window.setInterval(update, tickMs);
    const onVisible = () => {
      if (document.visibilityState === "visible") update();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", update);
      window.removeEventListener("pageshow", update);
    };
  }, [tickMs]);
  return now;
}

/**
 * Drives the experience rotation. Eligibility is recalculated from timestamps on
 * load, on focus, whenever the tab becomes visible again, and when another tab
 * changes the stored state. The timers here only update the on-screen countdown;
 * they are never the source of truth.
 */
export function useExperience() {
  const resolve = useCallback(
    () => resolveExperience({ now: getNow(), library: stories, storage: store, key: ROTATION_KEY }),
    [],
  );
  const [snap, setSnap] = useState<Resolved<Story>>(resolve);
  const [now, setNow] = useState(getNow);

  const sync = useCallback(() => {
    setSnap(resolve());
    setNow(getNow());
  }, [resolve]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") sync();
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key && e.key.endsWith(ROTATION_KEY)) sync();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", sync);
    window.addEventListener("storage", onStorage);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", sync);
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, [sync]);

  // Tick so the countdown stays fresh, and fire once exactly when the cooldown ends.
  useEffect(() => {
    const tick = window.setInterval(() => setNow(getNow()), 20_000);
    const wait = Math.max(0, snap.nextAt - getNow()) + 50;
    const exact = window.setTimeout(() => setNow(getNow()), Math.min(wait, 2_147_000_000));
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(exact);
    };
  }, [snap.nextAt]);

  const ready = now >= snap.nextAt;
  return { ...snap, now, ready, reveal: sync };
}

/** Applies the day/night look to <html>: --night (0..1), data-theme and data-midnight. */
export function useTheme(now: number) {
  useEffect(() => {
    const p = nightProgress(now);
    const root = document.documentElement;
    root.style.setProperty("--night", p.toFixed(3));
    root.dataset.theme = p >= 0.5 ? "night" : "day";
    root.dataset.midnight = phaseOf(now) === "midnight" ? "true" : "false";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", p >= 0.5 ? "#0e1229" : "#f3ead8");
  }, [now]);
  return { phase: phaseOf(now), slot: timeSlot(now), night: nightProgress(now) };
}

export interface HashRoute {
  route: Route;
  param?: string;
}

const ROUTES: Route[] = ["home", "story", "slow", "letters", "surprises", "keepsakes"];

function parseHash(): HashRoute {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/");
  const route = (ROUTES as string[]).includes(parts[0]) ? (parts[0] as Route) : "home";
  return { route, param: parts[1] || undefined };
}

/** A minimal hash router, so the browser's back button works and pages can be bookmarked. */
export function useHashRoute() {
  const [current, setCurrent] = useState<HashRoute>(parseHash);
  useEffect(() => {
    const onChange = () => setCurrent(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const go = useCallback((route: Route, param?: string) => {
    const hash = route === "home" ? "#/" : `#/${route}${param ? `/${param}` : ""}`;
    if (window.location.hash === hash) {
      setCurrent({ route, param });
    } else {
      window.location.hash = hash;
    }
    window.scrollTo({ top: 0 });
  }, []);
  return { ...current, go };
}
