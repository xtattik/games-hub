/*
  Games hub data. Edit this file to add, change or reorder games.

  Each game:
    title     - name on the card
    subject   - must match one of SUBJECTS below (decides which section it sits in)
    stages    - e.g. ["Stage 4"] or ["Stage 4", "Stage 5"]
    targets   - a few words on the skill/content the game practises
    blurb     - one or two sentences for teachers
    kind      - "Game", "Simulation" or "Print-and-play"
    links     - buttons on the card: { label, url }
    live      - true once the game is deployed and the url works;
                false shows the card with a "Coming soon" note instead of a working button
    credit    - optional small print under the card
*/

window.SUBJECTS = [
  { id: "Mathematics", colour: "#c2410c", blurb: "Algebra and graphing practice." },
  { id: "Physics", colour: "#1d4ed8", blurb: "Forces, motion, gravity and machines." },
  { id: "Biology", colour: "#be185d", blurb: "Living things, disease and the body." },
  { id: "Chemistry", colour: "#047857", blurb: "Atoms, atomic models and bonding." },
  { id: "Technologies", colour: "#7c3aed", blurb: "Logic and computational thinking." }
];

window.GAMES = [
  {
    title: "Zombies vs Equations",
    subject: "Mathematics",
    stages: ["Stage 4", "Stage 5"],
    targets: "Graphing linear equations",
    blurb: "Fire straight-line 'lasers' like y = 2x + 3 across a grid to hit hidden zombies. Easy to Boss modes, and gradient-intercept or point-gradient form.",
    kind: "Game",
    links: [{ label: "Play", url: "https://zombies-v-equations.xtattik.workers.dev/" }],
    live: false
  },
  {
    title: "Algebra Monster Battle",
    subject: "Mathematics",
    stages: ["Stage 4"],
    targets: "Like terms and substitution",
    blurb: "Monster pets duel 1v1. Every attack means building an expression, collecting like terms and substituting a dice roll for x.",
    kind: "Game",
    links: [
      { label: "Play online", url: "https://algebra-monster-battle.xtattik.workers.dev/digital-game/" },
      { label: "Print-and-play", url: "https://github.com/xtattik/Algebra_Monster_battle#components" }
    ],
    live: false
  },
  {
    title: "Battleship on a Cartesian Plane",
    subject: "Mathematics",
    stages: ["Stage 4"],
    targets: "Plotting coordinates",
    blurb: "Battleship on a four-quadrant grid. Call shots as (x, y) coordinates, including negatives. Play against the computer or a classmate.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/battleship/" }],
    live: false
  },
  {
    title: "Gravity Wars",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Gravity and curved paths",
    blurb: "Two-player artillery among planets. Pick an angle and launch speed, then watch inverse-square gravity bend, slingshot and orbit the shot.",
    kind: "Game",
    links: [{ label: "Play", url: "https://gravity-wars.xtattik.workers.dev/gravity-wars.html" }],
    live: false
  },
  {
    title: "Bridge Builder",
    subject: "Physics",
    stages: ["Stage 4", "Stage 5"],
    targets: "Forces in structures",
    blurb: "Build a bridge from beams and roads, then send a train over it and see which members break under tension and compression.",
    kind: "Game",
    links: [
      { label: "Play", url: "https://bridge-builder-web.xtattik.workers.dev/Bridge%20Builder.html" },
      { label: "Material Tester", url: "https://bridge-builder-web.xtattik.workers.dev/Material%20Tester.html" }
    ],
    live: false
  },
  {
    title: "Pulley Simulator",
    subject: "Physics",
    stages: ["Stage 4"],
    targets: "Pulleys and mechanical advantage",
    blurb: "Change the number of rope segments and load to see the input force drop while the rope pulled grows.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://pulley-simulation.xtattik.workers.dev/" }],
    live: false
  },
  {
    title: "Generator Lab",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Electromagnetic induction",
    blurb: "A 3D generator to tweak and test, with a live formula and waveform. Reach the target output to clear each challenge level.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/generator-lab/" }],
    live: false
  },
  {
    title: "Atomic Odyssey",
    subject: "Chemistry",
    stages: ["Stage 4", "Stage 5"],
    targets: "History of atomic models",
    blurb: "Journey from Democritus' apple to Dalton, Thomson, Rutherford and Bohr through hands-on mini labs, then build atoms.",
    kind: "Game",
    links: [{ label: "Play", url: "https://atomic-odyssey.xtattik.workers.dev/" }],
    live: false
  },
  {
    title: "Bond Builder",
    subject: "Chemistry",
    stages: ["Stage 5"],
    targets: "Ionic and covalent bonding",
    blurb: "Pull elements onto the bench and bond them in the right ratio for ionic compounds, or share electron pairs to build covalent molecules.",
    kind: "Game",
    links: [{ label: "Play", url: "https://chem-bonding-practice.xtattik.workers.dev/" }],
    live: false
  },
  {
    title: "Disease Spread Simulator",
    subject: "Biology",
    stages: ["Stage 5"],
    targets: "How infectious disease spreads",
    blurb: "Pick a disease like measles or COVID-19, change infection risk and hospital beds, then test masks, distancing and vaccination on the outbreak.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/disease-spread/" }],
    live: false
  },
  {
    title: "Plant Life Simulator",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Plant needs and life cycles",
    blurb: "Choose a species and soil, then manage sunlight and water as the plant moves through its life cycle in real time.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/plant-life/" }],
    live: false
  },
  {
    title: "Circuit Scramble",
    subject: "Technologies",
    stages: ["Stage 4", "Stage 5"],
    targets: "Logic gates (AND, OR, NOT)",
    blurb: "Flip inputs and switches until power reaches END. 135 puzzles that build up logic gate reasoning.",
    kind: "Game",
    links: [{ label: "Play", url: "https://circuit-scramble.xtattik.workers.dev/" }],
    live: false,
    credit: "Unofficial classroom rebuild of Circuit Scramble by Suborbital Games Inc."
  }
];
