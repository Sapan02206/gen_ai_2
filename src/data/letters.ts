import type { Letter } from "../types";

/**
 * The ten "Open when…" letters. Tokens like {name}, {nickname} and {signoff}
 * are filled in from src/config/personalization.ts. Add your own letters there
 * (customLetters) rather than editing these.
 */
export const letters: Letter[] = [
  {
    id: "miss-me",
    occasion: "Open when you miss me",
    title: "On missing each other",
    accent: "blush",
    body: `Hi {nickname},

If you’re opening this, you probably miss me, and I want you to know I’m not rolling my eyes at that. I’m smiling a little. Missing someone is an honest thing to feel, and you never have to hide it or apologise for it.

I can’t always be reachable, and I’d be lying if I said otherwise. But when I’m quiet, it isn’t because you’ve slipped out of my mind. It’s usually because the day got loud, or I’m somewhere I can’t pick up my phone.

For now: put on a song you like, wrap yourself in something warm, and let the missing be there without letting it run the whole afternoon. If you want, save up the things you’d like to tell me. I’d genuinely like to hear them.

{signoff}`,
  },
  {
    id: "overthinking",
    occasion: "Open when you’re overthinking",
    title: "For a very busy mind",
    accent: "lavender",
    body: `Hey you,

I can picture your mind right now with about a thousand tabs open. Let’s close a few together.

First: a thought is not a fact. It’s a thought, even when it’s very confident and keeps repeating itself.

Second: when you’re tired or anxious, your mind fills in blanks with the darkest crayon in the box. That doesn’t mean the picture is true. It means the crayon was close.

Third: you don’t have to solve all of it tonight. You only have to look after the next ten minutes.

If it helps, try the ‘Let’s slow those thoughts down’ section. And if part of the worry is about us, please ask me. I would much rather answer a real question than have you argue with an imagined one.

You’re allowed to feel anxious. You’re not wrong for it. Let’s just not let it hold the pen.

{signoff}`,
  },
  {
    id: "low",
    occasion: "Open when you’re feeling low",
    title: "A very low-effort letter",
    accent: "dusk",
    body: `{nickname},

You don’t have to explain today to anyone, including yourself. You don’t need to be cheerful, productive, or okay for this letter. It asks nothing of you.

If you can manage the smallest things, try them: a glass of water, something to eat, a window opened, one soft thing to wear. Not to fix anything, only to be kind to the person who’s carrying all of this.

Low days are real, and they’re heavy, and you’re not weak for having them. Sometimes they pass in a day. Sometimes they hang around longer than anyone would like.

If it’s been going on for a while, or it feels bigger than you can carry, please talk to someone who can be there in person, like a friend, someone in your family, or a professional. Reaching for help is a form of looking after yourself, not a failure of it.

I’m glad you’re here, and I hope you’ll be gentle with yourself today.

{signoff}`,
  },
  {
    id: "cant-sleep",
    occasion: "Open when you can’t sleep",
    title: "A short one, on purpose",
    accent: "midnight",
    body: `It’s late, and I’m guessing your mind is awake in a way you didn’t ask for.

Here’s all I’ve got:

Lower your screen brightness. Put your phone down after this. Let your shoulders drop an inch. Breathe in for four, out for six, a few times, with no pressure to do it perfectly.

If your thoughts start building scenarios, remind them it’s the middle of the night, and nothing gets properly decided at this hour. The list will keep. The morning will be better at it than you are right now.

Rest counts even when sleep is taking its time. You’re not failing at anything by lying there.

Goodnight, {nickname}.

{signoff}`,
  },
  {
    id: "unappreciated",
    occasion: "Open when you feel unappreciated",
    title: "Someone noticed",
    accent: "blush",
    body: `Dear {name},

I’m sorry if it feels like the effort you put in has gone unnoticed lately. That’s a tiring place to be, giving and giving and hearing nothing back.

So, from me: I see the work you do that nobody applauds, the patience, the small kindnesses, the days you kept going when you were running on empty. It matters. It counts for something even when nobody says so out loud.

Three small things to try today. Write down what you did that you’d like credit for. Do one thing that’s only for you. And if there’s something you need from someone, consider telling them plainly. People often can’t see what we assume is obvious.

You deserve to be thanked, {nickname}. Consider this a small first instalment.

{signoff}`,
  },
  {
    id: "smile",
    occasion: "Open when you need a smile",
    title: "Zero advice, some silliness",
    accent: "cream",
    body: `OFFICIAL ANNOUNCEMENT

Please be advised that the following items have been approved for immediate use:

1. One (1) dramatic sigh, to be taken at your own pace.
2. Several (2–3) sips of water.
3. A short, undignified wiggle of the hands, shoulders or both.
4. The right to roll your eyes at this letter.
5. A strong chance that somewhere, a pigeon is rooting for you.

There is no advice in this letter whatsoever. There is no wisdom either. It is simply a piece of paper that wants you to know that you are allowed to be a little silly today.

Thank you for your attention. Please enjoy a biscuit, tea or equivalent.

{signoff}`,
  },
  {
    id: "angry",
    occasion: "Open when you’re angry",
    title: "Anger is allowed",
    accent: "dusk",
    body: `{nickname},

You’re allowed to be angry. I mean that. It’s not a flaw or something to apologise for. Anger usually shows up because something mattered and got stepped on.

Before you do anything with it, a few thoughts. You don’t need to send the message right now. Hold it for a bit; the version you send after a walk is usually truer than the version you send in the heat. If you want to get it all out, write it down, every unfair, unpolished word, and keep it for yourself.

When you’re ready, ask yourself: what was I actually hurt by? What do I need? Sometimes the answer is an apology, sometimes space, sometimes just to be heard.

And if any of it is about me, tell me. I might not respond perfectly in the moment, but I’d rather hear the real thing than have you swallow it quietly.

{signoff}`,
  },
  {
    id: "doubt",
    occasion: "Open when you doubt yourself",
    title: "A case for you",
    accent: "lavender",
    body: `Hey {nickname},

Self-doubt tends to visit people who care about doing things well. That’s not a flaw in you; it’s a side effect of caring. But it can be an unfair judge, because it only ever presents one side.

So let’s hear from the other side. Take a piece of paper, or the journal here, and write down three things you’ve handled that you weren’t sure you could. Then three things people have relied on you for. Then one thing you’ve learned that you didn’t know a year ago.

That’s evidence. Doubt hates evidence.

You don’t have to feel confident to carry on. Confidence tends to turn up after the first small step, not before it. You can take that step while still feeling nervous. Plenty of brave things are done by nervous people.

{signoff}`,
  },
  {
    id: "motivation",
    occasion: "Open when you need motivation",
    title: "Start very, very small",
    accent: "cream",
    body: `Dear {name},

There’s no pep talk coming. No ‘rise and grind’. Motivation is overrated, and it’s often a feeling that arrives after you’ve begun, not before.

So: make the first step ridiculously small. Not ‘write the report’, but ‘open the document’. Not ‘clean the room’, but ‘put away one thing’. Set a timer for five minutes and let yourself stop when it rings. Often you won’t, and if you do, five minutes is still five more than none.

If you’re really out of energy, that’s information too. Rest isn’t laziness; sometimes it’s the most productive thing available.

Whatever you decide, be on your own side while you do it.

{signoff}`,
  },
  {
    id: "loved",
    occasion: "Open when you simply want to feel loved",
    title: "Just because",
    accent: "blush",
    body: `{nickname},

No special occasion. You just wanted to feel cared about, and that’s a perfectly good reason to open a letter.

So here it is, plainly. You matter to me, and that isn’t conditional on how well your day went, how much you got done, or how you look. You don’t have to earn it back each morning.

I can’t be everywhere, and I won’t pretend I can. But I do care, and I hope you can feel it even on the days when I’m away.

Take a moment. Put a hand on your heart if you like. Let it be true for a few breaths, and then go and be kind to yourself, as someone who is cared about.

{signoff}`,
  },
];
