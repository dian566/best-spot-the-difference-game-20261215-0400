[![MIRAGE](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=badge&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dian566/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=badge&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dian566/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=badge&utm_campaign=best-spot-the-difference-game-20261215-0400)

# MIRAGE — the two pictures swap sides every 12 seconds

A complete spot-the-difference game that plays offline in a desktop browser
from static files. One rule bends the genre: **the two near-identical
pictures swap sides every 12 seconds** — the altered picture keeps changing
sides under a big countdown banner, so memorizing "the difference is on the
right" stops working. Hunt **12 + 11 + 12 differences** across three
hand-drawn scenes (Harbor Dawn, Night Market, Alpine Cabin) before each
scene's clock runs out.

## How to play

- **Click a difference** in either picture; green ✓ markers land on both.
  The HUD's biggest number is how many differences remain.
- **The swap:** every 12 seconds the pictures trade sides (banner + countdown
  bar, urgent red under 3s). The altered side is labelled and gold-framed.
- **Wrong click:** -5 seconds and your combo breaks. Chain finds within
  6 seconds to grow a ×N score combo; time left converts to bonus.
- **Hints:** 3 per scene (H), -150 score, a pulsing ring shows where to look.
- **Keyboard:** arrows move a cursor mirrored on both pictures, Enter/Space
  clicks, H hint, R restart. Sounds are synthesised with WebAudio — no audio
  files, no network requests.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

## Files

- `main.ts` — the entry program (Node 22): copies `game/` and `screenshots/`
  to `/output` and writes `/output/dossier.json` (with a determinism
  self-check).
- `game/` — the playable game: `index.html` plus ES modules under `src/`
  (`config`, `scenes` element lists + differences, `world` rules/swap/combo,
  `render`, `audio`, `shots`, `main`).
- `screenshots/` — four real renders of the game's own code (see `shots.json`
  for the `?shot=` scene behind each one).
- `vendor/makefun-game.ts` — the kit's library, copied unchanged.

Built for the [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
bounty on make.fun. MIT licensed.
