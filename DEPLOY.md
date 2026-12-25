# Putting the games online (Cloudflare Workers)

Each game repo gets its own free Cloudflare Worker that serves its files as a static site. Every repo already has a `wrangler.jsonc` file that tells Cloudflare what to publish, and a `.assetsignore` file listing what to keep private (`.git`, the config files, dev notes, tests and tools). Only Atomic Odyssey needs a build step.

Addresses look like `https://<worker-name>.xtattik.workers.dev` (the same account subdomain as `stage-4-science-help.xtattik.workers.dev`).

## The same steps for every game

1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Continue with GitHub** (Import a repository).
2. Pick the repo from the table below.
3. **Project name**: type the Worker name from the table **exactly**. It must match the `name` in that repo's `wrangler.jsonc`, or the build fails.
4. **Build command**: from the table (blank for all but Atomic Odyssey).
5. **Deploy command**: `npx wrangler deploy` (the default).
6. Leave **Root directory** (under Advanced settings) as it is, `/`. Production branch is `main`.
7. **Deploy**. After a minute or two the address works.
8. Open the address and check the game loads.
9. In this hub repo, open `games.js`, check the game's `url` matches, and change `live: false` to `live: true`. Commit and push. The hub redeploys itself.

If Cloudflare insists on a different name, change `"name"` in that repo's `wrangler.jsonc` to match, and the `url` in `games.js` too.

| Game | Repo | Worker name | Build command | Link the hub uses |
| --- | --- | --- | --- | --- |
| The hub itself | games-hub | `sim-lab` | *(blank)* | `/` |
| Battleship, Generator Lab, Disease Spread, Plant Life | classroom-sims | `classroom-sims` | *(blank)* | `/battleship/`, `/generator-lab/`, `/disease-spread/`, `/plant-life/` |
| Zombies vs Equations | zombies_v_equations | `zombies-v-equations` | *(blank)* | `/` |
| Algebra Monster Battle | Algebra_Monster_battle | `algebra-monster-battle` | *(blank)* | `/digital-game/` |
| Gravity Wars | gravity-wars | `gravity-wars` | *(blank)* | `/gravity-wars.html` |
| Bridge Builder | Bridge-Builder-Web | `bridge-builder-web` | *(blank)* | `/Bridge%20Builder.html` and `/Material%20Tester.html` |
| Pulley Simulator | Pulley_Simulation | `pulley-simulation` | *(blank)* | `/` |
| Bond Builder | chem_bonding_practice | `chem-bonding-practice` | *(blank)* | `/` |
| Circuit Scramble | circuit-scramble | `circuit-scramble` | *(blank)* | `/` |
| Mole in the Lab | mole-in-the-lab | `mole-in-the-lab` | *(blank)* | `/` |
| Atomic Odyssey | atomic-odyssey | `atomic-odyssey` | `npm run build` | `/` |

Notes:

- Workers drops `.html` from addresses (`/gravity-wars.html` redirects to `/gravity-wars`). Both work, so the links above are fine.
- Gravity Wars and Bridge Builder have a tiny `index.html` that forwards the bare address to the game.
- Every push to `main` redeploys that game automatically.
- Atomic Odyssey publishes only its built `dist/` folder.
- If you connect a repo that has no `wrangler.jsonc`, Cloudflare opens a pull request to add one. All of these repos already have one, so that should not happen.

## Later: one address for everything

Once all games are live you can add a custom domain (for example `games.yourdomain`) to the hub Worker under **Settings → Domains & Routes**. Games can stay on their own `.workers.dev` addresses, or each can get a subdomain like `gravity-wars.yourdomain`.
