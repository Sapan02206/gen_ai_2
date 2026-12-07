import { useMemo } from "react";

interface Props {
  /** True from 00:00 to 06:00: bigger moon, slower, more intimate. */
  midnight: boolean;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Fixed full-screen background: a day gradient, a night gradient that fades in
 * with --night, twinkling stars, a few tiny rising hearts, soft glowing orbs,
 * and (at night) a moon. Everything is decorative and aria-hidden.
 */
export function Ambient({ midnight }: Props) {
  const { stars, hearts, orbs } = useMemo(() => {
    const r = mulberry32(2026);
    return {
      stars: Array.from({ length: 34 }, () => ({
        x: r() * 100,
        y: r() * 100,
        size: 1.5 + r() * 2.5,
        delay: r() * 6,
        dur: 3 + r() * 4,
      })),
      hearts: Array.from({ length: 8 }, (_, i) => ({
        x: 6 + (i * 12 + r() * 8),
        size: 10 + r() * 10,
        delay: r() * 22,
        dur: 20 + r() * 14,
        sway: (r() - 0.5) * 60,
      })),
      orbs: Array.from({ length: 5 }, () => ({
        x: r() * 100,
        y: r() * 100,
        size: 90 + r() * 140,
        delay: r() * 8,
        dur: 14 + r() * 10,
      })),
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-day" />
      <div className="absolute inset-0 bg-night" style={{ opacity: "var(--night)" }} />

      {/* Soft glowing orbs */}
      {orbs.map((o, i) => (
        <span
          key={`o${i}`}
          className="anim absolute rounded-full"
          style={{
            left: `${o.x}%`,
            top: `${o.y}%`,
            width: o.size,
            height: o.size,
            background:
              "radial-gradient(circle, rgba(192,166,230,0.35) 0%, rgba(245,174,190,0.18) 45%, transparent 70%)",
            filter: "blur(18px)",
            opacity: "calc(0.85 - var(--night) * 0.4)",
            animationName: "drift",
            animationDelay: `${o.delay}s`,
            ["--d" as string]: `${o.dur}s`,
          }}
        />
      ))}

      {/* Stars: faint by day, bright at night */}
      <div className="absolute inset-0" style={{ opacity: "calc(0.18 + var(--night) * 0.82)" }}>
        {stars.map((s, i) => (
          <span
            key={`s${i}`}
            className="anim absolute rounded-full"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              background: "#fff6e0",
              boxShadow: "0 0 8px 2px rgba(255, 244, 214, 0.7)",
              animationName: "twinkle",
              animationDelay: `${s.delay}s`,
              ["--d" as string]: `${s.dur}s`,
            }}
          />
        ))}
      </div>

      {/* Tiny hearts floating up */}
      {hearts.map((h, i) => (
        <svg
          key={`h${i}`}
          className="anim absolute"
          viewBox="0 0 24 24"
          width={h.size}
          height={h.size}
          style={{
            left: `${h.x}%`,
            bottom: -30,
            fill: "none",
            stroke: "rgba(233,138,163,0.75)",
            strokeWidth: 1.8,
            animationName: "rise",
            animationTimingFunction: "linear",
            animationDelay: `${h.delay}s`,
            ["--d" as string]: `${h.dur}s`,
            ["--sway" as string]: `${h.sway}px`,
          }}
        >
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.8 6.2 4.5c2-.2 3.8.9 5.8 3 2-2.1 3.8-3.2 5.8-3 3.5.3 5.3 3.9 3.8 7.3C19.5 16.4 12 21 12 21z" />
        </svg>
      ))}

      {/* Moon */}
      <div
        className="absolute"
        style={{
          right: midnight ? "10%" : "7%",
          top: midnight ? "9%" : "7%",
          opacity: "calc(var(--night) * var(--night))",
          transition: "all 2s ease",
        }}
      >
        <div
          className="anim rounded-full"
          style={{
            width: midnight ? 86 : 62,
            height: midnight ? 86 : 62,
            background: "radial-gradient(circle at 35% 35%, #fffaf0 0%, #efe6ff 55%, #cdb6f2 100%)",
            animationName: "glow",
            ["--d" as string]: "9s",
            transition: "all 2s ease",
          }}
        />
      </div>

      {/* A shooting star, midnight only */}
      {midnight && (
        <span
          className="anim absolute"
          style={{
            right: "28%",
            top: "14%",
            width: 90,
            height: 2,
            borderRadius: 2,
            background: "linear-gradient(90deg, rgba(255,246,224,0), rgba(255,246,224,0.95))",
            animationName: "shoot",
            animationTimingFunction: "ease-out",
            ["--d" as string]: "16s",
          }}
        />
      )}
    </div>
  );
}
