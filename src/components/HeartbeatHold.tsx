import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Press and hold. It pulses like a slow heartbeat and, on phones that support it,
 * gives a soft vibration in rhythm. It's honest about what it is: a rhythm to settle
 * into, not a live signal from anyone.
 */
export function HeartbeatHold() {
  const [holding, setHolding] = useState(false);
  const [secs, setSecs] = useState(0);
  const timer = useRef<number | null>(null);
  const beat = useRef<number | null>(null);

  const vibrate = (p: number | number[]) => {
    try {
      navigator.vibrate?.(p);
    } catch {
      /* not supported: the visual pulse still works */
    }
  };

  const stop = () => {
    if (timer.current) window.clearInterval(timer.current);
    if (beat.current) window.clearInterval(beat.current);
    timer.current = beat.current = null;
    vibrate(0);
    setHolding(false);
  };

  const start = () => {
    if (holding) return;
    setHolding(true);
    setSecs(0);
    const t0 = Date.now();
    timer.current = window.setInterval(() => setSecs(Math.floor((Date.now() - t0) / 1000)), 250);
    vibrate([40, 140, 40]);
    beat.current = window.setInterval(() => vibrate([40, 140, 40]), 1500);
  };

  useEffect(() => stop, []); // eslint-disable-line react-hooks/exhaustive-deps

  const line =
    secs >= 8
      ? "Stay as long as you like. There's no rush here."
      : secs >= 4
        ? "Breathe out slowly. You're okay right now."
        : holding
          ? "Let this be the rhythm of me thinking of you."
          : "Press and hold.";

  return (
    <div className="flex flex-col items-center">
      <motion.button
        type="button"
        aria-pressed={holding}
        aria-label="Hold to feel a slow heartbeat"
        onPointerDown={start}
        onPointerUp={stop}
        onPointerCancel={stop}
        onPointerLeave={() => holding && stop()}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            holding ? stop() : start();
          }
        }}
        onContextMenu={(e) => e.preventDefault()}
        animate={holding ? { scale: [1, 1.16, 1, 1.1, 1] } : { scale: 1 }}
        transition={holding ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
        className="flex h-36 w-36 touch-none select-none items-center justify-center rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #ffd6de, #e98aa3 65%, #b4507a)",
          boxShadow: holding ? "0 0 90px 20px rgba(245,174,190,.55)" : "0 0 50px 6px rgba(245,174,190,.35)",
          WebkitTouchCallout: "none",
        }}
      >
        <span className="text-5xl" aria-hidden="true">
          🤍
        </span>
      </motion.button>
      <p className="mt-5 min-h-[3rem] max-w-xs text-center text-[1.05rem] text-white/85" aria-live="polite">
        {line}
      </p>
    </div>
  );
}
