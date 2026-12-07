/**
 * ─────────────────────────────────────────────────────────────
 *  OUR STORY — the chapters she walks through. Edit freely.
 * ─────────────────────────────────────────────────────────────
 *
 *  • Each chapter is a scene. Lines appear one by one as she taps.
 *  • Tokens work everywhere: {name} {nickname} {him} {signoff}
 *  • `yourLines` is empty on purpose: add REAL moments there (a place, a
 *    date, a joke only you two know). They are shown after the default lines.
 *  • Nothing here invents memories. The default lines only say what you told
 *    me: she understood, she stayed, she proved you wrong, and you're thankful.
 */

export interface Chapter {
  id: string;
  title: string;
  /** Soft sky colours for this scene: [top, bottom]. */
  sky: [string, string];
  lines: string[];
  /** Your own real lines for this chapter. Shown after the defaults. */
  yourLines: string[];
}

export interface StoryConfig {
  intro: { kicker: string; title: string; button: string };
  chapters: Chapter[];
  finale: { title: string; lines: string[] };
  /** "YYYY-MM-DD". If set, the finale shows how many days you've shared. Leave "" to hide. */
  togetherSince: string;
  /**
   * A voice note from you. Put the audio file in the `public/` folder
   * (for example public/voice.mp3) and write "voice.mp3" here. Leave "" to hide the player.
   */
  voiceNote: string;
  voiceNoteLabel: string;
}

export const story: StoryConfig = {
  intro: {
    kicker: "Made for you, {nickname}",
    title: "A little story, told by the stars",
    button: "Begin",
  },

  chapters: [
    {
      id: "before",
      title: "Before you",
      sky: ["#1b1446", "#3a2a78"],
      lines: [
        "There was a part of my life that felt quietly missing.",
        "I didn't even have the right words for it. I only knew something was empty.",
        "That kind of true, genuine understanding… I'd honestly started to think it was rare, maybe even something that only exists in stories.",
      ],
      yourLines: [],
    },
    {
      id: "then-you",
      title: "And then, you",
      sky: ["#2a1a5e", "#6a3f9a"],
      lines: [
        "And then there was you. 💗",
        "Someone so sweet, so real, that life started to feel warmer and fuller just because you were in it.",
        "You made my life special, {nickname}. I don't say it enough, so I'm saying it here.",
      ],
      yourLines: [],
    },
    {
      id: "hard-days",
      title: "Even on the hard days",
      sky: ["#2b1840", "#7a3b6e"],
      lines: [
        "We've had our fights. We've had hurtful moments, and days that hurt to feel.",
        "I know I haven't always made it easy.",
        "And still, you understood. Even when it was painful, you understood.",
        "And you stayed. 🥹",
        "I will never take that lightly.",
      ],
      yourLines: [],
    },
    {
      id: "proved-wrong",
      title: "You proved me wrong",
      sky: ["#3a1d4d", "#b45a86"],
      lines: [
        "I used to believe that a girl this genuine, this loyal, was almost impossible to find these days.",
        "You didn't just prove that wrong.",
        "You made me believe in it. You made me feel it, for real.",
        "I'm so glad I was wrong. ❤️",
      ],
      yourLines: [],
    },
    {
      id: "thankful",
      title: "Thank you",
      sky: ["#40204f", "#d9788f"],
      lines: [
        "Thank you for your patience. Thank you for your honesty.",
        "Thank you for understanding the things I struggle to say.",
        "Thank you for being the kind of person who makes a relationship feel safe.",
        "You deserve to hear that, and to feel it, not only on the good days.",
      ],
      yourLines: [],
    },
    {
      id: "away",
      title: "Even when I'm away",
      sky: ["#171b4a", "#4a3f9a"],
      lines: [
        "There will be days I'm hard to reach. I won't pretend otherwise.",
        "When that happens, it's never because you've slipped out of my heart.",
        "I can't promise I'll always be available. But I can promise that I care, and that this feeling doesn't switch off when my phone does.",
        "So I made this place. A little piece of me, waiting here whenever you need it. 🌙",
      ],
      yourLines: [],
    },
  ],

  finale: {
    title: "Every star, lit.",
    lines: [
      "Whenever you miss me, come back to this sky.",
      "Whenever your thoughts get loud, come and breathe here for a while.",
      "You are loved, {nickname}, on the days I'm beside you and on the days I'm not.",
    ],
  },

  togetherSince: "",
  voiceNote: "",
  voiceNoteLabel: "Press play. This one's my voice.",
};
