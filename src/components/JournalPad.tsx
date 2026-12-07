import { motion, AnimatePresence } from "framer-motion";
import { Lock, Trash2 } from "lucide-react";
import { useState } from "react";
import { addJournalEntry, journalStore, usePersistent } from "../state";
import type { JournalKind } from "../types";

export const KIND_LABEL: Record<JournalKind, string> = {
  free: "Note",
  worry: "Worry sorter",
  answer: "Answer",
  wish: "Wish",
  win: "Small win",
  story: "Kept story",
};

export function formatWhen(ts: number): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(ts));
}

interface Props {
  /** How many recent entries to list under the pad. */
  limit?: number;
  onSeeAll?: () => void;
}

/** A small private journal. Entries live in this browser only. */
export function JournalPad({ limit = 3, onSeeAll }: Props) {
  const [entries, setEntries] = usePersistent(journalStore);
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  const save = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addJournalEntry({ kind: "free", text: trimmed });
    setText("");
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  };

  const recent = entries.slice(0, limit);

  return (
    <div className="surface p-6 sm:p-8">
      <label htmlFor="journal-text" className="mb-2 block text-sm font-medium">
        Whatever’s on your mind, in your own words
      </label>
      <textarea
        id="journal-text"
        className="field min-h-[130px] resize-y"
        placeholder="It doesn’t have to be neat or make sense. Nobody’s grading it."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <Lock size={13} aria-hidden="true" /> Saved only in this browser.
        </p>
        <div className="flex items-center gap-3">
          <AnimatePresence>
            {saved && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="status" className="text-sm text-accent">
                Saved. That’s out of your head now.
              </motion.span>
            )}
          </AnimatePresence>
          <button type="button" className="btn" onClick={save} disabled={!text.trim()}>
            Save it
          </button>
        </div>
      </div>

      <div className="mt-6 border-t border-edge pt-4">
        {recent.length === 0 ? (
          <p className="text-sm text-muted">Nothing written yet. This page is only for you, and it’s fine to leave it empty.</p>
        ) : (
          <ul className="space-y-3">
            {recent.map((e) => (
              <li key={e.id} className="rounded-2xl bg-accentsoft p-4">
                <div className="mb-1 flex items-center justify-between gap-2 text-xs text-muted">
                  <span>
                    {KIND_LABEL[e.kind]} · {formatWhen(e.ts)}
                  </span>
                  <button
                    type="button"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-accentsoft"
                    aria-label="Delete this entry"
                    onClick={() => setEntries((prev) => prev.filter((x) => x.id !== e.id))}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
                <p className="whitespace-pre-line text-[0.95rem] leading-relaxed">{e.text}</p>
              </li>
            ))}
          </ul>
        )}
        {onSeeAll && entries.length > limit && (
          <button type="button" className="btn btn-ghost mt-4 !min-h-[40px] !text-sm" onClick={onSeeAll}>
            See all {entries.length} saved notes
          </button>
        )}
      </div>
    </div>
  );
}
