import { maker } from "./helpers";

/** Soft, short-lived moods around the edges of the day. */

const m = maker("mo", "cream", ["morning"]);
export const morningStories = [
  m(1, "Morning wishes", "Good morning, my Sweet Heart ☀️", [
    "Good morning, my Sweet Heart! ☀️ Before the day grabs you, I wanted to be the first soft thing in it.",
    "Take a slow breath. Stretch a little. Let your shoulders drop.",
    "Whatever today holds, you don't have to do it perfectly. Just kindly.",
    "I'm sending you my best wishes for every little thing on your list.",
    "Go gently into the day, Honey. A piece of me goes with you. 🌸",
  ], "Good morning, my Queen. 👸"),
  m(2, "Fresh start", "A fresh page", [
    "A new day is like a fresh page, and I'd love for you to write on it with a soft pen. 📖",
    "Yesterday's worries don't have to follow you in.",
    "Yesterday's mistakes, yours or mine, are allowed to rest.",
    "Today you only have to take it one hour at a time.",
    "And I'm cheering for you in every one of them.",
  ], "New day, new page, same wonderful you."),
  m(3, "Care", "Take care of my favourite person", [
    "Quick checklist, Madam: have you had water? 💧 Have you eaten properly?",
    "I know it sounds basic. But you can't look after the world if you forget to look after you.",
    "A tired, hungry heart makes every worry feel louder than it is.",
    "So please, one glass of water and one proper bite. For me?",
    "I'll feel so much better knowing you did. 🥰",
  ], "Take care of my favourite person. (That's you.)"),
  m(4, "Closeness", "Carry me in your pocket today", [
    "Imagine I tucked a tiny note into your pocket this morning. 💌",
    "It says: you've got this.",
    "It also says: if it gets hard, take a break, and think of someone who believes in you.",
    "And it says: I'm thinking of you, even when I'm busy.",
    "So go out there. If anything feels heavy, reach into your pocket. I'm in there.",
  ], "Pocket note delivered. Have a lovely day."),
  m(5, "Encouragement", "Today, count the small wins", [
    "Today, count the small wins: getting up, answering that message, drinking water, taking that breath.",
    "Big days are made of small ones.",
    "You don't have to conquer everything. Just show up, as you.",
    "That's more than enough for me, and for anyone who loves you. 💗",
    "I'm proud of you before the day has even begun.",
  ], "Small wins count. Go and collect some."),
  m(6, "Warmth", "Sunshine for you", [
    "If I could send you something this morning, it would be sunshine in a bottle. ☀️",
    "Since I can't, here are some words that I hope feel warm instead.",
    "You're kind. You're strong. You're loved.",
    "Let that be the first thing you remember today.",
    "Now go and shine, Sweetudi. 🌻",
  ], "Sunshine delivered. 🌻", { style: "blush" }),
];

const e = maker("ev", "dusk", ["evening", "night"]);
export const eveningStories = [
  e(1, "Rest", "You did enough today", [
    "The day is winding down. Let me say something your mind might not say: you did enough today.",
    "Even if your list isn't finished. Even if some things felt too heavy.",
    "Enough doesn't have to be perfect.",
    "You showed up, you tried, you kept going. That's enough.",
    "Rest now, Honey. You've earned it. 🌆",
  ], "You did enough. I'm proud of you."),
  e(2, "Support", "Lean on me for a bit", [
    "Tired? Then lean on me for a bit, even from far away.",
    "I know it isn't the same as a real shoulder.",
    "But I can be the voice that says: it's okay to be tired.",
    "The world will still be there tomorrow.",
    "For tonight, let someone else hold the weight of caring. Let it be me. 🫶",
  ], "Lean. I've got you in my heart."),
  e(3, "Gratitude", "Thank you for today", [
    "I wanted to thank you for today.",
    "For whatever you did, big, small, or barely visible.",
    "For continuing to be the person you are.",
    "For caring about things, and about me.",
    "Thank you, my Sweet Heart. Truly. ❤️",
  ], "Thank you for today."),
  e(4, "Letting go", "Put the day down", [
    "Imagine placing the whole day in a basket by the door. 🧺",
    "All the unread messages, the awkward moments, the ‘should haves’.",
    "They can wait there until morning.",
    "You don't have to carry them through the evening.",
    "Take a deep breath. Now your hands are free, and you can do something kind for yourself. 💗",
  ], "The basket will keep. You rest."),
  e(5, "Togetherness", "If I were sitting beside you", [
    "If I were sitting next to you right now, I wouldn't say anything clever.",
    "I'd probably just hand you a cup of tea and ask about your day. 🍵",
    "Then I'd listen, really listen, to all of it.",
    "That's the version of me I wish I could be more often.",
    "Since I can't be there, let this story sit beside you for a while.",
  ], "Imagine the tea. I'm listening.", { style: "cream" }),
  e(6, "Gratitude", "Counting blessings", [
    "Evening is a good time to count blessings.",
    "One of mine: you.",
    "Another: the way you try to understand me.",
    "Another: that we can talk, even if sometimes it's only through little corners like this.",
    "My list is long, and you're at the very top of it. 🥰",
  ], "Blessings counted. You're first.", { style: "blush" }),
];

const n = maker("ni", "midnight", ["night"]);
export const nightStories = [
  n(1, "Goodnight", "Before you sleep, hear this", [
    "It's late, my Sweet Heart. Before you sleep, hear this. 🌙",
    "Whatever happened today is over now.",
    "Whatever worry is sitting on your chest doesn't need to be solved tonight.",
    "You are loved. That doesn't change when you close your eyes.",
    "Now take a slow breath. In... and out.",
  ], "Sleep well. You're loved."),
  n(2, "Goodnight", "Goodnight, Honey", [
    "Goodnight, Honey. 🌙",
    "Thank you for today. For being you, for trying, for caring.",
    "I hope your pillow is soft and your thoughts are gentle.",
    "I hope you dream something sweet.",
    "I'll be thinking of you in the quiet hours, in my own way.",
  ], "Goodnight, my Queen. ❤️"),
  n(3, "Calm", "No overthinking tonight", [
    "Overthinking loves the night. Let's not hand it the keys.",
    "Whatever your mind is whispering, a worry, a doubt, a what-if, it's tired too.",
    "At this hour, everything looks bigger than it really is.",
    "In the morning, it'll shrink back to its real size.",
    "Tonight, your only job is rest. 🌙",
  ], "Let the worries sleep first."),
  n(4, "Lullaby", "A lullaby in words", [
    "Close your eyes. I'll sing you a lullaby, in words, since my singing is questionable. 😅",
    "Hush now, the day is done.",
    "The stars are out, and they're watching over you.",
    "Your heart is light, your breath is slow.",
    "And somewhere, someone is thinking of you softly. 🌠",
  ], "Hush. Sleep. Dream."),
  n(5, "Hope", "Tomorrow will be gentle", [
    "Here's a little hope to take to bed.",
    "Tomorrow isn't asking you to be perfect.",
    "It's offering you another chance to smile, to rest, to try.",
    "I hope it brings you something sweet.",
    "And whatever it brings, I hope you can feel that someone is on your side. 💗",
  ], "Tomorrow, softly."),
  n(6, "Care", "Consider yourself tucked in", [
    "Consider yourself tucked in. 🛏️",
    "Blanket pulled up, phone down, lights low.",
    "I wrapped you in my best wishes while you weren't looking.",
    "May you sleep deeply and wake up feeling lighter.",
    "Goodnight, Sweetudi. ❤️",
  ], "Tucked in with love."),
];
