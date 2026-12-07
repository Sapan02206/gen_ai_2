import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Mail, MailOpen, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { personalization } from "../config/personalization";
import { personalize } from "../logic/personalize";
import { playSound } from "../sound";
import type { Letter } from "../types";
import { useDialog } from "./Modal";

const PAPER: Record<Letter["accent"], string> = {
  lavender: "#ece4f8",
  blush: "#fde3ea",
  cream: "#fbf3e2",
  dusk: "#e6dcf5",
  midnight: "#d9d4f2",
};

/** The envelope, flap, letter and wax seal. Opens on mount, then hands over to the letter. */
function EnvelopeScene({ letter, onDone, instant }: { letter: Letter; onDone: () => void; instant: boolean }) {
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    if (instant) {
      doneRef.current();
      return;
    }
    const id = window.setTimeout(() => doneRef.current(), 2200);
    return () => window.clearTimeout(id);
  }, [instant]);

  const paper = PAPER[letter.accent];
  return (
    <motion.div
      key="envelope"
      className="flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -20 }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative h-[190px] w-[290px]" style={{ perspective: 900 }} aria-hidden="true">
        {/* back of the envelope */}
        <div className="absolute inset-0 rounded-xl" style={{ background: "#d9c9f1", boxShadow: "0 24px 50px -18px rgba(20,10,60,.6)" }} />
        {/* the letter sliding up */}
        <motion.div
          className="absolute left-4 right-4 top-3 h-[150px] rounded-md p-4"
          style={{ background: paper, boxShadow: "0 2px 8px rgba(0,0,0,.12)" }}
          initial={{ y: 0 }}
          animate={{ y: -78 }}
          transition={{ delay: 1.0, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="space-y-2.5 pt-1">
            <div className="h-1.5 w-2/3 rounded bg-lavender-300/70" />
            <div className="h-1.5 w-full rounded bg-lavender-300/50" />
            <div className="h-1.5 w-5/6 rounded bg-lavender-300/50" />
            <div className="h-1.5 w-3/4 rounded bg-lavender-300/40" />
          </div>
        </motion.div>
        {/* front pocket */}
        <div
          className="absolute inset-0 rounded-xl"
          style={{ background: "linear-gradient(180deg,#e9defa,#f5aebe55 140%)", clipPath: "polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)" }}
        />
        {/* flap */}
        <motion.div
          className="absolute left-0 right-0 top-0 h-[104px]"
          style={{
            transformOrigin: "top center",
            background: "linear-gradient(180deg,#c0a6e6,#d9c9f1)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
          }}
          initial={{ rotateX: 0 }}
          animate={{ rotateX: -180 }}
          transition={{ delay: 0.5, duration: 0.7, ease: "easeInOut" }}
        />
        {/* wax seal */}
        <motion.div
          className="absolute left-1/2 top-[84px] flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full"
          style={{ background: "#e98aa3", boxShadow: "0 3px 10px rgba(150,40,80,.4)" }}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0.4 }}
          transition={{ delay: 0.45, duration: 0.3 }}
        >
          <Heart size={16} fill="#fff" stroke="#fff" />
        </motion.div>
      </div>
      <p className="mt-6 text-sm text-white/80">Opening…</p>
    </motion.div>
  );
}

interface ViewerProps {
  letter: Letter;
  onClose: () => void;
}

function LetterViewer({ letter, onClose }: ViewerProps) {
  const reduced = useReducedMotion() ?? false;
  const [stage, setStage] = useState<"envelope" | "paper">("envelope");
  const ref = useRef<HTMLDivElement>(null);
  useDialog(true, onClose, ref);

  useEffect(() => {
    playSound("open");
  }, []);

  const paper = PAPER[letter.accent];
  const paragraphs = personalize(letter.body, personalization).split(/\n{2,}/);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        aria-label="Close letter"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-midnight-950/70 backdrop-blur-sm"
      />
      <div ref={ref} role="dialog" aria-modal="true" aria-label={letter.occasion} tabIndex={-1} className="relative z-10 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {stage === "envelope" ? (
            <div className="flex flex-col items-center" key="scene">
              <EnvelopeScene letter={letter} instant={reduced} onDone={() => setStage("paper")} />
              <button type="button" className="btn btn-ghost mt-4 !text-white" onClick={() => setStage("paper")}>
                Skip
              </button>
            </div>
          ) : (
            <motion.div
              key="paper"
              initial={{ opacity: 0, y: 50, scale: 0.96, rotate: -0.6 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[86vh] overflow-y-auto rounded-2xl p-7 sm:p-10"
              style={{ background: paper, color: "#2e2347", boxShadow: "0 30px 80px -20px rgba(10,5,40,.7)" }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close letter"
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full"
                style={{ background: "rgba(46,35,71,.08)", color: "#2e2347" }}
              >
                <X size={18} aria-hidden="true" />
              </button>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider" style={{ color: "#563a82" }}>
                {letter.occasion}
              </p>
              <h2 className="heading mb-5 pr-8 text-[1.9rem]" style={{ color: "#2a1d44" }}>
                {letter.title}
              </h2>
              <div className="prose-letter heading text-[1.28rem] leading-[1.65]" style={{ fontWeight: 400 }}>
                {paragraphs.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.18, duration: 0.6 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

interface Props {
  letter: Letter;
  opened: boolean;
  /** Open immediately on mount (e.g. when arriving from a link on the home page). */
  autoOpen?: boolean;
  onOpened: (id: string) => void;
}

/** A sealed envelope tile that opens into the full letter with an envelope animation. */
export function LoveLetter({ letter, opened, autoOpen, onOpened }: Props) {
  const [open, setOpen] = useState(Boolean(autoOpen));

  useEffect(() => {
    if (open) onOpened(letter.id);
  }, [open, letter.id, onOpened]);

  const Icon = opened ? MailOpen : Mail;
  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.98 }}
        className="surface group flex w-full items-center gap-4 p-4 text-left sm:p-5"
        aria-label={`${letter.occasion}${opened ? " (opened before)" : ""}`}
      >
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
          style={{ background: PAPER[letter.accent], color: "#563a82" }}
          aria-hidden="true"
        >
          <Icon size={26} strokeWidth={1.6} />
        </span>
        <span className="min-w-0">
          <span className="heading block text-[1.3rem] leading-tight">{letter.occasion}</span>
          <span className="mt-0.5 block text-xs text-muted">
            {opened ? "Opened before · tap to read again" : letter.custom ? "A letter written just for you" : "Sealed · tap to open"}
          </span>
        </span>
      </motion.button>
      <AnimatePresence>{open && <LetterViewer letter={letter} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
