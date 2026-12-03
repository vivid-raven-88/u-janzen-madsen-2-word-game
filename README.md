SPDX-License-Identifier: MIT

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/vivid-raven-88/u-janzen-madsen-2-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/vivid-raven-88/u-janzen-madsen-2-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# WORDMELT

The word game where letters melt away.

A word appears in big tiles — then its letters drip away one by one while you
type. A melted letter is gone from the screen, so you have to remember it.
Type the whole word before the last letter melts, or lose a life.

## How to play

1. A word appears in big tiles. Start typing right away.
2. Correct word: points for its length, a speed bonus, and a streak bonus.
3. Wrong guess — or a word that melts away completely — costs one life.
4. 10 rounds, 3 lives. Words get longer and melt faster every round.
5. Save all 10 words to win. Lose all 3 lives and the words melt away.

**Controls:** type letters A–Z · Backspace erases · Enter submits · or click
the on-screen keys with your mouse.

## Run it

No install, no network. Serve `game/` with any static server and open
`index.html` in desktop Chrome:

```sh
node serve.ts
# then open http://localhost:8080
```

## Entry

Built for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
($100, 10 places). `main.ts` copies `game/` and `screenshots/` to `/output`
and writes `/output/dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).
