/**
 * ─────────────────────────────────────────────────────────────
 *  PERSONALIZATION — the only file you need to edit to make this yours.
 * ─────────────────────────────────────────────────────────────
 *
 *  Everything here is optional. Leave a value empty ("" or []) and the site
 *  falls back to warm, neutral wording ("you", "me") — nothing is invented.
 *
 *  Inside any message you can use these tokens; they are replaced at runtime:
 *    {name}      → her name           (falls back to "you")
 *    {nickname}  → the special nickname (falls back to "you")
 *    {him}       → his name           (falls back to "me")
 *    {signoff}   → "— His Name"       (falls back to "— Me")
 */

export interface SpecialDate {
  /** What the day is, e.g. "Her birthday". */
  label: string;
  /** "MM-DD" repeats every year (e.g. "03-14"). "YYYY-MM-DD" is a single day. */
  date: string;
  /** Shown on the home page that day. Write it yourself. */
  message: string;
}

export interface Memory {
  title: string;
  text: string;
  /** Free text, e.g. "March 2025". Optional. */
  date?: string;
}

export interface CustomLetter {
  /** Unique, URL-safe id, e.g. "first-snow". */
  id: string;
  /** Shown on the envelope, e.g. "Open when you finish your exams". */
  occasion: string;
  title: string;
  /** Use blank lines between paragraphs. Tokens such as {name} work here. */
  body: string;
}

export interface PersonalConfig {
  herName: string;
  hisName: string;
  nickname: string;
  /** A few lines shown at the top of the home page. Leave "" to hide. */
  personalWelcome: string;
  specialDates: SpecialDate[];
  memories: Memory[];
  customLetters: CustomLetter[];
}

export const personalization: PersonalConfig = {
  herName: "", // her name, e.g. "Aanya"
  hisName: "Sapan",
  nickname: "Honey", // what you call her
  personalWelcome: "", // e.g. "I made this for the days when I can’t pick up."

  // Example:
  // { label: "Her birthday", date: "03-14", message: "Happy birthday, {nickname}. …" }
  specialDates: [],

  // Example:
  // { title: "The rainy bus stop", text: "…", date: "July 2025" }
  memories: [],

  // Example:
  // { id: "exam-week", occasion: "Open when exams are over", title: "You did it", body: "…\n\n{signoff}" }
  customLetters: [],
};

/** Site-wide copy. Change the wording here if you like. */
export const siteCopy = {
  title: "Even When I’m Away",
  tagline: "Even when I’m not there, there’s a little piece of me waiting for you here.",
  secondary: "Take a breath. You’re not alone in this moment.",
};
