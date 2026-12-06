# Echo Chain

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/regret-1029/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/regret-1029/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Echo Chain** — every word echoes the last. A word-chain game with a twist:
ten themed rounds, 45 seconds each, and every word you play must start with
the last letter of the previous word.

## Rules

1. Each round gives you a theme (Animals, Food, Places, Jobs, At Home,
   Sports, Nature, Clothes, Vehicles, Music) and 45 seconds.
2. Type any word from that theme to start the chain — the bank holds 1,101
   words across the ten themes.
3. Every next word must **start with the last letter** of the previous word:
   `lion → newt → trout`.
4. Words score by their letters (rare letters J, Q, X, Z are worth most).
   A word that starts **and** ends with the same letter earns a +25 echo
   bonus, and each word in a chain is worth a little more than the last.
5. One wrong word — or the clock — ends the round. Play all ten rounds and
   beat your best score (saved in your browser).

## The wordplay at its heart

The chain rule turns vocabulary into tactics: a word ending in E, S, N or R
is easy to follow, but a word ending in J, Q, X or Z is a dead end for
everyone — so the highest-value letters are also the most dangerous ones.
Every theme bank is checked so no word ever ends on a letter nothing starts
with: the chain only ends when you run out of words, nerve, or time.

## Play it

Open `index.html` in any browser — the game is a single self-contained file
with no network and no setup. Or serve the folder:

```sh
python3 -m http.server 8137
# open http://127.0.0.1:8137/index.html
```

## Run it (demo)

`main.ts` runs the same engine the browser game uses over all ten themes
and prints a deterministic scripted demo:

```sh
node main.ts
```

Two runs print byte-identical output — no network, no clock, no unseeded
randomness.

## Screenshots

Real captures of the game running in a desktop browser:

![Menu](screenshots/menu.png)
![Playing — lion → newt → trout, 48 points](screenshots/playing.png)
![Round summary](screenshots/round-end.png)

## Files

- `index.html` — the whole playable game (single file, no network)
- `main.ts` — scripted demo runner (Node 22+)
- `engine.mjs` — the chain engine shared by the game and the demo
- `words.json` — the 1,101-word theme banks

---

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
