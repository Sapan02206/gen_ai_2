import { maker } from "./helpers";

/**
 * Stories for the daytime and evening (6 am to 10 pm), 45 minutes apart.
 * Each one is a different feeling, in his voice. Pet names (Honey, Sweetudi,
 * Sweet Heart, my Queen) come from his own message. Nothing here invents a
 * shared memory; it only says what he has said to be true.
 */
const s = maker("dy", "blush", ["morning", "afternoon", "evening"]);

export const dayStories = [
  s(1, "Gratitude", "Thank you for being you", [
    "Hey, my Sweet Heart 💗 I want to start with two words I should say more often: thank you.",
    "Thank you for this journey, and for the real, genuine understanding between us. Before you, something like it was missing in my life, and I didn't even know how much.",
    "You made my life special, Honey. Not with big things, just by being someone so sweet and so true.",
    "Some people spend years looking for a person who truly understands them. I'm lucky enough to have found that in you. 🥹",
    "So wherever your day takes you, carry this with you: somebody is deeply, quietly thankful for you.",
  ], "You are someone's biggest ‘thank God’. Mine. ❤️"),

  s(2, "Admiration", "The girl who proved me wrong", [
    "Can I tell you something I used to believe? 🙈",
    "I used to think a genuine, loyal girl was next to impossible to find in this generation. Honestly, I'd almost made peace with that.",
    "Then you came along, and you didn't just prove me wrong. You made me believe in it. You made me feel it.",
    "Being wrong has never felt this good, my Queen 👸",
    "I hope you know how rare you are. Not rare like a nice compliment. Rare like something I want to cherish with my whole heart.",
  ], "Proven wrong, and so much happier for it. ❤️", { style: "dusk" }),

  s(3, "Understanding", "You understood, even when it hurt", [
    "There's a thing you do that I don't think you realise is a superpower.",
    "When we've had misunderstandings, when words came out wrong, when hearts got hurt, you still tried to understand me.",
    "Not everyone does that. Many people walk out of the conversation, or out of the person. You stayed in it with me.",
    "I know it costs you something each time. Your patience isn't free, and I never want to treat it like it is.",
    "So today I just want to say: I see it. I see you trying to understand. And it means everything. 💗",
  ], "Being understood by you is one of the best things in my life.", { style: "lavender" }),

  s(4, "Thankfulness", "And you stayed", [
    "Some words are small, but they hold a whole world. ‘You stayed.’",
    "After the fights, after the hurt, after the days when love felt tired, you stayed. 🥹",
    "I don't know if I've ever told you plainly how much that matters to me. Staying is not the easy thing. It's the brave thing.",
    "Whenever I think about what makes you so special, this is near the top of the list: you don't run when it gets hard.",
    "I hope I make staying feel worth it, Honey. I'm trying to, every day.",
  ], "Thank you for staying. I notice it, and I always will."),

  s(5, "Missing you", "When you cross my mind", [
    "You know those moments when I'm in the middle of something, and suddenly... you?",
    "No reason. No warning. Just you, floating into my thoughts, and everything inside me goes a little softer.",
    "Right now is one of those moments, so I wrote you this. 💌",
    "I miss you in the small, ordinary ways, not only on big days.",
    "And if you're missing me too, then let's meet here, in this little corner of the sky. 🌙",
  ], "You crossed my mind. Again. Happily.", { style: "lavender" }),

  s(6, "Sweetness", "My sweet, sweet Honey", [
    "Do you know what your name does to my heart? Nothing dramatic. It just makes me smile for no reason.",
    "You are the sweetest person I know, Sweetudi 🥰 sweet in the way you care, in the way you forgive, in the way you try.",
    "Sweetness like yours is not a small thing. It makes people feel safe.",
    "And it has made me feel safe, more than I know how to say.",
    "So take this as a tiny thank-you for being exactly the person you are.",
  ], "Sweet, sweet Honey. Please never lose that part of you. ❤️"),

  s(7, "Respect", "Rare, like a quiet miracle", [
    "Loyalty doesn't make noise. It shows up in small, repeated choices.",
    "I've seen yours: in how you keep trying, how you keep caring, how you stay true even on difficult days.",
    "In a world where so many things feel temporary, you feel like something real.",
    "I want you to know that I notice. Not only on special days, but on every ordinary one. 💗",
    "You are the true, loyal girl I once thought only existed in stories.",
  ], "Thank you for being real, Honey. It's the rarest gift.", { style: "dusk" }),

  s(8, "Sorry", "For the days I hurt you", [
    "Today I want to say something that's hard to say well: I'm sorry. 😔",
    "I know there have been days when I said things, or acted in ways, that hurt you. Some of that pain stayed longer than it should have.",
    "You never made me feel small for my mistakes. You kept trying to understand me, even then. That says everything about your heart.",
    "I can't change what's already happened, but I can keep learning, keep listening, and keep trying to be gentler. 🥺",
    "Thank you for forgiving, Sweetudi. And for believing that we can keep growing.",
  ], "I'm sorry for the hurt, and so thankful for your grace. ❤️", { style: "lavender" }),

  s(9, "Pride", "Proud of you, my Queen", [
    "Stand up straight for a second, my Queen 👸 I have something to tell you.",
    "I'm proud of you. Not for something huge. Just for you: for how you handle things, for how you keep going, for how much heart you carry.",
    "You don't always see yourself clearly. You see everyone else's good so easily, and your own so rarely.",
    "So let me be your mirror for a minute: you are kind, you are strong, and you're doing better than you think.",
    "Go on. Take that with you.",
  ], "Proud of you, in the quiet, real way, every single day."),

  s(10, "Safety", "You feel like home", [
    "There's a feeling I've been trying to name, and I think I've finally got it: home.",
    "Not a place. A person. You feel like someone I can be honest with, tired with, silly with.",
    "With you, I don't have to perform. I can just be me. 💗",
    "I hope I feel like that for you too, a place where you can put your bags down.",
    "And whenever the world feels loud, remember that you have a safe place in my heart.",
  ], "Home is wherever your understanding is. For me, that's you.", { style: "cream" }),

  s(11, "Growing", "Who I am because of you", [
    "Sometimes I think about who I was before, and who I am now.",
    "You've changed me in quiet ways. Softer, a little more patient, more thoughtful about how my words land.",
    "You never demanded any of it. You just loved me in a way that made me want to grow.",
    "That's a gift, Honey. The kind that doesn't expire.",
    "If I'm a better person today, a lot of that has your fingerprints on it. 🥹",
  ], "Thank you for making me better, without ever making me feel small."),

  s(12, "Wishes", "What I wish for you today", [
    "I made you a list of wishes for today. Some small, some big. 🌟",
    "I wish you a gentle mind, and food that actually tastes good.",
    "I wish you kind people around you today, and patience from the world when you need it.",
    "I wish you laughter that surprises you, and rest that actually refreshes you.",
    "And I wish that when things feel heavy, you remember how deeply you're cared for. 💗",
  ], "May today be kind to you, my Sweet Heart.", { style: "cream" }),

  s(13, "Playful love", "Chief Officer of Missing You 😄", [
    "Good news, Madam: I have officially been appointed Chief Officer of Missing You. 😄",
    "My duties include: thinking of you randomly, smiling at nothing, and being annoyingly sentimental.",
    "Performance review: excellent. Salary: one (1) very large heart ❤️",
    "Complaints about my being too cheesy may be filed directly in the nearest bin.",
    "Meanwhile, you are hereby named Chief Officer of Being Adorable. No pressure. 😌",
  ], "Signed, your very sincere and slightly silly {him}.", { style: "cream" }),

  s(14, "Gratitude", "The little things I'm thankful for", [
    "Not everything I'm grateful for is big. Let me tell you the small ones.",
    "I'm thankful for the way you understand what I mean even when I say it badly.",
    "For the way you care without making it a performance.",
    "For your honesty, even when it's not easy to say or to hear.",
    "For all the little ways you make an ordinary day feel lighter. 🥰",
  ], "Little things. Huge gratitude."),

  s(15, "Appreciation", "Your patience, my treasure", [
    "Patience is a form of love that doesn't get applauded.",
    "You've been patient with me on days I didn't deserve it. You've waited, listened, tried again.",
    "I want to say thank you, properly, with my whole heart.",
    "I know patience can get tired. I never want you to feel you must be endlessly patient. You're allowed to need things too.",
    "And I'll keep working to be someone worth that patience. 💗",
  ], "Your patience is a treasure, and I handle it with care.", { style: "lavender" }),

  s(16, "Hope", "Pictures I like to imagine", [
    "Do you ever daydream? I do. Mostly about us, in ordinary, happy moments. ☁️",
    "Like sitting somewhere quiet, talking about nothing, laughing about everything.",
    "Like the kind of day when nothing special happens, and it still feels special because you're there.",
    "These aren't plans or promises, just hopes. Soft ones, that I like holding.",
    "I hope you daydream a little too, Honey. You deserve gentle things to look forward to.",
  ], "Daydreams are free. Let's keep a few of them.", { style: "dusk" }),

  s(17, "Comfort", "On the days you feel small", [
    "If you're reading this on a heavy day, come sit with me for a minute.",
    "I know there are days you feel small, tired, or not enough. Those days are real, and I won't tell you to just ‘cheer up’.",
    "But let me tell you what I see from outside your head: someone strong, who keeps going, who cares deeply.",
    "You don't have to shine all the time. You're allowed to be tired and still be wonderful.",
    "Breathe. Drink some water. Let me hold a little space for you in my heart for a while. 🫶",
  ], "Small day, big heart. You are enough.", { style: "lavender" }),

  s(18, "Reflection", "What our hard days taught me", [
    "I've been thinking about our hard days: the fights, the misunderstandings, the moments that stung.",
    "And I realised something. They never made me love you less. They showed me who you are when things are difficult.",
    "You're someone who comes back to talk. Who tries to understand, even when you're hurt.",
    "That's what makes you feel safe to me. A love that gets through the difficult days is a love I can trust.",
    "Thank you for every conversation we got through. 💗",
  ], "The hard days were hard. You made them bearable.", { style: "dusk" }),

  s(19, "Trust", "Thank you for trusting me", [
    "Trust is such a quiet gift. You can't see it, but you feel it.",
    "Thank you for trusting me with your feelings, your worries, and the real you.",
    "I know that isn't always easy, especially after being hurt.",
    "I don't take it lightly. I want to be someone whose heart feels safe to you.",
    "And whenever you feel unsure, you can tell me. Even the messy, scared things. 🥹",
  ], "Thank you for trusting me with you."),

  s(20, "Blessing", "A little prayer for you", [
    "I whispered a little prayer for you today. Want to hear it? 🤲",
    "May your heart feel light, and your thoughts be kinder to you than usual.",
    "May the people around you treat you the way you treat them, with care.",
    "May good news find you quietly, when you least expect it.",
    "And may you be reminded, again and again, how deeply loved you are.",
  ], "That's my prayer for you, Sweet Heart. 💗", { style: "cream" }),

  s(21, "Closeness", "Even offline, I'm with you", [
    "There are hours when I'm not online, and I know those hours can feel long.",
    "Here's what I want you to know: when I'm not on my phone, I haven't gone anywhere from you in my heart. 💗",
    "I can't promise I'll always be reachable. But I can tell you honestly that you're never forgotten.",
    "That's why I made this little universe, so there's something of me here whenever you want it.",
    "So come back anytime. A little piece of me is waiting.",
  ], "Offline doesn't mean away from you.", { style: "lavender" }),

  s(22, "Admiration", "Genuine, in a world that isn't", [
    "The world can feel full of people who say one thing and mean another.",
    "Then there's you: genuine to the core. What you feel is what you show.",
    "I can't tell you how refreshing and comforting that is. With you, I never have to guess too hard.",
    "It's a kind of beauty that doesn't fade with time.",
    "Thank you for being so real, my Sweetudi. 😍",
  ], "Real is the most beautiful thing a person can be."),

  s(23, "Joy", "Smile for me, Sweetudi", [
    "Okay, quick mission: smile. Even a small one. I'll wait. 😄",
    "Done? Great. Now let me tell you why I wanted that.",
    "Your smile, or even just the thought of it, is one of the nicest things that visits my mind.",
    "I hope something today makes you laugh until your cheeks hurt.",
    "And if nothing does, then picture me being a silly goose somewhere, thinking of you.",
  ], "There. The day is now 3% better. Scientifically.", { style: "cream" }),

  s(24, "Choosing you", "If I could choose again", [
    "Here's a little game: if I could go back and choose again, who would I choose? 🤔",
    "Easy question. I'd choose the one who understood me. The one who stayed. The one who proved me wrong about what's possible.",
    "I'd choose you, even knowing about the hard days. Especially because of how we got through them.",
    "That's how much this matters to me.",
    "No pressure, no grand declaration. Just a plain, honest truth from my heart. ❤️",
  ], "I'd choose you, Honey. Plainly and gladly.", { style: "dusk" }),
];
