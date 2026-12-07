import { useState } from "react";
import { personalization } from "../config/personalization";
import { personalize } from "../logic/personalize";
import { timeSlot } from "../logic/time";
import type { TimeTag } from "../types";

const HERO_LINES: Record<TimeTag, string[]> = {
  morning: [
    "Good morning, {name}. Taking it one gentle step at a time?",
    "Hey, {name}. How did you wake up feeling?",
    "Morning. No rush to be anyone in particular just yet.",
  ],
  afternoon: [
    "Hey, {name}. Having one of those days?",
    "Afternoon check-in: have you had water and one proper breather?",
    "Hi, {name}. Need a little pause?",
  ],
  evening: [
    "Hey, {name}. The day’s nearly done. How are you holding up?",
    "Evening, {name}. Ready to start setting a few things down?",
    "Hi, {name}. Settling in, or still carrying the day around?",
  ],
  night: [
    "It’s getting late, {name}. Let’s start slowing things down.",
    "Hi, {name}. Time to let the day loosen its grip a little.",
  ],
  midnight: [
    "Still up, {nickname}? That’s okay. Let’s be gentle with your mind.",
    "It’s the quiet hours. You don’t have to work anything out right now.",
  ],
};

const HEADER_WORD: Record<TimeTag, string> = {
  morning: "Good morning",
  afternoon: "Good afternoon",
  evening: "Good evening",
  night: "It’s getting late",
  midnight: "Still awake",
};

interface Props {
  now: number;
  variant: "header" | "hero";
}

/** Live, time-of-day-aware greeting. The header one is short; the hero one is a warm sentence. */
export function TimeGreeting({ now, variant }: Props) {
  const slot = timeSlot(now);
  const [pick] = useState(() => Math.floor(Math.random() * 100));

  if (variant === "header") {
    const name = personalization.herName.trim();
    return (
      <p className="text-sm text-muted" aria-live="off">
        {HEADER_WORD[slot]}
        {name ? `, ${name}` : ""}.
      </p>
    );
  }

  const lines = HERO_LINES[slot];
  const line = personalize(lines[pick % lines.length], personalization);
  return <p className="heading text-[1.75rem] sm:text-4xl">{line}</p>;
}
