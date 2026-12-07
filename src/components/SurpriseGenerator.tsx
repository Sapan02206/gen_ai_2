import { AnimatePresence, motion } from "framer-motion";
import { Check, Dices, Flower2, HandHeart, HelpCircle, Laugh, ListChecks, MessageCircleHeart, Smile, Star, Wand2, type LucideIcon } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { pocketReminders } from "../data/pocketReminders";
import {
  challenges,
  compliments,
  cuteQuestions,
  factQuiz,
  flowers,
  funnyMessages,
  hugMessages,
  needsQuiz,
  smileReasons,
  wishReplies,
} from "../data/surprises";
import {
  addJournalEntry,
  challengeStore,
  gardenStore,
  usePersistent,
  wishStore,
} from "../state";
import { playSound } from "../sound";
import type { Route } from "../types";

/** Picks a random item, avoiding the one just shown. */
function pick<T>(items: T[], avoid?: T): T {
  if (items.length <= 1) return items[0];
  let x = items[Math.floor(Math.random() * items.length)];
  while (x === avoid) x = items[Math.floor(Math.random() * items.length)];
  return x;
}

type CardId = "compliment" | "question" | "needs" | "fact" | "challenge" | "funny" | "hug" | "flower" | "jar" | "wish" | "smile";

const CARDS: { id: CardId; title: string; blurb: string; Icon: LucideIcon }[] = [
  { id: "compliment", title: "A compliment", blurb: "One true, kind thing.", Icon: Star },
  { id: "question", title: "A cute question", blurb: "Something to wonder about.", Icon: HelpCircle },
  { id: "needs", title: "What do I need?", blurb: "A tiny 3-question quiz.", Icon: ListChecks },
  { id: "fact", title: "Fact or assumption?", blurb: "A gentle mini quiz.", Icon: Wand2 },
  { id: "challenge", title: "A tiny challenge", blurb: "Under two minutes.", Icon: Dices },
  { id: "funny", title: "Something silly", blurb: "No advice, just nonsense.", Icon: Laugh },
  { id: "hug", title: "A digital hug", blurb: "Hold on for as long as you like.", Icon: HandHeart },
  { id: "flower", title: "A flower", blurb: "Plant one in your garden.", Icon: Flower2 },
  { id: "jar", title: "Jar of reminders", blurb: "Shake and see what falls out.", Icon: MessageCircleHeart },
  { id: "wish", title: "A wish for tomorrow", blurb: "Write it and keep it.", Icon: Star },
  { id: "smile", title: "A reason to smile", blurb: "One small, real one.", Icon: Smile },
];

function Result({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-4 rounded-2xl border border-edge bg-accentsoft p-5"
      aria-live="polite"
    >
      {children}
    </motion.div>
  );
}

function Again({ onClick, label = "Another one" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className="btn btn-ghost mt-4 !min-h-[42px] !text-sm" onClick={onClick}>
      {label}
    </button>
  );
}

/* ───────────── Individual surprises ───────────── */

function PickOne({ items, intro, button }: { items: string[]; intro: string; button: string }) {
  const [shown, setShown] = useState<string | null>(null);
  const draw = () => {
    setShown((cur) => pick(items, cur ?? undefined));
    playSound("reveal");
  };
  return (
    <div>
      <p className="text-sm text-muted">{intro}</p>
      {shown === null ? (
        <button type="button" className="btn mt-4" onClick={draw}>
          {button}
        </button>
      ) : (
        <>
          <Result>
            <p className="heading text-[1.5rem] leading-snug">{shown}</p>
          </Result>
          <Again onClick={draw} />
        </>
      )}
    </div>
  );
}

function QuestionCard() {
  const [q, setQ] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [saved, setSaved] = useState(false);
  const draw = () => {
    setQ((c) => pick(cuteQuestions, c ?? undefined));
    setAnswer("");
    setSaved(false);
    playSound("reveal");
  };
  return (
    <div>
      <p className="text-sm text-muted">A small question, just for you. You can answer it or simply let it make you smile.</p>
      {q === null ? (
        <button type="button" className="btn mt-4" onClick={draw}>
          Ask me something
        </button>
      ) : (
        <>
          <Result>
            <p className="heading text-[1.5rem] leading-snug">{q}</p>
            <label htmlFor="q-answer" className="sr-only">
              Your answer
            </label>
            <textarea id="q-answer" className="field mt-4 min-h-[80px]" placeholder="Your answer (optional)" value={answer} onChange={(e) => setAnswer(e.target.value)} />
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                className="btn !min-h-[42px] !text-sm"
                disabled={!answer.trim() || saved}
                onClick={() => {
                  addJournalEntry({ kind: "answer", title: q, text: `${q}\n\n${answer.trim()}` });
                  setSaved(true);
                }}
              >
                Keep my answer
              </button>
              {saved && (
                <span role="status" className="flex items-center gap-1 text-sm text-accent">
                  <Check size={15} aria-hidden="true" /> Kept in Keepsakes
                </span>
              )}
            </div>
          </Result>
          <Again onClick={draw} label="Ask me another" />
        </>
      )}
    </div>
  );
}

function NeedsQuiz({ onNavigate }: { onNavigate: (r: Route) => void }) {
  const [i, setI] = useState(0);
  const [tally, setTally] = useState<Record<string, number>>({});
  const q = needsQuiz.questions[i];
  const done = i >= needsQuiz.questions.length;

  const winner = useMemo(() => {
    if (!done) return null;
    const order = Object.keys(needsQuiz.results);
    let best = order[0];
    for (const k of order) if ((tally[k] ?? 0) > (tally[best] ?? 0)) best = k;
    return needsQuiz.results[best];
  }, [done, tally]);

  if (done && winner) {
    return (
      <div>
        <Result>
          <p className="chip mb-2">Your answer</p>
          <h4 className="heading text-[1.6rem]">{winner.title}</h4>
          <p className="mt-2 text-[0.98rem] leading-relaxed">{winner.message}</p>
          <button type="button" className="btn mt-4" onClick={() => onNavigate(winner.action.route)}>
            {winner.action.label}
          </button>
        </Result>
        <Again
          label="Take it again"
          onClick={() => {
            setI(0);
            setTally({});
          }}
        />
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs text-muted">
        Question {i + 1} of {needsQuiz.questions.length}
      </p>
      <h4 className="heading mt-1 text-[1.5rem]">{q.prompt}</h4>
      <div className="mt-4 grid gap-2.5">
        {q.options.map((o) => (
          <button
            key={o.text}
            type="button"
            className="btn btn-ghost !justify-start text-left"
            onClick={() => {
              setTally((t) => ({ ...t, [o.points]: (t[o.points] ?? 0) + 1 }));
              setI((n) => n + 1);
            }}
          >
            {o.text}
          </button>
        ))}
      </div>
    </div>
  );
}

function FactQuiz() {
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const items = factQuiz.items;
  const done = i >= items.length;

  if (done) {
    return (
      <div>
        <Result>
          <p className="heading text-[1.5rem] leading-snug">That’s the whole skill.</p>
          <p className="mt-2 text-[0.98rem] leading-relaxed">
            Next time a worry gets loud, ask: is this something I know, or something I’m filling in? You can do that quietly, in a second,
            anywhere. The “Slow down” page has a sorter if you’d like to do it on paper.
          </p>
        </Result>
        <Again label="Go again" onClick={() => { setI(0); setAnswered(null); }} />
      </div>
    );
  }
  const item = items[i];
  return (
    <div>
      <p className="text-xs text-muted">
        {i + 1} of {items.length} · there’s no score, it’s just practice
      </p>
      <p className="heading mt-2 text-[1.5rem] leading-snug">{item.statement}</p>
      {answered === null ? (
        <div className="mt-4 flex gap-3">
          <button type="button" className="btn" onClick={() => setAnswered(true)}>
            A fact
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setAnswered(false)}>
            An assumption
          </button>
        </div>
      ) : (
        <>
          <Result>
            <p className="text-sm font-semibold text-accent">
              {answered === item.isFact ? "Yes, that’s how I’d see it too." : "Worth a second look:"} It’s {item.isFact ? "a fact" : "mostly an assumption"}.
            </p>
            <p className="mt-2 text-[0.98rem] leading-relaxed">{item.explanation}</p>
          </Result>
          <button
            type="button"
            className="btn mt-4"
            onClick={() => {
              setI((n) => n + 1);
              setAnswered(null);
            }}
          >
            {i === items.length - 1 ? "Finish" : "Next"}
          </button>
        </>
      )}
    </div>
  );
}

function ChallengeCard() {
  const [count, setCount] = usePersistent(challengeStore);
  const [c, setC] = useState<(typeof challenges)[number] | null>(null);
  const [doneNow, setDoneNow] = useState(false);
  const draw = () => {
    setC((cur) => pick(challenges, cur ?? undefined));
    setDoneNow(false);
  };
  return (
    <div>
      <p className="text-sm text-muted">Tiny, doable, and entirely optional.</p>
      {count > 0 && <p className="mt-1 text-xs text-muted">You’ve finished {count} so far. Every one counts.</p>}
      {c === null ? (
        <button type="button" className="btn mt-4" onClick={draw}>
          Give me a challenge
        </button>
      ) : (
        <>
          <Result>
            <p className="chip mb-2">{c.title}</p>
            <p className="heading text-[1.5rem] leading-snug">{c.task}</p>
            {doneNow ? (
              <p role="status" className="mt-3 text-[0.98rem] text-accent">
                {c.done}
              </p>
            ) : (
              <button
                type="button"
                className="btn mt-4"
                onClick={() => {
                  setCount(count + 1);
                  setDoneNow(true);
                  playSound("bloom");
                }}
              >
                <Check size={17} aria-hidden="true" /> I did it
              </button>
            )}
          </Result>
          <Again onClick={draw} label="Another challenge" />
        </>
      )}
    </div>
  );
}

function HugCard() {
  const [phase, setPhase] = useState<"idle" | "holding" | "done">("idle");
  const [secs, setSecs] = useState(0);
  const [timer, setTimer] = useState<number | null>(null);

  const begin = () => {
    if (phase === "holding") return;
    setPhase("holding");
    setSecs(0);
    const start = Date.now();
    const id = window.setInterval(() => setSecs(Math.floor((Date.now() - start) / 1000)), 200);
    setTimer(id);
  };
  const end = () => {
    if (phase !== "holding") return;
    if (timer) window.clearInterval(timer);
    setTimer(null);
    setPhase("done");
    playSound("soft");
  };
  const message = secs >= 6 ? hugMessages.long : secs >= 3 ? hugMessages.medium : hugMessages.short;

  return (
    <div className="text-center">
      <p className="text-sm text-muted">Press and hold the heart, or tap it to start and tap again to let go. Hold for as long as you like.</p>
      <div className="my-5 flex justify-center">
        <motion.button
          type="button"
          aria-pressed={phase === "holding"}
          aria-label={phase === "holding" ? "Let go of the hug" : "Hold a hug"}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" || e.pointerType === "touch" || e.pointerType === "pen") begin();
          }}
          onPointerUp={end}
          onPointerLeave={() => phase === "holding" && end()}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              phase === "holding" ? end() : begin();
            }
          }}
          animate={phase === "holding" ? { scale: [1, 1.18, 1.12, 1.2] } : { scale: 1 }}
          transition={{ duration: 2.4, repeat: phase === "holding" ? Infinity : 0, ease: "easeInOut" }}
          className="flex h-32 w-32 touch-none select-none items-center justify-center rounded-full"
          style={{ background: "radial-gradient(circle at 35% 30%, #fbcfd9, #e98aa3 70%)", boxShadow: "0 0 60px 8px rgba(233,138,163,.45)" }}
        >
          <span className="text-5xl" aria-hidden="true">
            🤍
          </span>
        </motion.button>
      </div>
      <p className="min-h-[1.5rem] text-sm text-muted" aria-live="polite">
        {phase === "holding" ? `Holding… ${secs}s` : phase === "idle" ? "Whenever you need one." : ""}
      </p>
      {phase === "done" && (
        <>
          <Result>
            <p className="heading text-[1.4rem] leading-snug">{message}</p>
            <p className="mt-2 text-xs text-muted">You held on for {secs} second{secs === 1 ? "" : "s"}.</p>
          </Result>
          <Again label="Another hug" onClick={() => setPhase("idle")} />
        </>
      )}
    </div>
  );
}

function FlowerCard() {
  const [garden, setGarden] = usePersistent(gardenStore);
  const [last, setLast] = useState<(typeof flowers)[number] | null>(null);

  const plant = () => {
    const f = pick(flowers, last ?? undefined);
    setLast(f);
    setGarden([...garden, f.id].slice(-40));
    playSound("bloom");
  };
  const byId = new Map(flowers.map((f) => [f.id, f]));

  return (
    <div>
      <p className="text-sm text-muted">Plant a flower. It stays in your garden on this device, and it never wilts.</p>
      <button type="button" className="btn mt-4" onClick={plant}>
        <Flower2 size={18} aria-hidden="true" /> Plant a flower
      </button>
      <AnimatePresence mode="wait">
        {last && (
          <motion.div key={garden.length} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <Result>
              <div className="flex items-start gap-4">
                <span className="text-5xl" aria-hidden="true">
                  {last.emoji}
                </span>
                <div>
                  <p className="heading text-[1.4rem]">{last.name}</p>
                  <p className="text-[0.98rem] leading-relaxed">{last.meaning}</p>
                </div>
              </div>
            </Result>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mt-5">
        <p className="mb-2 text-sm font-medium">Your garden {garden.length > 0 && <span className="text-muted">· {garden.length}</span>}</p>
        {garden.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-edge p-4 text-sm text-muted">The garden is empty for now. It’s waiting for its first flower.</p>
        ) : (
          <>
            <div className="flex flex-wrap gap-1.5 text-3xl" role="img" aria-label={`${garden.length} flowers`}>
              {garden.map((id, i) => (
                <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: i === garden.length - 1 ? 0 : 0 }}>
                  {byId.get(id)?.emoji ?? "🌸"}
                </motion.span>
              ))}
            </div>
            <button type="button" className="btn btn-ghost mt-3 !min-h-[38px] !text-xs" onClick={() => setGarden([])}>
              Clear the garden
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function JarCard() {
  const [shake, setShake] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);

  const open = () => {
    const pool = pocketReminders.filter((r) => !seen.includes(r));
    const next = pick(pool.length ? pool : pocketReminders, note ?? undefined);
    setSeen((s) => (pool.length ? [...s, next] : [next]));
    setNote(next);
    setShake((n) => n + 1);
    playSound("reveal");
  };

  return (
    <div className="text-center">
      <p className="text-sm text-muted">{pocketReminders.length} little reminders live in here. Give it a shake.</p>
      <motion.button
        type="button"
        onClick={open}
        aria-label="Shake the jar"
        key={shake}
        animate={{ rotate: [0, -9, 8, -6, 4, 0] }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-5 block text-7xl"
      >
        <span aria-hidden="true">🫙</span>
      </motion.button>
      <AnimatePresence mode="wait">
        {note && (
          <motion.div key={note} initial={{ opacity: 0, y: 12, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0 }}>
            <Result>
              <p className="heading text-[1.5rem] leading-snug">{note}</p>
            </Result>
          </motion.div>
        )}
      </AnimatePresence>
      {note && <Again label="Shake again" onClick={open} />}
    </div>
  );
}

function WishCard() {
  const [wishes, setWishes] = usePersistent(wishStore);
  const [text, setText] = useState("");
  const [reply, setReply] = useState<string | null>(null);

  return (
    <div>
      <p className="text-sm text-muted">Write one small wish for tomorrow. It stays on this device, and only you can see it.</p>
      <label htmlFor="wish-text" className="sr-only">
        Your wish for tomorrow
      </label>
      <textarea id="wish-text" className="field mt-3 min-h-[80px]" placeholder="Tomorrow, I’d like…" value={text} onChange={(e) => setText(e.target.value)} />
      <button
        type="button"
        className="btn mt-3"
        disabled={!text.trim()}
        onClick={() => {
          const t = text.trim();
          setWishes([{ ts: Date.now(), text: t }, ...wishes].slice(0, 100));
          setReply(pick(wishReplies));
          setText("");
          playSound("bloom");
        }}
      >
        Keep my wish
      </button>
      {reply && (
        <Result>
          <p className="heading text-[1.35rem] leading-snug">{reply}</p>
        </Result>
      )}
      {wishes.length > 0 && <p className="mt-4 text-xs text-muted">{wishes.length} wish{wishes.length === 1 ? "" : "es"} kept. You can read them in Keepsakes.</p>}
    </div>
  );
}

/* ───────────── The section ───────────── */

interface Props {
  onNavigate: (route: Route, param?: string) => void;
}

export function SurpriseGenerator({ onNavigate }: Props) {
  const [active, setActive] = useState<CardId | null>(null);
  const current = CARDS.find((c) => c.id === active);

  const body = (id: CardId) => {
    switch (id) {
      case "compliment":
        return <PickOne items={compliments} intro="Something true and kind, picked at random." button="Give me a compliment" />;
      case "question":
        return <QuestionCard />;
      case "needs":
        return <NeedsQuiz onNavigate={onNavigate} />;
      case "fact":
        return <FactQuiz />;
      case "challenge":
        return <ChallengeCard />;
      case "funny":
        return <PickOne items={funnyMessages} intro="Absolutely no advice. Only nonsense." button="Something silly, please" />;
      case "hug":
        return <HugCard />;
      case "flower":
        return <FlowerCard />;
      case "jar":
        return <JarCard />;
      case "wish":
        return <WishCard />;
      case "smile":
        return <PickOne items={smileReasons} intro="One small, genuine reason to smile." button="Give me a reason" />;
    }
  };

  if (active && current) {
    return (
      <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="surface p-6 sm:p-8">
        <button type="button" className="btn btn-ghost mb-5 !min-h-[40px] !text-sm" onClick={() => setActive(null)}>
          ← All surprises
        </button>
        <h2 className="heading mb-3 text-[1.9rem]">{current.title}</h2>
        {body(active)}
      </motion.div>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {CARDS.map(({ id, title, blurb, Icon }, i) => (
        <motion.li key={id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.4 }}>
          <button type="button" onClick={() => setActive(id)} className="surface flex w-full items-center gap-4 p-4 text-left transition-transform hover:-translate-y-0.5 sm:p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accentsoft text-accent" aria-hidden="true">
              <Icon size={22} aria-hidden="true" />
            </span>
            <span>
              <span className="heading block text-[1.25rem] leading-tight">{title}</span>
              <span className="text-xs text-muted">{blurb}</span>
            </span>
          </button>
        </motion.li>
      ))}
    </ul>
  );
}
