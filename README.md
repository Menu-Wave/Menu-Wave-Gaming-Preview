# Menu-Wave Gaming Preview

A synthetic table arcade. The hub shows the six-game collection and seven demo leaderboards. Word Kitchen is playable, with 100 levels across six difficulty bands. The other five games are shown as coming soon.

Swipe through letters or tap them in order and check the word. The puzzle slots show the required word lengths. Bonus words can replenish hints. Each hint reveals one letter and reduces the provisional table award for that recipe.

Scores and unfinished recipes are stored in the browser tab for the simulated visit. **New visit** resets personal progress and scoring eligibility while the demo table keeps its points for that tab. Competitive awards are limited to 100 points per recipe, ten awards per game in a visit, and at least 20 seconds between awards. Native kitchen score is tracked separately.

The thumbnail art is original AI-generated artwork. The brand mark is derived from Menu-Wave’s supplied logo.

## Local build

Run `npm ci`, `npm test`, and `npm run build:gaming-preview`. The static build is written to `dist`. Run `npm run preview` to test it locally.

## Vercel dashboard import

Create a new Vercel project from this repository and use these settings.

| Setting | Value |
| --- | --- |
| Git branch | `main` |
| Root Directory | Repository root (`.`) |
| Framework Preset | Other |
| Node.js Version | 24.x |
| Install Command | `npm ci` |
| Build Command | `npm run build:gaming-preview` |
| Output Directory | `dist` |
| Environment Variables | None |

The root `vercel.json` sets the build, install, and output options and blocks outbound browser connections. In the new project's **Settings → Deployment Protection**, enable **Vercel Authentication** and verify that the URL prompts for sign-in in a private window before sharing it.

## Mobile verification

Chromium touch tests at 320, 360, 390, and 430 CSS pixels covered continuous swipe traces, puzzle animations, hints, shuffling, tap entry, pause and resume, restart, visit reset, persistence through reload, and the seven-letter finale. The tests checked horizontal fit, scroll position during gestures, and network requests under the Vercel content security policy.

[Hub screenshot](docs/screenshots/hub-390.jpg) · [320px](docs/screenshots/word-swipe-320.jpg) · [360px](docs/screenshots/word-swipe-360.jpg) · [390px](docs/screenshots/word-swipe-390.jpg) · [430px](docs/screenshots/word-swipe-430.jpg)
