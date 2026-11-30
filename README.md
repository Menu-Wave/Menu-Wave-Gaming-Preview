# Menu-Wave Gaming Preview

A synthetic table arcade with six playable games and seven table leaderboards.

| Game | What to play |
| --- | --- |
| Word Kitchen | Swipe through letters to solve 100 recipes across six difficulty bands. Bonus words can replenish hints. |
| Block Fill | Drag pieces onto an 8×8 board and clear complete rows and columns. |
| Colour Sort | Sort 100 bottle puzzles. Tap to pour, undo, or add one bottle. |
| 2048 | Swipe numbered tiles to merge them. Play continues after reaching 2048. |
| Fruit Match | Swap illustrated fruits in 50 move-limited levels. |
| Four in a Row | Drop discs against one of three computer opponents or play locally with a friend. |

Scores and unfinished games are stored in the browser tab. **New visit** resets personal progress and scoring eligibility while the demo table keeps its points for that tab. Competitive awards are limited to 100 per round, ten rounds per game in a visit, and at least 20 seconds between awards for the same game. Two-player Four in a Row matches are ineligible. Each game's native score is separate from the provisional table score.

The thumbnail art is original AI-generated artwork. The brand mark is derived from Menu-Wave’s supplied logo. Fruit Match uses an original illustrated SVG sprite.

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

## Verification

See [test results and mobile screenshots](docs/mobile-verification.md) and the [Word Kitchen puzzle report](docs/word-kitchen-validation.md).
