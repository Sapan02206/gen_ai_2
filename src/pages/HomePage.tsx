import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Check, Gift, HeartHandshake, Moon, Sparkles, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { CooldownIndicator } from "../components/CooldownIndicator";
import { MidnightMode } from "../components/MidnightMode";
import { readStore, StoryReader } from "../components/StoryReader";
import { TimeGreeting } from "../components/TimeGreeting";
import { personalization, siteCopy } from "../config/personalization";
import { pocketReminders } from "../data/pocketReminders";
import { storyById } from "../data/stories";
import { compliments, funnyMessages, smileReasons } from "../data/surprises";
import type { useExperience } from "../hooks";
import { personalize } from "../logic/personalize";
import { clockLabel, dayKeys, type Phase } from "../logic/time";
import { playSound } from "../sound";
import { usePersistent } from "../state";
import type { Route, Story } from "../types";

interface Props {
  exp: ReturnType<typeof useExperience>;
  phase: Phase;
  onNavigate: (route: Route, param?: string) => void;
}

function pickRandom<T>(items: T[], avoid?: T): T {
  if (items.length <= 1) return items[0];
  let x = items[Math.floor(Math.random() * items.length)];
  while (x === avoid) x = items[Math.floor(Math.random() * items.length)];
  return x;
}

export function HomePage({ exp, phase, onNavigate }: Props) {
  const p = (s: string) => personalize(s, personalization);
  const [reminder, setReminder] = useState<string | null>(null);
  const [surprise, setSurprise] = useState<{ label: string; text: string } | null>(null);
  const [open, setOpen] = useState<Story | null>(null);
  const [read] = usePersistent(readStore);

  const story = exp.experience;
  const midnight = Boolean(story.special);
  const isRead = read.includes(story.id);
  const him = personalization.hisName.trim();

  const keys = dayKeys(exp.now);
  const today = personalization.specialDates.filter((d) => d.date === keys.monthDay || d.date === keys.full);
  const welcome = personalization.personalWelcome.trim();

  // Her shelf: every story she has been given before, newest first.
  const shelf = useMemo(
    () =>
      [...exp.state.seen]
        .reverse()
        .filter((id) => id !== story.id)
        .map((id) => storyById.get(id))
        .filter((s): s is Story => Boolean(s)),
    [exp.state.seen, story.id],
  );
  const [shelfAll, setShelfAll] = useState(false);

  const giveReminder = () => {
    setReminder((r) => pickRandom(pocketReminders, r ?? undefined));
    playSound("reveal");
  };
  const giveSurprise = () => {
    const kinds = [
      { label: "A compliment", list: compliments },
      { label: "Something silly", list: funnyMessages },
      { label: "A reason to smile", list: smileReasons },
    ];
    const k = pickRandom(kinds);
    setSurprise({ label: k.label, text: pickRandom(k.list) });
    playSound("reveal");
  };

  return (
    <div className="space-y-6">
      <section className="px-1 pt-2 text-center">
        <TimeGreeting now={exp.now} variant="hero" />
        <p className="mx-auto mt-3 max-w-md text-[0.98rem] text-muted">{siteCopy.tagline}</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">{siteCopy.secondary}</p>
      </section>

      {welcome && (
        <section className="surface tint-blush p-5 text-center sm:p-6" aria-label="A note for you">
          <p className="heading whitespace-pre-line text-[1.35rem] leading-snug">{p(welcome)}</p>
        </section>
      )}

      {today.map((d) => (
        <section key={d.label + d.date} className="surface tint-dusk p-5 sm:p-6" aria-label={d.label}>
          <p className="chip mb-2">
            <Gift size={14} aria-hidden="true" /> {d.label}
          </p>
          <p className="heading text-[1.4rem] leading-snug">{p(d.message)}</p>
        </section>
      ))}

      {/* ───────── The story for this hour ───────── */}
      <AnimatePresence mode="wait">
        <motion.article
          key={story.id}
          aria-labelledby="story-title"
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`surface tint-${story.style} relative overflow-hidden p-6 sm:p-9`}
          style={midnight ? { boxShadow: "0 0 70px -10px rgba(160,130,230,0.55)" } : undefined}
        >
          {midnight && (
            <motion.div
              aria-hidden="true"
              className="absolute -right-5 -top-5 opacity-50"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            >
              <Moon size={110} strokeWidth={1.1} color="#cdb6f2" />
            </motion.div>
          )}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <span className="chip">
              {midnight ? <Moon size={13} aria-hidden="true" /> : <Star size={13} aria-hidden="true" />}
              {midnight ? "The midnight story" : `Feeling · ${story.feeling}`}
            </span>
            <span className="text-xs text-muted">
              {exp.isNew ? "Just for you · " : "Since "}
              {clockLabel(exp.state.shownAt)}
            </span>
          </div>

          <p className="mb-1 text-sm text-muted">{him ? `A story from ${him}’s heart` : "A story from my heart"}</p>
          <h2 id="story-title" className="heading mb-4 text-[1.9rem] leading-tight sm:text-4xl">
            {p(story.title)}
          </h2>
          <p className="heading text-[1.35rem] leading-[1.55] sm:text-[1.55rem]" style={{ fontWeight: 400 }}>
            {p(story.pages[0])}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" className="btn" onClick={() => setOpen(story)}>
              <BookOpen size={18} aria-hidden="true" /> {isRead ? "Read it again" : midnight ? "Open your midnight story" : "Read the story"}
            </button>
            {isRead && (
              <span className="inline-flex items-center gap-1 text-sm text-muted">
                <Check size={15} aria-hidden="true" /> You've read this one
              </span>
            )}
          </div>
        </motion.article>
      </AnimatePresence>

      <CooldownIndicator now={exp.now} shownAt={exp.state.shownAt} nextAt={exp.nextAt} ready={exp.ready} onReveal={exp.reveal} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button type="button" className="btn" onClick={giveReminder}>
          <HeartHandshake size={18} aria-hidden="true" /> I need a little reminder.
        </button>
        <button type="button" className="btn btn-ghost" onClick={giveSurprise}>
          <Sparkles size={18} aria-hidden="true" /> Surprise me.
        </button>
      </div>

      <div aria-live="polite" className="space-y-3">
        <AnimatePresence mode="wait">
          {reminder && (
            <motion.div key={reminder} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="surface p-5 text-center">
              <p className="chip mb-2">A little reminder</p>
              <p className="heading text-[1.5rem] leading-snug">{reminder}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          {surprise && (
            <motion.div key={surprise.text} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="surface tint-blush p-5 text-center">
              <p className="chip mb-2">{surprise.label}</p>
              <p className="heading text-[1.5rem] leading-snug">{surprise.text}</p>
              <button type="button" className="btn btn-ghost mt-4 !min-h-[40px] !text-sm" onClick={() => onNavigate("surprises")}>
                More surprises
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ───────── Her shelf of earlier stories ───────── */}
      <section aria-labelledby="shelf-h">
        <h2 id="shelf-h" className="heading mb-1 text-[1.6rem]">
          Stories you've found
        </h2>
        <p className="mb-3 text-sm text-muted">Every one you've been given stays here, so you can come back to it.</p>
        {shelf.length === 0 ? (
          <div className="surface p-5 text-sm text-muted">Nothing on the shelf yet. The next story will land here when it's replaced by a newer one.</div>
        ) : (
          <>
            <ul className="space-y-2.5">
              {(shelfAll ? shelf : shelf.slice(0, 5)).map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => setOpen(s)} className="surface flex w-full items-center gap-3 p-4 text-left transition-transform hover:-translate-y-0.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accentsoft text-accent" aria-hidden="true">
                      {s.special ? <Moon size={18} /> : <BookOpen size={18} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="heading block truncate text-[1.15rem] leading-tight">{p(s.title)}</span>
                      <span className="text-xs text-muted">
                        {s.special ? "Midnight story" : s.feeling}
                        {read.includes(s.id) ? " · read" : " · unread"}
                      </span>
                    </span>
                    <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-muted" />
                  </button>
                </li>
              ))}
            </ul>
            {shelf.length > 5 && (
              <button type="button" className="btn btn-ghost mt-3 !min-h-[40px] !text-sm" onClick={() => setShelfAll((v) => !v)}>
                {shelfAll ? "Show fewer" : `Show all ${shelf.length}`}
              </button>
            )}
          </>
        )}
      </section>

      <MidnightMode phase={phase} onNavigate={onNavigate} />

      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" className="surface p-4 text-left" onClick={() => onNavigate("slow")}>
          <span className="heading block text-[1.2rem]">Let’s slow those thoughts down</span>
          <span className="text-xs text-muted">Breathing, grounding, a worry sorter.</span>
        </button>
        <button type="button" className="surface p-4 text-left" onClick={() => onNavigate("letters")}>
          <span className="heading block text-[1.2rem]">Open when…</span>
          <span className="text-xs text-muted">Letters for different moments.</span>
        </button>
        <button type="button" className="surface p-4 text-left" onClick={() => onNavigate("surprises")}>
          <span className="heading block text-[1.2rem]">Little surprises</span>
          <span className="text-xs text-muted">Compliments, hugs, flowers, a jar of reminders.</span>
        </button>
        <button type="button" className="surface p-4 text-left" onClick={() => onNavigate("keepsakes")}>
          <span className="heading block text-[1.2rem]">Keepsakes</span>
          <span className="text-xs text-muted">Your notes, wishes and privacy.</span>
        </button>
      </div>

      <button
        type="button"
        onClick={() => onNavigate("story")}
        className="surface tint-dusk block w-full p-5 text-left transition-transform hover:-translate-y-0.5"
      >
        <span className="chip mb-2">
          <Star size={13} aria-hidden="true" /> The longer one
        </span>
        <span className="heading block text-[1.5rem] leading-tight">Our story, told by the stars</span>
        <span className="mt-1 block text-sm text-muted">Six chapters, about three minutes. Best read when you have a quiet moment.</span>
      </button>

      <AnimatePresence>{open && <StoryReader key={open.id} story={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}
