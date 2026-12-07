import { motion } from "framer-motion";
import { Moon, NotebookPen, Wind, Waves } from "lucide-react";
import { personalization } from "../config/personalization";
import { personalize } from "../logic/personalize";
import type { Phase } from "../logic/time";
import type { Route } from "../types";

interface Props {
  phase: Phase;
  onNavigate: (route: Route, param?: string) => void;
}

const COPY: Record<Phase, { lead: string; small: string }> = {
  midnight: {
    lead: "It’s the small hours, {nickname}. Nothing here needs solving right now.",
    small: "The world is quiet, and your mind is allowed to be a little quieter too.",
  },
  night: {
    lead: "The day is winding down. You can start setting things down now.",
    small: "Whatever is still spinning can wait for the morning light.",
  },
  day: {
    lead: "Keep this one close for the nights that feel too long.",
    small: "It’s here whenever your mind gets loud after dark.",
  },
};

/**
 * "For the nights when your mind won't stop." On at midnight (and from 10 pm in a
 * softer form); the rest of the day it simply waits here for later.
 */
export function MidnightMode({ phase, onNavigate }: Props) {
  const copy = COPY[phase];
  const deep = phase === "midnight";

  return (
    <section
      aria-labelledby="midnight-title"
      className="surface tint-midnight relative overflow-hidden p-6 sm:p-8"
      style={deep ? { boxShadow: "0 0 60px -10px rgba(160,130,230,0.45)" } : undefined}
    >
      <motion.div
        aria-hidden="true"
        className="absolute -right-6 -top-6 opacity-60"
        animate={{ y: [0, -6, 0], rotate: [0, 4, 0] }}
        transition={{ duration: deep ? 14 : 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <Moon size={deep ? 120 : 96} strokeWidth={1.2} color="#cdb6f2" />
      </motion.div>

      <p className="chip mb-4">{deep ? "Midnight" : "For later tonight"}</p>
      <h2 id="midnight-title" className="heading mb-3 max-w-[16ch] text-[1.7rem] sm:max-w-none sm:text-3xl">
        For the nights when your mind won’t stop.
      </h2>
      <p className="heading text-[1.25rem] leading-snug">{personalize(copy.lead, personalization)}</p>
      <p className="mt-2 max-w-prose text-[0.95rem] text-muted">{copy.small}</p>

      <ul className="mt-5 space-y-2 text-[0.95rem]">
        <li className="flex gap-2">
          <span aria-hidden="true">🌙</span> Dim the brightest light nearby.
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true">🌙</span> Put your phone down once you’re done here.
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true">🌙</span> Let one breath out be longer than the one before it.
        </li>
      </ul>

      <div className="mt-6 flex flex-wrap gap-2.5">
        <button type="button" className="btn" onClick={() => onNavigate("slow", "breathe")}>
          <Wind size={17} aria-hidden="true" /> Breathe slowly
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => onNavigate("slow", "ground")}>
          <Waves size={17} aria-hidden="true" /> Ground myself
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => onNavigate("slow", "journal")}>
          <NotebookPen size={17} aria-hidden="true" /> Write it down
        </button>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted">
        If tonight feels like more than you can hold on your own, please reach out to someone you trust, or a local support
        line. You deserve company with this.
      </p>
    </section>
  );
}
