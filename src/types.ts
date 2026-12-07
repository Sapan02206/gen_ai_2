export type Route = "home" | "story" | "slow" | "letters" | "surprises" | "keepsakes";

export type CategoryId =
  | "little-reminders"
  | "miss-me"
  | "midnight-thoughts"
  | "overthinking"
  | "breathe"
  | "things-i-want-you-to-know"
  | "smile"
  | "future-memories"
  | "note-for-yourself"
  | "open-when"
  | "surprises"
  | "before-sleep";

export type VisualStyle = "lavender" | "blush" | "cream" | "dusk" | "midnight";

export type TimeTag = "morning" | "afternoon" | "evening" | "night" | "midnight";

export interface ExperienceAction {
  /** Short label, e.g. "A tiny thing to try" or "Open the letter". */
  label: string;
  /** Plain-text activity shown inside the card. */
  text?: string;
  /** If set, the action renders as a button that navigates here. */
  route?: Route;
  /** If set together with route "letters", opens that letter. */
  letterId?: string;
}

export interface Experience {
  id: string;
  category: CategoryId;
  title: string;
  message: string;
  action?: ExperienceAction;
  style: VisualStyle;
  /** If omitted, the experience can appear at any time of day. */
  times?: TimeTag[];
}

export interface Letter {
  id: string;
  occasion: string;
  title: string;
  body: string;
  accent: VisualStyle;
  custom?: boolean;
}

export type JournalKind = "free" | "worry" | "answer" | "wish" | "win" | "story";

export interface JournalEntry {
  id: string;
  ts: number;
  kind: JournalKind;
  title?: string;
  text: string;
}

/** Anything the rotation engine can hand out. `times` limits it to certain parts of the day. */
export interface RotationItem {
  id: string;
  times?: TimeTag[];
}

/** One story from his heart: a few pages read one tap at a time, then a closing line to keep. */
export interface Story extends RotationItem {
  /** The feeling it expresses, e.g. "Gratitude". Shown on the card. */
  feeling: string;
  title: string;
  pages: string[];
  closing: string;
  style: VisualStyle;
  /** True for the midnight stories: longer, deeper, and only shown from 12:00 am to 6 am. */
  special?: boolean;
}
