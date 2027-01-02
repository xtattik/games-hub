# Learning Simulations and Entertainment (hub)

Shown to visitors as **Learning Simulations and Entertainment** (renamed from "Classroom Games" on 16 Dec 2026 so school web filters are less likely to block it as game content; avoid the word "games" in visible titles). Its Worker is `sim-lab` (renamed from `games-hub` on 16 Dec 2026), so the address is sim-lab.xtattik.workers.dev. The repo is still called `games-hub`.

A one-page site of cards that link to each of my classroom games and simulations, grouped by subject, with a few words on the skill or content each one targets.

Each game stays in its own repository with its own Cloudflare deploy. This site only links to them, so updating one game never touches the others.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page. No build step, no framework. |
| `games.js` | **The list of games.** Edit this to add a game, change a description or move it to another subject. |
| `style.css` | Look and feel. |
| `DEPLOY.md` | Step-by-step Cloudflare set-up for the hub and every game. |

## Adding or updating a game

1. Open `games.js`.
2. Copy an existing entry and change the fields (the comment at the top explains each one).
3. When the game's own Cloudflare address works, put it in `url` and set `live: true`. Until then the card shows "Coming soon".
4. New subject? Add it to `SUBJECTS` at the top with a colour.

Open `index.html` in a browser to check it. It works straight from the file.

The search bar looks through each card's title, topic line (`targets`), blurb, kind, subject and stages, so a new card is searchable as soon as it is in `games.js`. For words that aren't on the card (such as "genetics" for Inheritance Lab), add them to `SEARCH_WORDS` at the bottom of `games.js`.
