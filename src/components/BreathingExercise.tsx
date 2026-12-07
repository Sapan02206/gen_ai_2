import { motion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

interface Phase {
  label: string;
  seconds: number;
  /** Target circle scale at the end of this phase. */
  scale: number;
}

interface Pattern {
  id: string;
  name: string;
  hint: string;
  phases: Phase[];
}

const PATTERNS: Pattern[] = [
  {
    id: "calm",
    name: "Slow exhale",
    hint: "In for 4, out for 6. The longer breath out helps your body ease off.",
    phases: [
      { label: "Breathe in", seconds: 4, scale: 1 },
      { label: "Breathe out slowly", seconds: 6, scale: 0.55 },
    ],
  },
  {
    id: "box",
    name: "Square breath",
    hint: "4 in, 4 held, 4 out, 4 held. Shorten the holds if they feel uncomfortable.",
    phases: [
      { label: "Breathe in", seconds: 4, scale: 1 },
      { label: "Hold gently", seconds: 4, scale: 1 },
      { label: "Breathe out", seconds: 4, scale: 0.55 },
      { label: "Rest", seconds: 4, scale: 0.55 },
    ],
  },
];

/** Where are we inside one breathing cycle, given seconds elapsed? */
function locate(pattern: Pattern, elapsed: number) {
  const cycle = pattern.phases.reduce((s, p) => s + p.seconds, 0);
  const rounds = Math.floor(elapsed / cycle);
  let t = elapsed % cycle;
  for (let i = 0; i < pattern.phases.length; i++) {
    const p = pattern.phases[i];
    if (t < p.seconds) return { phase: p, left: p.seconds - t, rounds };
    t -= p.seconds;
  }
  return { phase: pattern.phases[0], left: pattern.phases[0].seconds, rounds };
}

/** A user-controlled breathing guide. Nothing starts until she presses Start. */
export function BreathingExercise() {
  const [patternId, setPatternId] = useState(PATTERNS[0].id);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const pattern = PATTERNS.find((p) => p.id === patternId) ?? PATTERNS[0];
  const { phase, left, rounds } = locate(pattern, elapsed);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setElapsed(0);
  };

  const choose = (id: string) => {
    setPatternId(id);
    reset();
  };

  const started = elapsed > 0;
  const scale = running || started ? phase.scale : 0.55;

  return (
    <div className="surface p-6 sm:p-8">
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Breathing pattern">
        {PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => choose(p.id)}
            aria-pressed={p.id === patternId}
            className={p.id === patternId ? "btn !min-h-[40px] !px-4 !text-sm" : "btn btn-ghost !min-h-[40px] !px-4 !text-sm"}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center py-4">
        <div className="relative flex h-60 w-60 items-center justify-center sm:h-72 sm:w-72" aria-hidden="true">
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle at 40% 35%, #f5aebe 0%, #c0a6e6 55%, #8760c2 100%)",
              boxShadow: "0 0 70px 10px rgba(192,166,230,0.5)",
              opacity: 0.85,
            }}
            animate={{ scale }}
            transition={{ duration: running ? phase.seconds : 0.8, ease: "easeInOut" }}
          />
          <div className="relative text-center" style={{ color: "#1d1338" }}>
            <div className="heading text-5xl" style={{ fontWeight: 600 }}>
              {running ? left : "·"}
            </div>
          </div>
        </div>

        <p className="heading mt-4 min-h-[2.2rem] text-center text-[1.6rem]" aria-live="polite">
          {running ? phase.label : started ? "Paused. Take your time." : "Whenever you’re ready."}
        </p>
        <p className="mt-1 text-xs text-muted">
          {rounds > 0 ? `${rounds} full round${rounds === 1 ? "" : "s"}` : "No goal, no timer to beat."}
        </p>
      </div>

      <p className="mb-5 text-center text-sm text-muted">{pattern.hint}</p>

      <div className="flex justify-center gap-3">
        <button type="button" className="btn" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          {running ? "Pause" : started ? "Continue" : "Start"}
        </button>
        <button type="button" className="btn btn-ghost" onClick={reset} disabled={!started && !running}>
          <RotateCcw size={17} aria-hidden="true" /> Reset
        </button>
      </div>
    </div>
  );
}
