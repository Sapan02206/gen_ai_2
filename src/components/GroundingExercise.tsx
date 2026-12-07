import { AnimatePresence, motion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { useState } from "react";

interface Step {
  count: number;
  sense: string;
  prompt: string;
  nudge: string;
}

const STEPS: Step[] = [
  { count: 5, sense: "see", prompt: "Look around and find five things you can see.", nudge: "A colour, a corner, the light on a wall. Anything counts." },
  { count: 4, sense: "touch", prompt: "Find four things you can touch.", nudge: "The fabric under your hand, the floor, a mug, your own sleeve." },
  { count: 3, sense: "hear", prompt: "Listen for three things you can hear.", nudge: "Near or far, loud or barely there." },
  { count: 2, sense: "smell", prompt: "Notice two things you can smell.", nudge: "If nothing stands out, imagine a smell you like, or just breathe in." },
  { count: 1, sense: "taste", prompt: "Notice one thing you can taste.", nudge: "Even the neutral taste of your own mouth counts." },
];

/** 5-4-3-2-1: tap one circle for each thing you find. She can move on at any time. */
export function GroundingExercise() {
  const [step, setStep] = useState(0);
  const [found, setFound] = useState<boolean[][]>(STEPS.map((s) => Array(s.count).fill(false)));
  const done = step >= STEPS.length;

  const toggle = (i: number) =>
    setFound((f) => f.map((row, r) => (r === step ? row.map((v, c) => (c === i ? !v : v)) : row)));

  const restart = () => {
    setStep(0);
    setFound(STEPS.map((s) => Array(s.count).fill(false)));
  };

  if (done) {
    return (
      <div className="surface p-6 text-center sm:p-8">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accentsoft text-accent">
          <Check size={28} aria-hidden="true" />
        </motion.div>
        <h3 className="heading mb-2 text-[1.8rem]">You’re here.</h3>
        <p className="mx-auto max-w-sm text-muted">
          Right now, in this room, you’ve noticed what’s real around you. Take one more slow breath. The thoughts can come back if they
          want to; you have somewhere steady to stand.
        </p>
        <button type="button" className="btn btn-ghost mt-5" onClick={restart}>
          <RotateCcw size={17} aria-hidden="true" /> Go through it again
        </button>
      </div>
    );
  }

  const s = STEPS[step];
  const row = found[step];
  const complete = row.every(Boolean);
  const total = row.filter(Boolean).length;

  return (
    <div className="surface p-6 sm:p-8">
      <div className="mb-5 flex items-center justify-center gap-2" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
        {STEPS.map((x, i) => (
          <span
            key={x.sense}
            className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold"
            style={{
              background: i === step ? "var(--btn-bg)" : i < step ? "var(--accent-soft)" : "transparent",
              color: i === step ? "var(--btn-fg)" : "var(--muted)",
              border: "1px solid var(--surface-border)",
            }}
          >
            {x.count}
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <h3 className="heading mb-2 text-[1.7rem]">{s.prompt}</h3>
          <p className="mb-6 text-sm text-muted">{s.nudge}</p>

          <div className="mb-3 flex flex-wrap justify-center gap-3" role="group" aria-label={`Tap once for each thing you ${s.sense}`}>
            {row.map((on, i) => (
              <motion.button
                key={i}
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={on}
                aria-label={`${s.sense} item ${i + 1}`}
                whileTap={{ scale: 0.88 }}
                className="flex h-14 w-14 items-center justify-center rounded-full border text-lg transition-colors"
                style={{
                  background: on ? "var(--btn-bg)" : "var(--accent-soft)",
                  color: on ? "var(--btn-fg)" : "var(--muted)",
                  borderColor: "var(--surface-border)",
                }}
              >
                {on ? <Check size={22} aria-hidden="true" /> : i + 1}
              </motion.button>
            ))}
          </div>
          <p className="mb-6 text-xs text-muted" aria-live="polite">
            {total} of {s.count}
          </p>

          <div className="flex justify-center gap-3">
            {step > 0 && (
              <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                Back
              </button>
            )}
            <button type="button" className={complete ? "btn" : "btn btn-ghost"} onClick={() => setStep(step + 1)}>
              {complete ? (step === STEPS.length - 1 ? "Finish" : "Next") : "Skip this one"}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
