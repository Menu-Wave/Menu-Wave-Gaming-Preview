# Menu-Wave Gaming Preview

A standalone synthetic arcade with Word Kitchen, Snake, Memory Match, and Quick Tap. All gameplay and demo scores run in the browser.

## Local build

Run `npm ci`, then `npm run build:gaming-preview`. The static build is written to `dist`. Run `npm run preview` to test it locally.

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
