import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { addJournalEntry } from "../state";

function ChipList({
  items,
  onRemove,
  tone,
}: {
  items: string[];
  onRemove: (i: number) => void;
  tone: "fact" | "guess";
}) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      <AnimatePresence initial={false}>
        {items.map((t, i) => (
          <motion.li
            key={`${t}-${i}`}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex items-center gap-1 rounded-2xl border border-edge py-1.5 pl-3 pr-1.5 text-sm"
            style={{ background: tone === "fact" ? "var(--accent-soft)" : "transparent" }}
          >
            <span>{t}</span>
            <button
              type="button"
              onClick={() => onRemove(i)}
              aria-label={`Remove “${t}”`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-accentsoft"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function AddRow({ id, label, placeholder, onAdd }: { id: string; label: string; placeholder: string; onAdd: (v: string) => void }) {
  const [v, setV] = useState("");
  const submit = () => {
    const t = v.trim();
    if (!t) return;
    onAdd(t);
    setV("");
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          className="field"
          value={v}
          placeholder={placeholder}
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
        />
        <button type="button" className="btn btn-ghost !px-4" onClick={submit} aria-label={`Add to “${label}”`} disabled={!v.trim()}>
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/** “What am I actually worried about?”: separates facts from assumptions, gently. */
export function WorrySorter() {
  const [worry, setWorry] = useState("");
  const [facts, setFacts] = useState<string[]>([]);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [friend, setFriend] = useState("");
  const [step, setStep] = useState("");
  const [saved, setSaved] = useState(false);

  const hasAnything = worry.trim() || facts.length || guesses.length || friend.trim() || step.trim();

  const clear = () => {
    setWorry("");
    setFacts([]);
    setGuesses([]);
    setFriend("");
    setStep("");
  };

  const save = () => {
    const lines = [
      worry.trim() && `What I’m worried about:\n${worry.trim()}`,
      facts.length && `What I actually know:\n${facts.map((f) => `• ${f}`).join("\n")}`,
      guesses.length && `What I’m assuming:\n${guesses.map((g) => `• ${g}`).join("\n")}`,
      friend.trim() && `What I’d tell a friend:\n${friend.trim()}`,
      step.trim() && `One small thing I can do:\n${step.trim()}`,
    ].filter(Boolean);
    if (lines.length === 0) return;
    addJournalEntry({ kind: "worry", title: worry.trim().slice(0, 60) || "Worry sorter", text: lines.join("\n\n") });
    clear();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3200);
  };

  return (
    <div className="surface p-6 sm:p-8">
      <div className="mb-6 rounded-2xl border border-edge bg-accentsoft p-4">
        <p className="heading text-[1.3rem] leading-snug">Thoughts are not always facts.</p>
        <p className="mt-1 text-sm text-muted">
          A thought can feel completely certain and still be a guess. This isn’t about telling yourself you’re wrong to feel what
          you feel; the feeling is real. It’s only about seeing what the worry is made of.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label htmlFor="worry-main" className="mb-1.5 block text-sm font-medium">
            1. What am I actually worried about?
          </label>
          <textarea
            id="worry-main"
            className="field min-h-[90px] resize-y"
            placeholder="Say it plainly, in a sentence or two."
            value={worry}
            onChange={(e) => setWorry(e.target.value)}
          />
        </div>

        <div>
          <AddRow id="fact-in" label="2. What do I actually know? (the facts)" placeholder="Something I could point to or check" onAdd={(v) => setFacts((f) => [...f, v])} />
          <ChipList items={facts} tone="fact" onRemove={(i) => setFacts((f) => f.filter((_, x) => x !== i))} />
        </div>

        <div>
          <AddRow id="guess-in" label="3. What am I filling in? (the assumptions)" placeholder="Something my mind is guessing or predicting" onAdd={(v) => setGuesses((f) => [...f, v])} />
          <ChipList items={guesses} tone="guess" onRemove={(i) => setGuesses((f) => f.filter((_, x) => x !== i))} />
          {facts.length > 0 && guesses.length > 0 && (
            <p className="mt-3 text-sm text-muted">
              Look at both lists side by side. Which one is the worry mostly built from?
            </p>
          )}
        </div>

        <div>
          <label htmlFor="friend" className="mb-1.5 block text-sm font-medium">
            4. If a friend told me this, what would I say to her?
          </label>
          <textarea id="friend" className="field min-h-[80px] resize-y" value={friend} onChange={(e) => setFriend(e.target.value)} placeholder="Say it the way you would to someone you love." />
        </div>

        <div>
          <label htmlFor="step" className="mb-1.5 block text-sm font-medium">
            5. Is there one small thing I can do? (optional)
          </label>
          <input id="step" className="field" value={step} onChange={(e) => setStep(e.target.value)} placeholder="Or: “Nothing right now, and that’s okay.”" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" className="btn" onClick={save} disabled={!hasAnything}>
          Save to my journal
        </button>
        <button type="button" className="btn btn-ghost" onClick={clear} disabled={!hasAnything}>
          Start over
        </button>
        <AnimatePresence>
          {saved && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="status" className="text-sm text-accent">
              Saved in this browser. Well done for looking at it.
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
