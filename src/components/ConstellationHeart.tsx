import { motion } from "framer-motion";
import { useMemo } from "react";

interface Props {
  /** Total stars (chapters + finale). */
  total: number;
  /** How many are lit right now. */
  lit: number;
  size?: number;
}

/** A heart made of stars. One lights per chapter; the last one closes the heart. */
export function ConstellationHeart({ total, lit, size = 150 }: Props) {
  // Always draw a full 16-star heart, and light it in proportion to progress,
  // so even a few chapters trace a recognisable arc and the last one closes it.
  const M = 16;
  const points = useMemo(() => {
    // Classic heart curve, sampled evenly, scaled into a 200 x 180 box.
    return Array.from({ length: M }, (_, i) => {
      const t = Math.PI + (i / M) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      return { x: 100 + x * 5.2, y: 88 + y * 5.2 };
    });
  }, []);

  const complete = lit >= total;
  const litCount = complete ? M : Math.round((Math.min(lit, total) / total) * M);
  const litPoints = points.slice(0, litCount);
  const path = litPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + (complete ? " Z" : "");

  return (
    <svg
      viewBox="0 0 200 180"
      width={size}
      height={size * 0.9}
      role="img"
      aria-label={`${Math.min(lit, total)} of ${total} stars lit`}
    >
      {complete && (
        <motion.path
          d={path}
          fill="rgba(245,174,190,0.18)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6 }}
        />
      )}
      <motion.path
        d={path}
        fill="none"
        stroke="rgba(255,236,214,0.55)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ d: path }}
        transition={{ duration: 0.8 }}
      />
      {points.map((p, i) => {
        const on = i < litCount;
        return (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            initial={false}
            animate={{ r: on ? 4 : 2, opacity: on ? 1 : 0.35, fill: on ? "#fff3d6" : "#b9a8e8" }}
            transition={{ duration: 0.9 }}
            style={{ filter: on ? "drop-shadow(0 0 6px rgba(255,236,190,.95))" : undefined }}
          />
        );
      })}
    </svg>
  );
}
