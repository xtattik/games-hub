# Putting the games online (Cloudflare Pages)

Each game repo gets its own free Cloudflare Pages project. They are all static files, so there is nothing to build except Atomic Odyssey.

## The same steps for every game

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** tab → **Connect to Git** (Import an existing Git repository).
2. Pick the repo from the table below.
3. **Project name**: use the one in the table. It becomes `https://<project-name>.pages.dev`.
4. **Production branch**: `main`.
5. **Framework preset**: None. Fill **Build command** and **Build output directory** from the table.
6. **Save and Deploy**. After about a minute the address works.
7. Open the address and check the game loads.
8. In this hub repo, open `games.js`, check the game's `url` matches, and change `live: false` to `live: true`. Commit and push. The hub redeploys itself.

If Cloudflare says the project name is taken, it will suggest another (for example with a few extra letters). Use that and update the `url` in `games.js` to match.

| Game | Repo | Project name | Build command | Output directory | Link the hub uses |
| --- | --- | --- | --- | --- | --- |
| Zombies vs Equations | zombies_v_equations | `zombies-v-equations` | *(blank)* | `/` | `/` |
| Algebra Monster Battle | Algebra_Monster_battle | `algebra-monster-battle` | *(blank)* | `/` | `/digital-game/` |
| Gravity Wars | gravity-wars | `gravity-wars` | *(blank)* | `/` | `/gravity-wars.html` |
| Bridge Builder | Bridge-Builder-Web | `bridge-builder-web` | *(blank)* | `/` | `/Bridge%20Builder.html` and `/Material%20Tester.html` |
| Pulley Simulator | Pulley_Simulation | `pulley-simulation` | *(blank)* | `/` | `/` |
| Atomic Odyssey | atomic-odyssey | `atomic-odyssey` | `npm run build` | `dist` | `/` |
| Bond Builder | chem_bonding_practice | `chem-bonding-practice` | *(blank)* | `/` | `/` |
| Circuit Scramble | circuit-scramble | `circuit-scramble` | *(blank)* | `/` | `/` |
| Battleship, Generator Lab, Disease Spread, Plant Life | new `classroom-sims` repo (not made yet) | `classroom-sims` | *(blank)* | `/` | `/battleship/`, `/generator-lab/`, `/disease-spread/`, `/plant-life/` |

Notes:

- Cloudflare Pages drops `.html` from addresses (`/gravity-wars.html` redirects to `/gravity-wars`). Both work, so the links above are fine.
- Gravity Wars and Bridge Builder have no `index.html`, so their bare address shows a 404. The hub links straight to the game file, so students never see it. (Optional later: add a tiny `index.html` that redirects.)
- Every push to `main` redeploys that game automatically.

## The hub itself

1. Create an empty GitHub repo (suggested name `games-hub`) and push this folder to it.
2. Same steps as above: project name `classroom-games` (or whatever you like), build command blank, output directory `/`.
3. The hub is then at `https://classroom-games.pages.dev`.

## Later: one address for everything

Once all games are live you can add a custom domain (for example `games.yourdomain`) to the hub project under **Custom domains**. Games can stay on their own `.pages.dev` addresses, or each can get a subdomain like `gravity-wars.yourdomain`.
