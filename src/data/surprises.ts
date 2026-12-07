export const compliments: string[] = [
  "You have a way of making ordinary moments feel a bit softer.",
  "The care you put into small things is easy to miss, but never unimportant.",
  "You’re braver than you give yourself credit for, especially on the days you don’t feel brave.",
  "You’re good at looking after people, and I hope you let yourself be looked after in return.",
  "Your honesty about how you feel is a kind of strength.",
  "You make it easy to want to do thoughtful things.",
  "You listen in a way that makes people feel heard.",
  "Your sense of humour is a quiet little gift.",
  "You keep trying even when it’s not easy, and that’s admirable.",
  "You’re allowed to be proud of how far you’ve come, even if you can still see how far there is to go.",
  "You’re thoughtful in ways you probably don’t even notice.",
  "The world is a little warmer because you’re in it.",
  "You’re more capable than your worst day makes you feel.",
  "You deserve the same patience you give everyone else.",
  "The way you care about things says a lot about the kind of person you are.",
  "You’re good company, even when you’re quiet.",
];

export const cuteQuestions: string[] = [
  "If you could teleport anywhere for exactly one hour, where would you go?",
  "What’s a tiny thing that always makes your day better?",
  "If today had a theme song, what would it be?",
  "What’s the comfiest place you’ve ever been?",
  "What’s one small thing you’re looking forward to this week?",
  "If you could have any superpower that only worked on very small problems, what would it be?",
  "What’s a smell that makes you feel instantly calm?",
  "If you could have breakfast with anyone, living or fictional, who would it be?",
  "What would a perfect, lazy hour look like for you?",
  "What’s something you did recently that you’re quietly proud of?",
  "If your mood had a colour right now, what would it be?",
  "What’s a snack you’d defend in a court of law?",
];

export interface QuizQuestion {
  prompt: string;
  options: { text: string; points: string }[];
}
export interface QuizResult {
  title: string;
  message: string;
  action: { label: string; route: "slow" | "letters" | "surprises" | "keepsakes" };
}

/** Quiz 1: a gentle "what do I need right now?" with four meaningful results. */
export const needsQuiz: { title: string; questions: QuizQuestion[]; results: Record<string, QuizResult> } = {
  title: "What do you need right now?",
  questions: [
    {
      prompt: "Right now your head feels most like…",
      options: [
        { text: "A crowded room", points: "quiet" },
        { text: "A heavy blanket", points: "rest" },
        { text: "A phone on 2% battery", points: "body" },
        { text: "A puzzle with one piece missing", points: "connection" },
      ],
    },
    {
      prompt: "Which of these sounds best for the next hour?",
      options: [
        { text: "Silence and a window", points: "quiet" },
        { text: "Sleep, or something close to it", points: "rest" },
        { text: "Something warm to eat or drink", points: "body" },
        { text: "Talking to someone who gets me", points: "connection" },
      ],
    },
    {
      prompt: "If you could change one thing about this moment…",
      options: [
        { text: "Fewer thoughts", points: "quiet" },
        { text: "More time", points: "rest" },
        { text: "More comfort", points: "body" },
        { text: "More closeness", points: "connection" },
      ],
    },
  ],
  results: {
    quiet: {
      title: "A quieter mind",
      message:
        "What you may need most is for your thoughts to slow down. You don’t have to win anything or solve anything. Try the breathing exercise for a minute or two and see whether the room feels a little bigger afterwards.",
      action: { label: "Slow the thoughts down", route: "slow" },
    },
    rest: {
      title: "Some real rest",
      message:
        "Your answers lean towards tiredness, the kind that sleep, quiet, or a lighter schedule would help most. If you can, let something wait. Rest is a legitimate answer, not a delay.",
      action: { label: "Read the sleepless-night letter", route: "letters" },
    },
    body: {
      title: "A little bodily kindness",
      message:
        "Your body may be asking for something simple: water, a warm drink, food, a stretch, fresh air. It’s an unglamorous answer, and quite often the right one.",
      action: { label: "Try a tiny challenge", route: "surprises" },
    },
    connection: {
      title: "A bit of closeness",
      message:
        "You might be longing for connection. That’s completely understandable. It might help to message a friend, say how you’re feeling out loud, or read something written for exactly this feeling.",
      action: { label: "Open a letter", route: "letters" },
    },
  },
};

export interface ThoughtItem {
  statement: string;
  isFact: boolean;
  explanation: string;
}

/** Quiz 2: fact or assumption? Teaches the distinction without any scoring pressure. */
export const factQuiz: { title: string; items: ThoughtItem[] } = {
  title: "Fact or assumption?",
  items: [
    {
      statement: "“They haven’t replied yet, so they must be upset with me.”",
      isFact: false,
      explanation:
        "The first half is a fact. The second half is an assumption. A late reply has dozens of possible reasons, and most of them have nothing to do with you.",
    },
    {
      statement: "“My phone shows no new messages since 3 pm.”",
      isFact: true,
      explanation: "That’s something you can check. It’s a fact. What it means is a separate question.",
    },
    {
      statement: "“I’m definitely going to mess this up.”",
      isFact: false,
      explanation:
        "That’s a prediction dressed up as a fact. It might feel certain, but nobody has a view of the future, including your anxious mind.",
    },
    {
      statement: "“I feel anxious right now.”",
      isFact: true,
      explanation:
        "Yes, the feeling itself is a fact, and it’s completely valid. What the feeling predicts is a separate matter, and that’s where the guessing starts.",
    },
  ],
};

export interface Challenge {
  title: string;
  task: string;
  done: string;
}

export const challenges: Challenge[] = [
  { title: "Three slow breaths", task: "Take three breaths that are each a little slower than the last.", done: "Three slow breaths, done. Your body just got a small signal that it can ease up." },
  { title: "A glass of water", task: "Go and drink a full glass of water. Walk to the tap for bonus stretching.", done: "Hydration unlocked. That counts as looking after yourself." },
  { title: "Find three green things", task: "Look around and spot three green things. Any shade, any size.", done: "Three green things found. Your mind just had a tiny holiday from its worries." },
  { title: "Stand and stretch", task: "Stand up and reach towards the ceiling, then let your arms flop down. Twice.", done: "Stretched. Your shoulders send their thanks." },
  { title: "Kind message", task: "Send a short, kind message to someone you like. No agenda needed.", done: "You added a little warmth to someone’s day. That’s a lovely thing to have done." },
  { title: "One thing you did well", task: "Think of one thing you did well today, however small, and say it out loud.", done: "Noted and officially recognised. Small things deserve to count." },
  { title: "Two minutes of fresh air", task: "Step outside, or open a window, and breathe for two minutes.", done: "Fresh air delivered. A change of air can make a change of mood." },
  { title: "Tidy one thing", task: "Put away exactly one item that’s out of place. Just one.", done: "One thing tidier than before. That’s a real, small win." },
  { title: "Three songs", task: "Pick three songs that make you feel okay and play one of them.", done: "Playlist started. Let the music do a little of the heavy lifting." },
  { title: "Soften your face", task: "Relax your forehead, unclench your jaw, and let your tongue drop from the roof of your mouth.", done: "A softer face, a softer evening. Well done." },
];

export const funnyMessages: string[] = [
  "Breaking news: local person is doing better than she thinks. More at eleven.",
  "I asked a very wise owl for advice about you. It said, ‘Who?’ and then, ‘Oh, her. Yes, she’s great.’",
  "Your to-do list has been informed that it is not the boss of you. It’s taking this badly.",
  "A cloud is currently shaped like a sleepy sheep. It’s doing its best. So are you.",
  "Scientists have confirmed that a blanket plus a snack improves most situations by 40%. Scientists are me.",
  "Your brain: ‘Let’s panic about something from 2017.’ You: ‘Not today, thank you.’",
  "I would like to formally nominate you for the award of ‘Most Likely To Be Hard On Herself For No Reason.’ I will be voting against.",
  "Your inner critic has been reassigned to the department of Hush. Their new office is small and has no windows.",
  "Somewhere, a bee is working extremely hard so you can have a flower to look at. Take it as a sign of general goodwill.",
  "Fun fact: you can’t be both frowning and sticking your tongue out at the same time. Go on, test it.",
  "A teapot somewhere sends its regards and a lot of steam.",
  "The universe has asked me to tell you that it didn’t mean to make today so long.",
];

export interface Flower {
  id: string;
  name: string;
  emoji: string;
  meaning: string;
}

export const flowers: Flower[] = [
  { id: "lavender", name: "Lavender", emoji: "🪻", meaning: "For calm. It’s the one that smells like things settling down." },
  { id: "sunflower", name: "Sunflower", emoji: "🌻", meaning: "For turning towards the light, even slowly, even on cloudy days." },
  { id: "daisy", name: "Daisy", emoji: "🌼", meaning: "For simple joy. It doesn’t need to be impressive to be lovely." },
  { id: "tulip", name: "Tulip", emoji: "🌷", meaning: "For fresh starts, including the very small kind you make on an ordinary Tuesday." },
  { id: "blossom", name: "Blossom", emoji: "🌸", meaning: "For gentleness. A reminder that soft things can still be sturdy." },
  { id: "hibiscus", name: "Hibiscus", emoji: "🌺", meaning: "For warmth, and for being allowed to take up a bit of colour in the world." },
];

export const hugMessages = {
  short: "A quick squeeze! It’s brief, but it was real. Come back for a longer one whenever you like.",
  medium: "That was a good one. Shoulders a little lower now? Hugs are for dropping the day, even for a moment.",
  long: "That was a proper, take-your-time hug, the kind you only end when you’re ready. Hold on to that feeling for a few more breaths.",
};

export const smileReasons: string[] = [
  "Somewhere there’s a soft blanket with your name on it.",
  "Sunsets happen every single day, and you don’t have to do anything to earn them.",
  "At some point today, a hot drink or a cold glass of water will taste unreasonably good.",
  "There are people who think of you more often than you realise.",
  "Clean sheets exist. That’s a very real thing.",
  "The best part of the day might still be hiding.",
  "Your favourite song is still out there waiting for the right moment to play.",
  "Somewhere, a dog is wagging its tail for no reason at all. It could be for you.",
  "You’ve made it through every difficult day so far, and that’s a pretty decent track record.",
  "Rain on a window is a very good sound.",
  "There’s a chance of a really good snack in your near future.",
  "You’ve probably made someone smile this week without even noticing.",
  "Small joys are still joys. They don’t need to be big to count.",
  "Pillows have a cool side. It’s the little things.",
];

export const wishReplies: string[] = [
  "That’s a good wish. Wishes tend to feel less far away when you picture the very first small step towards them.",
  "Saved. Tomorrow-you can check back and see how it went, with no pressure at all.",
  "A lovely thing to wish for. Whatever tomorrow brings, may it leave a little room for this.",
  "Kept safely on this device. Wishes don’t need to be big to be worth making.",
];
