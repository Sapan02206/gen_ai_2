import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookmarkPlus, Check, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { personalization } from "../config/personalization";
import { personalize } from "../logic/personalize";
import { playSound } from "../sound";
import { addJournalEntry, persistent, usePersistent } from "../state";
import type { Story, VisualStyle } from "../types";
import { useDialog } from "./Modal";
import { StoryLine } from "./StoryLine";

/** Ids of stories she has opened. Drives the "read" ticks and her shelf. */
export const readStore = persistent<string[]>("stories-read.v1", [], (v): v is string[] => Array.isArray(v));

const SKY: Record<VisualStyle, [string, string]> = {
  blush: ["#3a1d4d", "#c9688a"],
  lavender: ["#2a1a5e", "#7a5ab5"],
  cream: ["#4a3a78", "#e9a9a0"],
  dusk: ["#2b1840", "#8a4a7e"],
  midnight: ["#080b1c", "#241a52"],
};

interface Props {
  story: Story;
  onClose: () => void;
}

/**
 * A story, one tap at a time, with a sky behind it. Midnight stories are slower,
 * darker and a little more ceremonial.
 */
export function StoryReader({ story, onClose }: Props) {
  const reduced = useReducedMotion() ?? false;
  const p = (s: string) => personalize(s, personalization);
  const pages = useMemo(() => story.pages.map(p), [story]); // eslint-disable-line react-hooks/exhaustive-deps
  const closing = p(story.closing);
  const total = pages.length;
  const [shown, setShown] = useState(1);
  const [saved, setSaved] = useState(false);
  const [, setRead] = usePersistent(readStore);
  const ref = useRef<HTMLDivElement>(null);
  useDialog(true, onClose, ref);

  const midnight = Boolean(story.special);
  const slow = midnight ? 1.7 : 1;
  const done = shown >= total;
  const [top, bottom] = SKY[story.style];

  useEffect(() => {
    setRead((prev) => (prev.includes(story.id) ? prev : [...prev, story.id]));
    playSound(midnight ? "open" : "reveal");
  }, [story.id, midnight, setRead]);

  // Keep the newest line in view as it appears.
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  }, [shown, done, reduced]);

  const next = () => {
    if (!done) {
      setShown((n) => n + 1);
      playSound("soft");
    }
  };

  const keep = () => {
    addJournalEntry({
      kind: "story",
      title: story.title,
      text: `${p(story.title)}\n\n${pages.join("\n\n")}\n\n${closing}`,
    });
    setSaved(true);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-y-auto text-white"
      style={{ background: `linear-gradient(180deg, ${top}, ${bottom})` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: midnight ? 1.2 : 0.5 }}
    >
      <div ref={ref} role="dialog" aria-modal="true" aria-label={p(story.title)} tabIndex={-1} className="relative mx-auto flex min-h-full max-w-xl flex-col px-6 py-20">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the story"
          className="fixed left-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur"
        >
          <X size={20} aria-hidden="true" />
        </button>

        {midnight && (
          <div aria-hidden="true" className="pointer-events-none fixed right-6 top-6">
            <div
              className="anim h-14 w-14 rounded-full"
              style={{
                background: "radial-gradient(circle at 35% 35%, #fffaf0, #efe6ff 55%, #cdb6f2)",
                animationName: "glow",
                ["--d" as string]: "9s",
              }}
            />
          </div>
        )}

        <header className="mb-8 text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/70">
            {midnight ? "🌙 12:00 · A midnight story" : `Feeling · ${story.feeling}`}
          </p>
          <h2 className="heading text-[2rem] leading-tight sm:text-4xl">{p(story.title)}</h2>
        </header>

        <div className="flex-1 space-y-6">
          {pages.slice(0, shown).map((text, i) => (
            <StoryLine key={`${story.id}-${i}`} text={text} instant={reduced} slow={slow} />
          ))}

          {done && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduced ? 0 : 0.4 * slow, duration: 0.8 }}
              className="rounded-3xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur"
            >
              <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/70">Keep this with you</p>
              <p className="heading text-[1.5rem] leading-snug">{closing}</p>
            </motion.div>
          )}
          <div ref={endRef} />
        </div>

        <div className="mt-8 flex flex-col items-center gap-3" aria-live="polite">
          {!done ? (
            <button type="button" className="btn !bg-white !text-[#2a1d52]" onClick={next}>
              Tap to continue <ArrowRight size={17} aria-hidden="true" />
            </button>
          ) : (
            <AnimatePresence>
              <motion.div key="end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-3">
                <button type="button" className="btn btn-ghost !text-white" onClick={keep} disabled={saved}>
                  {saved ? <Check size={17} aria-hidden="true" /> : <BookmarkPlus size={17} aria-hidden="true" />}
                  {saved ? "Kept in Keepsakes" : "Keep this story"}
                </button>
                <button type="button" className="btn !bg-white !text-[#2a1d52]" onClick={onClose}>
                  {midnight ? "Goodnight 🌙" : "Close"}
                </button>
              </motion.div>
            </AnimatePresence>
          )}
          <p className="text-xs text-white/60">
            {shown} of {total}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
