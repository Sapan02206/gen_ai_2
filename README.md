# Even When I'm Away

A private, mobile-first comfort site. React + TypeScript + Tailwind + Framer Motion + Lucide. No backend, no login.

## Run it
    npm install
    npm run dev        # develop
    npm run build      # production build in dist/ (host anywhere static)
    npm test           # cooldown, timezone, rotation and content tests

## Make it yours (one file)
Edit `src/config/personalization.ts`: her name, his name, nickname, welcome message,
special dates, real memories, and custom letters. Leave anything empty and the site uses
neutral wording. Nothing personal is invented. In messages, {name} {nickname} {him} {signoff} are replaced automatically.

## Where things live
- `src/data/stories/*`      the 54 stories: day.ts, parts.ts (morning/evening/night), midnight.ts (12 special ones)
- `src/data/letters.ts`     the 10 Open When letters
- `src/data/surprises.ts`   compliments, quizzes, challenges, flowers, etc.
- `src/logic/schedule.ts`   cooldown rules (45 / 30 / 20 min)  ·  `rotation.ts` no-repeat rotation  ·  `time.ts` Asia/Kolkata
- `src/components/*`        StoryReader, MidnightMode, LoveLetter, BreathingExercise, GroundingExercise, SurpriseGenerator, Navigation, TimeGreeting, CooldownIndicator

## Previewing night / midnight
Open the site with `?at=23:40` or `?at=00:30` (India time). Preview uses separate storage and never touches real history.

## Timing rules
Before 10 pm: 45 min. 10 pm to midnight: 30 min. Midnight to 6 am: 20 min. The cooldown is measured from when
the current note first appeared (never from page loads), and if the clock enters a phase with a shorter cooldown
the shorter one applies. Refreshes and revisits show the same note until it expires.

## Privacy
Journal, wishes, garden, opened letters and rotation history are stored in this browser's localStorage only.
Keepsakes has an "Erase everything" button.

## Our Story (the main experience)
`src/config/story.ts` holds the six chapters and the finale. Add your own real moments in each chapter's `yourLines`,
set `togetherSince` ("YYYY-MM-DD") to show a days counter, and put a voice note in `public/` (then set `voiceNote`).

## Deploy to GitHub Pages
Push this project to the repo root. In the repo: Settings > Pages > Source: **GitHub Actions**. The workflow in
`.github/workflows/deploy.yml` builds and publishes it. (Pages cannot serve the unbuilt source: that shows "Opening something for you...".)

## How the stories rotate
Every 45 minutes (30 min from 10 pm, 20 min after midnight) a new story from Sapan's heart arrives, each a different
feeling. Refreshing never changes it. Nothing repeats until all stories for that part of the day have been shown.
At exactly 12:00 am the midnight story is ready, whatever was showing before. Midnight stories (12:00-6:00 am) are a
separate, longer set and never appear at any other time. Earlier stories stay on her shelf on the home page.
To add your own: copy an entry in `src/data/stories/day.ts` (or midnight.ts) and change the words.
