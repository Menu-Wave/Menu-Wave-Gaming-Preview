# Mobile verification

The production build was served locally with the Vercel response headers. Chromium ran with mobile touch and a portrait viewport at 320, 360, 390, and 430 CSS pixels. Touch swipes were sent through the browser's touch-input protocol. Near-completion fixtures shortened the end-of-round tests so the final move still ran through the normal UI.

| Game | Browser checks | Play | Result |
| --- | --- | --- | --- |
| Word Kitchen | Continuous swipe, bonus word, hints, shuffle, pause, resume, reload, restart, final recipe | [Play](screenshots/word-kitchen-390.jpg) | [Complete](screenshots/word-kitchen-complete-390.jpg) |
| Block Fill | Drag and drop, native score, pause, restart, no-room detection | [Play](screenshots/block-fill-390.jpg) | [Game over](screenshots/block-fill-over-390.jpg) |
| 2048 | Swipe and merge, native score, pause, game over, restart | [Play](screenshots/2048-390.jpg) | [Game over](screenshots/2048-over-390.jpg) |
| Colour Sort | Tap-to-pour, undo, extra bottle, pause, completion, progression, restart, level selection | [Play](screenshots/colour-sort-390.jpg) | [Complete](screenshots/colour-sort-complete-390.jpg) |
| Four in a Row | Hard opponent, pause and resume, local match, win highlight, restart, no multiplayer awards | [Play](screenshots/four-in-a-row-390.jpg) | [Win](screenshots/four-in-a-row-win-390.jpg) |
| Fruit Match | Swipe, tap-to-swap, invalid return, pause, completion, progression, loss, restart | [Play](screenshots/fruit-match-390.jpg) | [Complete](screenshots/fruit-match-complete-390.jpg) · [Out of moves](screenshots/fruit-match-over-390.jpg) |

[Gaming hub](screenshots/hub-390.jpg)

Checked that there was no horizontal overflow, scroll movement during swipes or drags, text input dependency, browser console error, or external request. Visit reset cleared personal state and preserved earned table points. Interactive controls in these flows were reachable at every tested width.

`npm test` covers the standard 2048 merge rules, simultaneous Block Fill clears, disc lines and draws, the letter multiplicity of all 100 recipes, cooldowns and score caps, legal solution replays for all 100 Colour Sort boards, and greedy simulated wins for all 50 Fruit Match levels. It also checks invalid Fruit Match swaps, both power-up types, and a move-limit loss.

## Limits

- Word Kitchen bonus coverage uses a bounded local vocabulary. See the [puzzle report](word-kitchen-validation.md) for band deviations.
- Fruit Match simulations demonstrate a winning path for each seeded level. They do not establish difficulty for all players or all choices.
- Mobile testing used Chromium emulation. Frame rates, battery use, and touch behaviour on physical low-end Android devices have not been measured.
- Table points stay in the current tab's session. Competitive formulas are provisional and synthetic.
