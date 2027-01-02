/*
  Hub data (Learning Simulations and Entertainment). Edit this file to add, change or reorder entries.

  Each game:
    title     - name on the card
    subject   - must match one of SUBJECTS below (decides which section it sits in).
                A list such as ["Mathematics", "Science Skills"] shows the card in each section
    stages    - e.g. ["Stage 4"] or ["Stage 4", "Stage 5"]
    targets   - a few words on the skill/content the game practises
    blurb     - one or two sentences for teachers
    kind      - "Game", "Simulation", "Virtual lab", "Skills practice" or "Print-and-play"
    links     - buttons on the card: { label, url }
    live      - true once the game is deployed and the url works;
                false shows the card with a "Coming soon" note instead of a working button
    credit    - optional small print under the card
*/

window.SUBJECTS = [
  { id: "Science Skills", colour: "#475569", blurb: "Revision, getting ideas, using equipment, measuring and reading scales." },
  { id: "Mathematics", colour: "#c2410c", blurb: "Number, algebra and graphing practice." },
  { id: "Physics", colour: "#1d4ed8", blurb: "Forces, motion, gravity and machines." },
  { id: "Biology", colour: "#be185d", blurb: "Living things, disease and the body." },
  { id: "Chemistry", colour: "#047857", blurb: "Density, separating mixtures, atoms, atomic models, bonding, reaction rates and Year 11-12 virtual labs." },
  { id: "Earth and Space", colour: "#0e7490", blurb: "Plates, earthquakes, climate, the Sun, Earth and Moon, stars, and Earth's systems." },
  { id: "Technologies", colour: "#7c3aed", blurb: "Design ideas, logic and computational thinking." }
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
    live: true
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
    live: true
  },
  {
    title: "Lock-Breaker",
    subject: "Mathematics",
    stages: ["Stage 4"],
    targets: "Factors, multiples and primes",
    blurb: "Crack a vault of numbered locks. Bank a big number and your rival gets its factors, or build a chain until someone is stuck. Play a friend, three computer levels or solo vaults. Starts with a short walkthrough.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/lock-breaker/" }],
    live: true
  },
  {
    title: "F(x) Apothecary",
    subject: "Mathematics",
    stages: ["Stage 4"],
    targets: "Order of operations, inverse operations and function rules",
    blurb: "Run a potion shop with number machines. Put them in the right order to fill each order, work backwards to find what went in, and test a mystery machine to find its rule. Starts with a short walkthrough.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/fx-apothecary/" }],
    live: true
  },
  {
    title: "Balance Breaker",
    subject: "Mathematics",
    stages: ["Stage 4", "Stage 5"],
    targets: "Solving linear equations",
    blurb: "A number is locked in a box on a set of scales. Free it by doing the same thing to both sides. Then find the line where someone else broke the balance, or tangle up an equation for a friend.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/balance-breaker/" }],
    live: true
  },
  {
    title: "Trust Your Gut?",
    subject: "Mathematics",
    stages: ["Stage 4", "Stage 5"],
    targets: "Probability with coins, dice and cards",
    blurb: "A gameshow of surprising chances. Lock in a gut answer, then play it 1,000 times to see who was right and why. Play alone or in up to four teams. Includes 14 famous puzzles and a lab to build your own.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/trust-your-gut/" }],
    live: true
  },
  {
    title: "Bog Monster Hunt",
    subject: ["Mathematics", "Science Skills"],
    stages: ["Stage 4", "Stage 5"],
    targets: "Cardinal directions, strategy exploration and comparing averages",
    blurb: "Track down monsters hiding in a marsh using clues from the cardinal directions (N, E, S, W) and the directions in between. Explore different search strategies, name your own, and graph which works best as the grid grows from 5 × 5 to 30 × 30 and the monsters are locked in place or free to move.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/bog-monster-hunt/" }],
    live: true
  },
  {
    title: "Price Wars",
    subject: "Mathematics",
    stages: ["Stage 4"],
    targets: "Percentage increase and decrease, profit and loss",
    blurb: "Run a shop and play percentage cards on your price tag or your rival's. The cheaper shop gets the customers, but only a price above cost makes a profit. Play a friend or the computer. Includes four sets of solo puzzles.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/price-wars/" }],
    live: true
  },
  {
    title: "Search and Rescue",
    subject: "Mathematics",
    stages: ["Stage 5"],
    targets: "Bearings, trigonometry and map reading",
    blurb: "Fly a helicopter on a bearing and distance to find a lost bushwalker, then follow treasure maps with a protractor, ruler, scale and contour lines. Eight rescue levels, 12 treasure maps and endless surprise maps. Starts with a short walkthrough.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/search-rescue/" }],
    live: true
  },
  {
    title: "Battleship on a Cartesian Plane",
    subject: "Mathematics",
    stages: ["Stage 4"],
    targets: "Plotting coordinates",
    blurb: "Battleship on a four-quadrant grid. Call shots as (x, y) coordinates, including negatives. Play against the computer or a classmate.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/battleship/" }],
    live: true
  },
  {
    title: "Gravity Wars",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Gravity and curved paths",
    blurb: "Two-player artillery among planets. Pick an angle and launch speed, then watch inverse-square gravity bend, slingshot and orbit the shot.",
    kind: "Game",
    links: [{ label: "Play", url: "https://gravity-wars.xtattik.workers.dev/gravity-wars.html" }],
    live: true
  },
  {
    title: "Physics Cannons",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Projectile motion and parabolas",
    blurb: "Fire a cannon at a hay bale over walls, under roofs, through a flaming hoop and past timed shields. Aim with an angle and speed, x and y velocities, or the equation of a parabola. Includes guided shots and a formula sheet.",
    kind: "Game",
    links: [{ label: "Play", url: "https://physics-canons.xtattik.workers.dev/" }],
    live: true
  },
  {
    title: "Vector Rally",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Velocity and acceleration as vectors",
    blurb: "Race on a grid by adding vectors. Your car keeps its velocity, so brake well before the corner. Later tracks add rocks, sand, ice and wind. Play up to four on one screen, race the computer or beat the clock. Starts with a short walkthrough.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/vector-rally/" }],
    live: true
  },
  {
    title: "Heat Transfer Lab",
    subject: "Physics",
    stages: ["Stage 4"],
    targets: "Conduction, convection and radiation, conductors and insulators",
    blurb: "Block the path of heat to find out how it travels. Race heat along metal rods, make currents in a tank of water, leave a shiny can and a black can in the sun, then design a flask that keeps soup hot and icy poles frozen. Ready for more? Keep a tent and a whole house cool on a 39 °C day.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/heat-lab/" },
      { label: "Notes", url: "https://stage-4-science-help.xtattik.workers.dev/physics/energy/#heat-how-thermal-energy-moves" }
    ],
    live: true
  },
  {
    title: "Push and Pull Lab",
    subject: "Physics",
    stages: ["Stage 4"],
    targets: "Balanced and unbalanced forces, friction, net force",
    blurb: "Get a team pushing and pulling a crate across ice, tiles and carpet. Measure what makes friction bigger, predict what happens when everyone lets go, add up the forces, then park the crate without breaking the glasses. Ready for more? Push a whole row of crates, or jump out of a plane.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/push-pull/" },
      { label: "Notes", url: "https://stage-4-science-help.xtattik.workers.dev/physics/forces/#balanced-and-unbalanced-forces" }
    ],
    live: true
  },
  {
    title: "Where Did the Energy Go?",
    subject: "Physics",
    stages: ["Stage 4"],
    targets: "Energy transformations, conservation of energy, open and closed systems",
    blurb: "The ball stopped bouncing, so where did its energy go? Hunt it down with a heat camera and an air detector, build a chain reaction machine that rings a bell, trace a hot shower back to the Sun, and find out why no machine runs forever.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/energy-hunt/" },
      { label: "Notes", url: "https://stage-4-science-help.xtattik.workers.dev/physics/energy/#energy-transformations" }
    ],
    live: true
  },
  {
    title: "Vectors and Torque Lab",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Adding vectors, components, relative velocity, free-body diagrams, torque, centre of mass",
    blurb: "Steer a ship with two tugboats, cross a river in a current and work out every force on a braking car. Then loosen a rusty bolt, and keep a tower crane from tipping over. Finish with hanging mobiles and centre of mass.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/vectors-torque/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/fundamentals-of-mechanics/forces-and-motion/#part-2-drawing-and-adding-forces" }
    ],
    live: true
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
    live: true
  },
  {
    title: "Graph Matcher",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Distance–time and speed–time graphs, speed and acceleration from slopes",
    blurb: "Drive a car with a pedal so that its graph matches the target. Ten levels, feedback on every section, a which-graph-fits challenge, slope calculations and a free drive where you set a graph for a partner to match.",
    kind: "Game",
    links: [
      { label: "Play", url: "https://classroom-sims.xtattik.workers.dev/graph-matcher/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/motion/#distancetime-graphs" }
    ],
    live: true
  },
  {
    title: "Stopping Distance Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Reaction and braking distance, net force, Newton's laws, F = ma",
    blurb: "A kangaroo hops onto the road. Find the fastest safe speed in the wet, on ice or with a phone, match the forces on the car, predict what doubling the speed or towing a trailer does, and solve road safety problems.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/stopping-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/motion/#motion-in-real-life-stopping-distance" }
    ],
    live: true
  },
  {
    title: "Magnetic Forces Lab",
    subject: "Physics",
    stages: ["Stage 4"],
    targets: "Non-contact forces, magnetic fields, electromagnets",
    blurb: "Find the rule for push and pull, map a field you can't see, and build an electromagnet. Then steer a puck through eight magnetic mazes by placing magnets and switching them on and off.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/magnet-lab/" },
      { label: "Magnetic maze", url: "https://classroom-sims.xtattik.workers.dev/magnet-lab/?mode=maze" }
    ],
    live: true
  },
  {
    title: "Static Electricity Lab",
    subject: "Physics",
    stages: ["Stage 4"],
    targets: "Electrostatic force, charging by rubbing, sparks and lightning",
    blurb: "Rub things together and count the electrons that move. Find out which mystery objects are charged, see why a balloon sticks to a wall, build up a spark, and make a fuel truck safe.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/static-lab/" },
      { label: "Mystery objects", url: "https://classroom-sims.xtattik.workers.dev/static-lab/?mode=rule&part=2" }
    ],
    live: true
  },
  {
    title: "Gravity Lab",
    subject: "Physics",
    stages: ["Stage 4"],
    targets: "Gravity, mass and weight, orbits, comparing non-contact forces",
    blurb: "Weigh a bag of rice on ten worlds, find the rule for weight, and jump over a house on Pluto. Throw a ball fast enough to stay in orbit, then compare gravity with magnetic and electrostatic forces.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/gravity-lab/" },
      { label: "Make an orbit", url: "https://classroom-sims.xtattik.workers.dev/gravity-lab/?mode=orbit" }
    ],
    live: true
  },
  {
    title: "Power Bill Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Electrical energy and power, kilowatt-hours, running costs, energy rating labels",
    blurb: "Run a day in a family home and watch the meter. Find what costs the most, cut the bill with only two changes, read energy rating labels to choose a fridge or dryer, and work out running costs.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/power-bill/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/electrical-circuits/#kilowatt-hours-and-your-power-bill" }
    ],
    live: true
  },
  {
    title: "Crash Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Newton's laws, car safety, stopping time and force, F = ma",
    blurb: "Crash a test trolley in slow motion. Switch the seatbelt and crumple zone on and off, compare the force on the dummy, choose the forces at each moment, and design safer seats, helmets and playgrounds.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/crash-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/forces-and-newtons-laws/#newtons-laws-in-real-life-car-safety" }
    ],
    live: true
  },
  {
    title: "Circuit Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Series and parallel circuits, current, voltage, meters, short circuits",
    blurb: "Will a second lamp make the first one dimmer? Fix circuits that won't light, follow the current, connect meters, predict seven tricky circuits, then wire up a torch, a cubby house and a kitchen that trips its breaker.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/circuit-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/electrical-circuits/#series-and-parallel-circuits" }
    ],
    live: true
  },
  {
    title: "Black Box Circuits",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Series, parallel and combination circuits, resistance, using evidence",
    blurb: "A circuit is sealed in a box. Take meter readings, cross off the suspects and prove what's inside in as few readings as you can. Then draw hidden circuits yourself, or make a box to stump a friend. Starts with a short walkthrough.",
    kind: "Game",
    links: [{ label: "Play", url: "https://classroom-sims.xtattik.workers.dev/black-box/" }],
    live: true
  },
  {
    title: "Power Grid Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Energy sources, supply and demand, storage, cost and emissions",
    blurb: "Run a power grid for a day and keep the lights on with coal, gas, solar, wind, hydro and a battery. Survive a heatwave, then plan a grid that is reliable, affordable and low in emissions.",
    kind: "Game",
    links: [
      { label: "Play", url: "https://classroom-sims.xtattik.workers.dev/grid-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/energy-sources/#comparing-energy-sources" }
    ],
    live: true
  },
  {
    title: "Sankey Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Conservation of energy, Sankey diagrams, wasted energy and efficiency",
    blurb: "Drag arrows to build energy flow diagrams to scale for a globe, a fan, a car, a kettle and a solar panel. Spot the mistakes in others, calculate efficiency, cut the waste, and draw your own from experiment results.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/sankey-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/energy/#sankey-diagrams" }
    ],
    live: true
  },
  {
    title: "Simple Machines Lab",
    subject: "Physics",
    stages: ["Stage 4"],
    targets: "Pulleys, levers, ramps, wedges, gears and work (W = Fs)",
    blurb: "Pulleys, levers, ramps and wedges, and gears. Trade force for distance and check that work in equals work out. Extension modes add friction.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://pulley-simulation.xtattik.workers.dev/" }],
    live: true
  },
  {
    title: "Inclined Plane Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Friction on a slope, resolving forces, slip angle",
    blurb: "Tilt a ramp under 12 objects and surfaces. Find the slip angle, compare static and kinetic friction, and measure the acceleration.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/incline-lab/" }],
    live: true
  },
  {
    title: "Wave Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Transverse and longitudinal waves, wavelength, frequency, amplitude, v = fλ",
    blurb: "Shake a rope and a slinky side by side. Measure the waves to find the wave equation, predict what happens when you shake faster or tighten the rope, match a target wave and sort real waves.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/wave-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/waves/" }
    ],
    live: true
  },
  {
    title: "Superposition Bench",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Superposition, interference, standing waves, resonance, beats",
    blurb: "Add two waves and see what they do. Find quiet spots between speakers, make a string resonate and tune by listening for beats.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/superposition-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/waves/wave-behaviours/#superposition-and-interference" }
    ],
    live: true
  },
  {
    title: "Inverse Square Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Inverse square law, intensity, Doppler effect",
    blurb: "Measure how light fades with distance, then find out why a passing siren drops in pitch and distant galaxies look red.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/inverse-square/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/waves/light-and-sound/#part-3-brightness-and-distance" }
    ],
    live: true
  },
  {
    title: "Calorimeter Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Specific heat capacity, Q = mcΔT, thermal equilibrium",
    blurb: "Race two heaters, mix hot with cold and identify a mystery metal from the temperature it leaves the water at.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/heat-capacity/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/physics/beyond/thermal-physics/" }
    ],
    live: true
  },
  {
    title: "Projectile Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Projectile motion, velocity components, range, maximum height, time of flight",
    blurb: "Throw a ball and drop another, then see which lands first. Launch at any angle, split the velocity into two parts, and predict where a ball will land in a virtual prac.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/projectile-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/advanced-mechanics/projectile-motion/" }
    ],
    live: true
  },
  {
    title: "Circular Motion Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Centripetal force and acceleration, period, cars on bends, conical pendulum, banked tracks",
    blurb: "Whirl a stopper, cut the string and see which way it goes. Drive a car round a wet bend, tilt the road, and find a mystery mass from its motion.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/circular-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/advanced-mechanics/circular-motion/" }
    ],
    live: true
  },
  {
    title: "Orbit Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Orbits, Kepler's laws, gravitational potential energy, escape velocity, satellites",
    blurb: "Launch a satellite and make it crash, circle or escape. Weigh the Earth and a mystery planet from their moons, then fire a rocket to change orbits.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/orbit-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/advanced-mechanics/motion-in-gravitational-fields/" }
    ],
    live: true
  },
  {
    title: "Particles in Fields Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Charges in electric and magnetic fields, electron guns, circular paths, velocity selectors, mass spectrometers",
    blurb: "Fire electrons and protons through electric and magnetic fields and see how each one bends. Then weigh a mystery atom by measuring its path in a mass spectrometer.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/particle-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/electromagnetism/charged-particles-in-fields/" }
    ],
    live: true
  },
  {
    title: "DC Motor Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "The motor effect, torque on a coil, split-ring commutators, slip rings, factors that increase torque",
    blurb: "Turn a coil between two magnets, find out why it gets stuck, and fit the ring that keeps it spinning. Then design a motor strong enough to lift a load.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/motor-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/electromagnetism/motor-effect/" }
    ],
    live: true
  },
  {
    title: "Transformer Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Transformers, turns ratio, ideal power, eddy currents, laminated cores, power transmission",
    blurb: "Wind your own coils to turn 230 V into 5 V, light some lamps, and fix a transformer that runs far too hot. Then find out why power lines use such high voltages.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/transformer-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/electromagnetism/applications-of-induction/" }
    ],
    live: true
  },
  {
    title: "Interference Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Double slit, path difference, d sin θ = mλ, diffraction gratings, polarisation, Malus’s law",
    blurb: "Send laser light through two tiny slits and make stripes. Find out how light plus light can give darkness, split white light with a grating, and measure the wavelength of a mystery laser with a ruler.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/interference-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/nature-of-light/wave-model-of-light/" }
    ],
    live: true
  },
  {
    title: "Photoelectric Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Photoelectric effect, photons, work function, stopping voltage, Planck’s constant",
    blurb: "The brightest red light does nothing to sodium, but the dimmest violet light knocks electrons out at once. Find out why, stop the electrons with a voltage, and measure Planck’s constant yourself.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/photoelectric-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/nature-of-light/quantum-model-of-light/" }
    ],
    live: true
  },
  {
    title: "Relativity Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Special relativity, time dilation, length contraction, simultaneity, muons, relativistic momentum",
    blurb: "Watch a clock slow down as it flies past, fly to a star eight light-years away in under two years on your own watch, follow a muon to the ground, and try to break the speed of light.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/relativity-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/nature-of-light/special-relativity/" }
    ],
    live: true
  },
  {
    title: "Energy Ladder Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Energy levels, emission and absorption spectra, Rydberg formula, ionisation, de Broglie wavelength, standing waves",
    blurb: "Move an electron up and down inside a hydrogen atom, catch the colours it gives out, fire photons that must match exactly, and find out why there are rungs at all.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/energy-ladder/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/matter-energy-and-the-cosmos/modelling-the-atom/" }
    ],
    live: true
  },
  {
    title: "Decay Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Strong nuclear force, alpha, beta and gamma decay, nuclear equations, half-life, decay constant, radioisotopes",
    blurb: "See why big nuclei fall apart, balance their decays, try to block alpha, beta and gamma, and set the chance of decay to find out what half-life really means.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/decay-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/matter-energy-and-the-cosmos/radioactivity/" }
    ],
    live: true
  },
  {
    title: "Nuclear Energy Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Mass defect, binding energy, fission, chain reactions, control rods and moderator, fusion, annihilation, PET",
    blurb: "Join and split nuclei, set off a chain reaction, run a reactor with control rods, and use pairs of gamma rays to find a tumour.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/nuclear-energy-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/matter-energy-and-the-cosmos/nuclear-energy/" }
    ],
    live: true
  },
  {
    title: "Star Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "H-R diagram, spectral class, Wien’s law, redshift, stellar evolution, pp chain and CNO, nucleosynthesis",
    blurb: "Place real stars on the H-R diagram, read their light, then watch a star’s whole life as a path across the graph.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/star-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year12-physics/matter-energy-and-the-cosmos/astrophysics/" }
    ],
    live: true
  },
  {
    title: "Uncertainty Trainer",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Uncertainty, error bars, line of best fit, gradient ± uncertainty, random and systematic error",
    blurb: "Plot readings with error bars, tilt a line until it only just fits, and find out how sure you can be of the gradient.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/uncertainty-trainer/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/physics/beyond/uncertainty-and-graphs/" }
    ],
    live: true
  },
  {
    title: "Collision Track",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Conservation of momentum, elastic and inelastic collisions, kinetic energy",
    blurb: "Crash two carts and watch their momentum and kinetic energy. Predict what happens, work out whether each collision is elastic, then try the calculations.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/collision-track/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/fundamentals-of-mechanics/momentum-and-energy/#part-2-momentum-and-collisions" }
    ],
    live: true
  },
  {
    title: "Motion Graphs Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Displacement, velocity and acceleration graphs, gradient, area under a graph",
    blurb: "Drive a cart and watch three linked graphs draw at once. Then build graphs from a table of readings and pull the numbers back out of them.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/motion-graphs/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/fundamentals-of-mechanics/motion-relationships/#the-three-motion-graphs" }
    ],
    live: true
  },
  {
    title: "Tension Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Tension, spring balances, pulleys, ropes at angles",
    blurb: "Guess what a spring balance will read, then test it. Balance three masses over two pulleys and work out the pull in ropes at angles.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/tension-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/fundamentals-of-mechanics/forces-and-motion/#part-3-connected-bodies-and-real-situations" }
    ],
    live: true
  },
  {
    title: "Connected Blocks Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Connected objects, contact forces, tension, friction",
    blurb: "Push or pull a line of blocks and see the force on each one. Add friction and something pushing back.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/connected-blocks/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/fundamentals-of-mechanics/forces-and-motion/#part-3-connected-bodies-and-real-situations" }
    ],
    live: true
  },
  {
    title: "Wave Properties Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Displacement graphs, period, frequency, wavelength, wave speed",
    blurb: "Watch transverse and longitudinal waves draw their distance and time graphs, then read the graphs, find compressions and match a snapshot to one particle.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/wave-properties/" }],
    live: true
  },
  {
    title: "Sound Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Pitch and frequency, loudness and amplitude, reading a sound wave, the Doppler effect",
    blurb: "Move the sliders to see a sound wave change and hear it at the same time. Match a mystery sound, then stand beside a road, or sit in the car, to find out why a car horn changes pitch as it drives past.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/sound-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/sound/" }
    ],
    live: true
  },
  {
    title: "Colour Lab",
    subject: "Physics",
    stages: ["Stage 5"],
    targets: "Absorption and reflection, coloured lights, filters, why things have colour",
    blurb: "Mix coloured torches, put filters in a beam and find out why a red apple turns black in blue light. Predict, test and explain, then use a filter to read a hidden message and write your own.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/colour-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/light/#absorption-and-colour" }
    ],
    live: true
  },
  {
    title: "Light Bench",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Reflection, refraction, mirrors, lenses, prisms, focal length, images, telescopes",
    blurb: "A virtual ray box kit. Drag, turn and reshape mirrors, lenses and prisms, find the focus, make images on a screen, then choose two lenses to build a telescope and look at the Moon and Jupiter.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/light-bench/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/light/#refraction" }
    ],
    live: true
  },
  {
    title: "Eye Lab",
    subject: ["Biology", "Physics"],
    stages: ["Stage 5", "Stage 6"],
    targets: "Parts of the eye, focusing, short and long sight, glasses, contact lenses, laser surgery",
    blurb: "Follow light into the eye and see why the picture lands upside down. Find your blind spot, control the lens and pupil, fit glasses for four people, plan laser surgery and solve cases in the eye clinic.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/eye-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/physics/light/#how-the-eye-sees" }
    ],
    live: true
  },
  {
    title: "Generator Lab",
    subject: "Physics",
    stages: ["Stage 5", "Stage 6"],
    targets: "Electromagnetic induction",
    blurb: "A 3D generator to tweak and test, with a live formula and waveform. Reach the target output to clear each challenge level.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/generator-lab/" }],
    live: true
  },
  {
    title: "States of Matter Lab",
    subject: "Chemistry",
    stages: ["Stage 4"],
    targets: "Particle model, changes of state and heating curves",
    blurb: "Squash a solid, a liquid and a gas, then build your own particles and see if they act like the real thing. Heat ice to find out why the graph goes flat, predict everyday surprises, and name mystery substances from their curves.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/states-lab/" }],
    live: true
  },
  {
    title: "Same Stuff or New Stuff?",
    subject: "Chemistry",
    stages: ["Stage 4"],
    targets: "Physical and chemical changes, signs of a reaction, evidence",
    blurb: "Watch things bubble, glow, rust and burn, and guess which ones make something new. Test what is left, then build a rule and see what breaks it. Zoom in on the particles, and use evidence to settle four arguments.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/change-lab/" }],
    live: true
  },
  {
    title: "Elements, Compounds and Mixtures Lab",
    subject: "Chemistry",
    stages: ["Stage 4"],
    targets: "Elements, compounds, mixtures and particle pictures",
    blurb: "Test iron and sulfur before and after heating, then build a particle picture that explains the results. Sort pictures and tap the particle that proves your answer, try to pull substances apart, and work out six mystery samples.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/elements-lab/" }],
    live: true
  },
  {
    title: "Separation Lab",
    subject: "Chemistry",
    stages: ["Stage 4"],
    targets: "Separating mixtures, physical properties, planning a method",
    blurb: "Test 12 separation techniques, from sieving to distillation, and find out what each one can and can't do. Then plan your own method for 12 harder and harder mixtures. The order matters: gravel tears wet filter paper, sand blocks the tap and damp iron rusts.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/separation-lab/" }],
    live: true
  },
  {
    title: "Chromatography Lab",
    subject: "Chemistry",
    stages: ["Stage 4"],
    targets: "Paper chromatography, mixtures of dyes, using evidence",
    blurb: "Pull black pens, coloured pens and lollies apart to find the dyes hiding inside. Work out why some dyes travel further, then use your strips to find out whose pen wrote a letter. Includes a forensic test, and Rf values to go further.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/chromatography-lab/" }],
    live: true
  },
  {
    title: "Float or Sink Lab",
    subject: "Chemistry",
    stages: ["Stage 4"],
    targets: "Floating, sinking and comparing density",
    blurb: "Predict what floats and sinks in water and other liquids, then put liquids and objects in order of density with no numbers.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/float-sink/" },
      { label: "Notes", url: "https://stage-4-science-help.xtattik.workers.dev/chemistry/density/" }
    ],
    live: true
  },
  {
    title: "Density Lab",
    subject: "Chemistry",
    stages: ["Stage 4"],
    targets: "Measuring and calculating density",
    blurb: "Find the density of blocks and odd shapes, then shape boats, load them until they sink and graph how much they carry.",
    kind: "Virtual lab",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/density-lab/" },
      { label: "Notes", url: "https://stage-4-science-help.xtattik.workers.dev/chemistry/density/#measuring-density" }
    ],
    live: true
  },
  {
    title: "Atomic Odyssey",
    subject: "Chemistry",
    stages: ["Stage 4", "Stage 5"],
    targets: "History of atomic models",
    blurb: "Journey from Democritus' apple to Dalton, Thomson, Rutherford and Bohr through hands-on mini labs, then build atoms.",
    kind: "Game",
    links: [{ label: "Play", url: "https://atomic-odyssey.xtattik.workers.dev/" }],
    live: true
  },
  {
    title: "Bond Builder",
    subject: "Chemistry",
    stages: ["Stage 5"],
    targets: "Ionic and covalent bonding",
    blurb: "Pull elements onto the bench and bond them in the right ratio for ionic compounds, or share electron pairs to build covalent molecules.",
    kind: "Game",
    links: [{ label: "Play", url: "https://chem-bonding-practice.xtattik.workers.dev/" }],
    live: true
  },
  {
    title: "Atom and Crystal Lab",
    subject: "Chemistry",
    stages: ["Stage 5", "Stage 6"],
    targets: "Electron shells, ions, ionic lattices, sub-shells",
    blurb: "Build atoms, move electrons to make ions, grow crystal lattices and see where crystal shapes come from. Stage 6 extension: s, p, d and f.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/atom-lab/" }],
    live: true
  },
  {
    title: "Conservation of Mass Lab",
    subject: "Chemistry",
    stages: ["Stage 5"],
    targets: "Conservation of mass, open and closed systems",
    blurb: "Predict what happens when steel wool burns on a pivot balance, then test five reactions in open and sealed containers, find missing masses, design a fair test and explain some puzzles.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/conservation-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/chemistry/chemical-reactions/#the-law-of-conservation-of-mass" }
    ],
    live: true
  },
  {
    title: "Acids and Neutralisation Lab",
    subject: "Chemistry",
    stages: ["Stage 5"],
    targets: "Acids and bases, the pH scale, neutralisation, naming salts",
    blurb: "Test household liquids, add a base drop by drop and watch the pH and the particles, predict what half or double the base will do, name the salt, and fix problems like sour soil.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/acid-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/chemistry/acids-and-bases/#neutralisation" }
    ],
    live: true
  },
  {
    title: "Half-life Lab",
    subject: "Chemistry",
    stages: ["Stage 5"],
    targets: "Radioactive decay, half-life, choosing a radioisotope",
    blurb: "Shake 100 coins to make a decay curve, predict which atoms will decay and when, work through half-life questions with hints, and choose the right radioisotope for each job.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/half-life-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/chemistry/nuclear-reactions/#half-life" }
    ],
    live: true
  },
  {
    title: "Burning Fuels Lab",
    subject: "Chemistry",
    stages: ["Stage 5"],
    targets: "Complete and incomplete combustion, carbon monoxide safety",
    blurb: "Open and close the air hole on a Bunsen burner, test what each flame makes, share out the oxygen atom by atom, and spot carbon monoxide danger. A lead-in to the Stage 6 Combustion Lab.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/fuel-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/chemistry/organic-chemistry/#combustion-of-hydrocarbons" }
    ],
    live: true
  },
  {
    title: "Polymer Lab",
    subject: "Chemistry",
    stages: ["Stage 5"],
    targets: "Monomers and polymers, thermoplastics, thermosetting plastics",
    blurb: "Join monomers into chains, heat and pull plastics with different cross-links, predict what melts or springs back, and choose the right plastic for each job.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/polymer-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/chemistry/polymers/#properties-of-common-plastics" }
    ],
    live: true
  },
  {
    title: "Hot or Cold Lab",
    subject: "Chemistry",
    stages: ["Stage 4", "Stage 5"],
    targets: "Exothermic and endothermic reactions, fair tests, energy curves",
    blurb: "Measure reactions that warm up or cool down, test fairly, then design a hand warmer and a cold pack. Extension: activation energy, energy curves and catalysts.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/hot-cold/" }],
    live: true
  },
  {
    title: "Rates Lab",
    subject: "Chemistry",
    stages: ["Stage 5"],
    targets: "Rates of reaction and collision theory",
    blurb: "Watch acid particles hit zinc and see why temperature, concentration, surface area and catalysts change the rate. Predict-and-test pairs, plus an activation energy extension.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/rates-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/chemistry/rates-of-reaction/" }
    ],
    live: true
  },
  {
    title: "Mass Spec Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Mass spectrometry, isotopes, monitoring pollutants",
    blurb: "Watch ions bend through a mass spectrometer, read spectra, predict isotope patterns, identify mystery compounds and test water for pollutants.",
    kind: "Virtual lab",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/mass-spec-lab/" }],
    live: true
  },
  {
    title: "Infrared Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Infrared spectroscopy, functional groups",
    blurb: "Tune light until bonds vibrate, read spectra, identify compounds and follow an oxidation.",
    kind: "Virtual lab",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/infrared-lab/" }],
    live: true
  },
  {
    title: "NMR Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Carbon-13 and proton NMR",
    blurb: "Chemical environments, the n + 1 rule, assigning spectra and mystery compounds.",
    kind: "Virtual lab",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/nmr-lab/" }],
    live: true
  },
  {
    title: "Colourimetry and AAS Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Calibration curves, colourimetry, atomic absorption",
    blurb: "Choose a wavelength, make standards, calibrate and test water for metals.",
    kind: "Virtual lab",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/light-lab/" }],
    live: true
  },
  {
    title: "Flame Tests and Emission Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Flame tests, emission spectra",
    blurb: "Flame colours, electrons falling between levels and mixtures from line spectra.",
    kind: "Virtual lab",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/flame-lab/" }],
    live: true
  },
  {
    title: "Calorimetry Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Enthalpy of neutralisation and dissolution",
    blurb: "Measure temperature changes, extrapolate, calculate enthalpy and improve the calorimeter.",
    kind: "Virtual lab",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/calorimetry-lab/" }],
    live: true
  },
  {
    title: "Chem Detective",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Identifying organic unknowns",
    blurb: "Name an unknown liquid while managing money, time, sample and the standard of proof.",
    kind: "Virtual lab",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/chem-detective/" }],
    live: true
  },
  {
    title: "Titration Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Acid-base titration technique (Year 12)",
    blurb: "Make a primary standard, standardise an acid, then find a base. Learn mode checks each step; Perform mode reviews your choices at the end. Advanced vinegar task.",
    kind: "Virtual lab",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/chemistry-labs/titration/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/acid-base-reactions/quantitative-analysis/#practical-titrations" }
    ],
    live: true
  },
  {
    title: "Titration Curves Explorer",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "pH curves and indicators (Year 12)",
    blurb: "Watch the pH curve build as you titrate strong and weak acids and bases, and see what an unsuitable indicator does.",
    kind: "Virtual lab",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/chemistry-labs/titration-curves/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/acid-base-reactions/quantitative-analysis/#titration-curves" }
    ],
    live: true
  },
  {
    title: "Back Titration Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Back titration: calcium carbonate in eggshell (Year 12)",
    blurb: "Weigh eggshell, react it with excess HCl and titrate what is left. Plan the mass and see what your technique does to the answer.",
    kind: "Virtual lab",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/chemistry-labs/back-titration/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/acid-base-reactions/quantitative-analysis/#part-b-a-back-titration" }
    ],
    live: true
  },
  {
    title: "Solubility Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Precipitates and solubility rules (Years 11-12)",
    blurb: "Mix ions on a spotting tile, build your own solubility rules, then identify the ions in an unknown solution.",
    kind: "Virtual lab",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/chemistry-labs/solubility/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/equilibrium/solution-equilibria/#practical-constructing-and-using-solubility-rules" }
    ],
    live: true
  },
  {
    title: "Combustion Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Combustion of fuels and metals (Years 11-12)",
    blurb: "Burn metals and test their oxides, compare complete combustion of fuels, and see when soot and carbon monoxide form.",
    kind: "Virtual lab",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/chemistry-labs/combustion/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/organic-chemistry/alcohols/#combustion-complete-and-incomplete" }
    ],
    live: true
  },
  {
    title: "Science Flash Cards",
    subject: "Science Skills",
    stages: ["Stage 4", "Stage 5", "Stage 6"],
    targets: "Revision: every Stage 4 and 5 science topic, and Year 11 and 12 Physics and Chemistry",
    blurb: "Choose your topics and 10 to 50 cards, then go through them one at a time. Mark each one \"Got it\" or \"Not yet\", and go over the ones you missed until you have them all. Works on phones.",
    kind: "Skills practice",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/flash-cards/" }],
    live: true
  },
  {
    title: "Inspiration Cards",
    subject: ["Science Skills", "Technologies"],
    stages: ["Stage 4", "Stage 5", "Stage 6"],
    targets: "Creative thinking: getting, mixing, changing and choosing ideas",
    blurb: "Stuck on a project? Draw a random question, such as \"What if your budget was halved?\" or \"How would you make the problem worse?\" Keep the useful ones and write your ideas. Works on phones, and prints as a deck of cards.",
    kind: "Skills practice",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/idea-cards/" },
      { label: "Notes", url: "https://design-innovations-tech-site.xtattik.workers.dev/start/thinking-guide/#combine" }
    ],
    live: true
  },
  {
    title: "Reading Scales Lab",
    subject: "Science Skills",
    stages: ["Stage 4"],
    targets: "Using equipment: reading scales, dials and meters",
    blurb: "Read measuring cylinders, thermometers, rulers, tape measures, spring balances, dials and meters from a close-up picture. Four levels, from digital displays up to multi-range meters, plus practice on any one tool.",
    kind: "Skills practice",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/reading-scales/" }],
    live: true
  },
  {
    title: "Lab Setup Builder",
    subject: "Science Skills",
    stages: ["Stage 4", "Stage 5", "Stage 6"],
    targets: "Planning and reporting: scientific diagrams of equipment",
    blurb: "Drag beakers, burners, clamps, meters, ramps and more into place to make a labelled scientific diagram. See the same setup in 3D, then save either picture for a prac report. Includes 14 ready-made setups.",
    kind: "Tool",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/lab-setup/" }],
    live: true
  },
  {
    title: "Fair Test Lab",
    subject: "Science Skills",
    stages: ["Stage 4", "Stage 5", "Stage 6"],
    targets: "Planning investigations: variables, fair tests, repeats",
    blurb: "A walkthrough, then sort independent, dependent, controlled and uncontrolled variables, spot the flaw in students' plans, and run your own two-variable test (pendulum or dissolving) to find which factors matter.",
    kind: "Skills practice",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/fair-test/" }],
    live: true
  },
  {
    title: "Graphing Lab",
    subject: "Science Skills",
    stages: ["Stage 4", "Stage 5"],
    targets: "Processing data: choosing and drawing graphs",
    blurb: "Why scientists graph, the four graph types and when to use them, choose the right graph for real data, then build your own with the right axes, labels, scales, points and line of best fit.",
    kind: "Skills practice",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/graphing-lab/" }],
    live: true
  },
  {
    title: "Data Lab",
    subject: "Science Skills",
    stages: ["Stage 5"],
    targets: "Processing data: samples, averages, outliers",
    blurb: "Dig into a barrel of lollies, test an ad with small and big surveys, and predict what is in a family pack. Then find out what moves the mean and median, deal with outliers honestly, and analyse your own investigation.",
    kind: "Skills practice",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/data-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/skills/data-science/#analysing-data" }
    ],
    live: true
  },
  {
    title: "Statistics Lab (extension)",
    subject: "Science Skills",
    stages: ["Stage 5", "Stage 6"],
    targets: "Standard deviation, uncertainty, standard error, significance",
    blurb: "Beyond the Stage 5 syllabus, one small step at a time: standard deviation, error bars, p-values, t-tests, correlation and chi-squared, with walkthroughs, then analyses to do on your own. Includes a “Which test do I need?” helper. For depth studies, Science Extension and curious students.",
    kind: "Skills practice",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/stats-lab/" }],
    live: true
  },
  {
    title: "Water Cycle Lab",
    subject: "Earth and Space",
    stages: ["Stage 4"],
    targets: "Water cycle, water in Australia",
    blurb: "Follow a drop through the cycle, test how it works, see where the rain goes, then keep a town in water through drought. Includes a 1 to 5 player dice race.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/water-cycle/" }],
    live: true
  },
  {
    title: "Rock Cycle Lab",
    subject: "Earth and Space",
    stages: ["Stage 4", "Stage 6"],
    targets: "Rock cycle, igneous, sedimentary and metamorphic rocks",
    blurb: "Weather, bury, squeeze, melt and lift a rock to see what it becomes, and build your own map of the rock cycle. Predict and test, identify mystery rocks, then plan 12 journeys, such as turning lava into a slate roof. A Stage 6 tab adds metamorphism and a rock key.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/rock-cycle/" }],
    live: true
  },
  {
    title: "Sun, Earth and Moon Lab",
    subject: "Earth and Space",
    stages: ["Stage 4"],
    targets: "Day and night, seasons, Moon phases, tides, eclipses",
    blurb: "An orrery with the real Sun and Moon for any date. Look up at the Moon from Sydney, predict where everything is, then zoom out to check. Predict, observe, explain challenges on phases, seasons, tides and eclipses.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/sun-earth-moon/" }],
    live: true
  },
  {
    title: "Star Life Lab",
    subject: "Earth and Space",
    stages: ["Stage 4"],
    targets: "Life cycle of stars, supernovas and black holes",
    blurb: "Make three stars and watch each one live and die. Find out why the Sun will fade quietly, why bigger stars explode, and which ones leave a black hole. Then shine a torch near a black hole and solve six real cases.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/star-life/" }],
    live: true
  },
  {
    title: "Solar System Scale Walk",
    subject: "Earth and Space",
    stages: ["Stage 4"],
    targets: "Size and distance in the Solar System, scale and models",
    blurb: "Shrink the Sun to a basketball, guess where the planets go, then walk down a street to find them. Race a flash of light, find out why every drawing gets it wrong, and plan a real walk for your oval.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/scale-walk/" }],
    live: true
  },
  {
    title: "Plate Boundary Lab",
    subject: "Earth and Space",
    stages: ["Stage 4"],
    targets: "Tectonic plates, volcanoes, mountains and earthquakes",
    blurb: "Use 52 years of real earthquakes to find the edges of the Earth's plates. Pull plates apart, push them together and slide them past each other, then work out what is happening at seven mystery places.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/plate-lab/" }],
    live: true
  },
  {
    title: "Mineral ID Kit",
    subject: "Earth and Space",
    stages: ["Stage 6"],
    targets: "Mineral tests, dichotomous keys, mafic and felsic minerals, ore and cut-off grade",
    blurb: "Scratch, streak, split and acid-test minerals, name mystery samples in as few tests as you can, then decide what is worth mining.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/mineral-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/earth-and-environmental-science/year-11/australias-geological-and-energy-resources/" }
    ],
    live: true
  },
  {
    title: "Seafloor Spreading Lab",
    subject: "Earth and Space",
    stages: ["Stage 6"],
    targets: "Magnetic stripes, sea floor age, hotspots, slab pull, evidence for plate tectonics",
    blurb: "Grow an ocean, read real magnetic stripes, drill the sea floor and clock Australia with its own line of old volcanoes.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/spreading-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/earth-and-environmental-science/year-11/dynamic-earth/" }
    ],
    live: true
  },
  {
    title: "Energy Budget Lab",
    subject: "Earth and Space",
    stages: ["Stage 6"],
    targets: "Albedo, greenhouse effect, energy in and out, ice feedback, Foote's experiment",
    blurb: "Balance a planet, test surfaces under a lamp, tip the Earth into a snowball, and repeat the 1856 experiment that linked carbon dioxide to climate.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/energy-budget/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/earth-and-environmental-science/year-12/climate-science/" }
    ],
    live: true
  },
  {
    title: "Global Winds Lab",
    subject: "Earth and Space",
    stages: ["Stage 6"],
    targets: "Circulation cells, Coriolis effect, Australia's climate, ocean currents, density",
    blurb: "Spin the Earth and watch the winds bend, sail the Roaring Forties, and find out why the middle of Australia is so dry.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/global-winds/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/earth-and-environmental-science/year-11/human-impacts/" }
    ],
    live: true
  },
  {
    title: "Carbon Cycle Lab",
    subject: "Earth and Space",
    stages: ["Stage 6"],
    targets: "Carbon stores and flows, emissions, ocean acidification, weathering",
    blurb: "Follow one carbon atom around the Earth, steer the world’s emissions to 2100, see what extra carbon dioxide does to a reef, and find the Earth’s slow thermostat.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/carbon-cycle/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/earth-and-environmental-science/year-12/climate-science/" }
    ],
    live: true
  },
  {
    title: "Tsunami and Cyclone Lab",
    subject: "Earth and Space",
    stages: ["Stage 6"],
    targets: "Tsunami speed and height, tropical cyclones, forecasts and warnings",
    blurb: "Race a tsunami across an ocean, bring it ashore, grow a tropical cyclone, then read the forecast and decide which towns to warn.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/hazard-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/earth-and-environmental-science/year-12/natural-hazards/" }
    ],
    live: true
  },
  {
    title: "Groundwater Lab",
    subject: "Earth and Space",
    stages: ["Stage 6"],
    targets: "Aquifers, bores, recharge, salinity, pollution",
    blurb: "Pump a bore beside a river, run the Great Artesian Basin for 220 years, keep salt out of a paddock and a town, then track down a pollution leak.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/groundwater-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/earth-and-environmental-science/year-11/human-impacts/" }
    ],
    live: true
  },
  {
    title: "Ice Core Lab",
    subject: "Earth and Space",
    stages: ["Stage 6"],
    targets: "Past climates, carbon dioxide, proxies, Earth’s orbit",
    blurb: "Drill real Antarctic ice, read 800 000 years of temperature and carbon dioxide, then change Earth’s orbit to start and end an ice age.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/ice-core/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/earth-and-environmental-science/year-12/climate-science/" }
    ],
    live: true
  },
  {
    title: "Earthquake Lab",
    subject: "Earth and Space",
    stages: ["Stage 4"],
    targets: "Seismic waves, earthquake-safe buildings, Earth's structure",
    blurb: "Watch four kinds of earthquake wave move the ground, protect a house and a skyscraper on a shake table, then use the waves to find a quake and see inside the Earth.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/earthquake-lab/" }],
    live: true
  },
  {
    title: "Erosion Table",
    subject: "Earth and Space",
    stages: ["Stage 4", "Stage 6"],
    targets: "Weathering, erosion and deposition, fair testing",
    blurb: "Make it rain on a hill of soil and watch gullies form. Change the slope, rain and plants, predict what will wash away and where it will land, then protect a creek on a budget. A Stage 6 tab adds soil texture and saving a paddock.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/erosion-lab/" }],
    live: true
  },
  {
    title: "Climate Lab",
    subject: "Earth and Space",
    stages: ["Stage 5"],
    targets: "Natural and enhanced greenhouse effect, cutting emissions",
    blurb: "Change the greenhouse gases and watch Earth's heat get trapped. Then plan the world's emissions cuts by sector and run to 2100 against the 1.5 and 2 °C goals.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/climate-lab/" }],
    live: true
  },
  {
    title: "Biomes and Habitats Lab",
    subject: "Earth and Space",
    stages: ["Stage 4"],
    targets: "Biomes, climate graphs, habitats and adaptations",
    blurb: "Grow a biome from temperature and rain, find animals a safe spot, then send them to the wrong place and work out which feature would save them.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/biome-lab/" }],
    live: true
  },
  {
    title: "Algal Bloom Lab",
    subject: "Earth and Space",
    stages: ["Stage 5"],
    targets: "Fertiliser runoff, eutrophication, sustainability",
    blurb: "Spread fertiliser, watch what washes into the river, then grow a good crop without killing the fish. Finish by tracing a pollution source with water tests.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/algal-bloom/" }],
    live: true
  },
  {
    title: "Spectrum Detective",
    subject: "Earth and Space",
    stages: ["Stage 5"],
    targets: "Absorption spectra, redshift, the expanding Universe",
    blurb: "Match the dark lines in starlight to elements, measure the redshift of galaxies and find the pattern that points to the Big Bang.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/spectrum-detective/" }],
    live: true
  },
  {
    title: "Microscope Lab",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Using a light microscope, wet mounts, magnification, cell size, scientific drawings",
    blurb: "Learn the parts, then focus a working microscope on a letter e and real-looking cells. Make a slide, work out sizes, fix common mistakes and hunt for a nucleus, a chloroplast and a swimming Paramecium. Good practice before the real prac.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/microscope-lab/" }],
    live: true
  },
  {
    title: "Homeostasis Lab",
    subject: "Biology",
    stages: ["Stage 5"],
    targets: "Homeostasis, feedback loops, reaction time, reflex arcs, nervous and endocrine systems",
    blurb: "Time your reactions and build a reflex arc, then be the body's control centre. A walkthrough, a tutorial and three harder days: keep temperature, blood glucose, water and carbon dioxide in balance with sweat, shivering, insulin, glucagon, kidneys and breathing.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/homeostasis-lab/" }],
    live: true
  },
  {
    title: "DNA Face Builder",
    subject: "Biology",
    stages: ["Stage 5"],
    targets: "DNA structure, base pairing, replication, mutations",
    blurb: "Build a face from DNA: pick each feature, add its base pairs, then unzip and copy the DNA and watch the cells grow your face. Advanced: write codes, match strands, and a timed mutation challenge.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/dna-face/" }],
    live: true
  },
  {
    title: "Inheritance Lab",
    subject: "Biology",
    stages: ["Stage 5"],
    targets: "Punnett squares, pedigrees, dominance, co-dominance, blood groups",
    blurb: "Fill in Punnett squares, read family trees to decide if a trait is dominant or recessive, and solve breeding challenges. Challenge levels: two traits at once, blending snapdragons and ABO blood groups.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/inheritance-lab/" }],
    live: true
  },
  {
    title: "Natural Selection Lab",
    subject: "Biology",
    stages: ["Stage 5"],
    targets: "Natural selection, variation, mutation, isolation, new species",
    blurb: "Hunt beetles as a hungry bird and see what your hunting does to the population. Then predict and test what makes a population change, split one species into two with a rising sea, and explain real cases like cane toads and antibiotic resistance.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/natural-selection/" }],
    live: true
  },
  {
    title: "Gene Cut and Paste Lab",
    subject: "Biology",
    stages: ["Stage 5"],
    targets: "Genetic modification, plasmids, enzymes, uses of genetic technology",
    blurb: "Cut the human insulin gene out of DNA, paste it into a plasmid and grow bacteria that make insulin. Order the steps, do each one yourself, work out what went wrong in failed experiments, then use the method for cheese, crops and trees.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/gene-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/biology/genetic-technologies/#how-genetic-modification-works-making-insulin" }
    ],
    live: true
  },
  {
    title: "Mitosis Lab",
    subject: "Biology",
    stages: ["Stage 4", "Stage 5"],
    targets: "Cell division, chromosomes, stages of mitosis, growth and repair",
    blurb: "Watch one cell become two, with labels and explanations you can switch on and off. Order and name the stages, find dividing cells on an onion root slide, and test what happens when a step goes wrong.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/mitosis-lab/" },
      { label: "Notes", url: "https://stage-4-science-help.xtattik.workers.dev/biology/cells/#how-cells-reproduce-mitosis" }
    ],
    live: true
  },
  {
    title: "Circulation Lab",
    subject: "Biology",
    stages: ["Stage 4", "Stage 5"],
    targets: "Heart, blood vessels, double circulation, gas exchange, heart disease",
    blurb: "Steer a red blood cell around the heart, lungs and body, swapping oxygen and carbon dioxide. Then see how clogged and hardened arteries, a weak heart, high and low blood pressure and anaemia change the journey, and diagnose mystery patients.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/circulation-lab/" }],
    live: true
  },
  {
    title: "Breathing Lab",
    subject: "Biology",
    stages: ["Stage 4", "Stage 5"],
    targets: "Respiratory system, epiglottis, cilia and mucus, gas exchange, lung disease",
    blurb: "Follow an oxygen molecule in through the nose, trachea and bronchioles to an alveolus, and a carbon dioxide molecule back out. Then see how asthma, emphysema, bronchitis, pneumonia and cystic fibrosis change breathing, and diagnose mystery patients.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/breathing-lab/" }],
    live: true
  },
  {
    title: "Digestion Lab",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Digestive system, mechanical and chemical digestion, villi, disorders, scientific models",
    blurb: "Find the organs, follow a sandwich from mouth to toilet, and predict where bread, chicken, butter and water get into the blood. Find out why the small intestine is so bumpy, diagnose six mystery patients, then plan, run and judge a model digestive system that you can make in class.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/digestion-lab/" }],
    live: true
  },
  {
    title: "Membrane Transport Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Diffusion, osmosis, active transport and membrane structure",
    blurb: "Get substances across a membrane, measure simple against facilitated diffusion, predict what cells do in salt water and run the potato prac.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/membrane-lab/" }],
    live: true
  },
  {
    title: "Enzyme Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Active sites, induced fit, temperature, pH and substrate concentration",
    blurb: "Fit substrates to enzymes, run the catalase prac, see what boiling does and read enzyme graphs.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/enzyme-lab/" }],
    live: true
  },
  {
    title: "Surface Area to Volume Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Surface area to volume ratio and why cells are small",
    blurb: "Work out ratios, run the agar cube prac, reshape the same volume and spot the pattern in villi, alveoli and root hairs.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/surface-area-lab/" }],
    live: true
  },
  {
    title: "Transpiration Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Stomata, cohesion–tension, the potometer and leaf adaptations",
    blurb: "See how leaves pull water up a tree, run the potometer prac, keep a leaf alive on a hot day and design a leaf for the desert.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/transpiration-lab/" }],
    live: true
  },
  {
    title: "Selection Pressure Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Selection pressures, resistance, convergent and divergent evolution",
    blurb: "Watch cane toads evolve as they spread, put snakes, parrots and blowflies under pressure, and try to keep insecticides working for 12 seasons.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/selection-lab/" }],
    live: true
  },
  {
    title: "Virtual Field Site",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Quadrats, transects, mark and recapture, predators and prey",
    blurb: "Estimate flowers with quadrats, survey a creek bank, mark and recapture skinks, and predict booms and busts.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/field-site/" }],
    live: true
  },
  {
    title: "Fire Regime Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Fire regimes, patch burning, cultural burning, sustainable ecosystems",
    blurb: "Run 40 years of bushfires, find how often plants need fire, study evidence from Aboriginal rangers and scientists, and weigh up real decisions.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/fire-lab/" }],
    live: true
  },
  {
    title: "Meiosis Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Meiosis, crossing over, independent assortment, non-disjunction",
    blurb: "Walk a cell through meiosis, shuffle its chromosomes to make different gametes, and see what happens when a division goes wrong.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/meiosis-lab/" }],
    live: true
  },
  {
    title: "Protein Factory",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Transcription, translation, splicing, mutations",
    blurb: "Copy a real human gene, build its protein, then change one letter of the DNA and see what breaks.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/protein-factory/" }],
    live: true
  },
  {
    title: "Allele Drift Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Genetic drift, bottlenecks, founders, gene flow, allele frequency",
    blurb: "Draw beads to see luck change a population, run a bottleneck, rescue the survivors and work out allele frequencies.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/drift-lab/" }],
    live: true
  },
  {
    title: "Disease Detective",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Koch's postulates, pathogens, pure cultures, controls, incidence and prevalence",
    blurb: "Work out which microbe is killing the tomatoes and prove it. Then follow the Australian doctor who drank bacteria to test an idea.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/koch-lab/" }],
    live: true
  },
  {
    title: "Nephron Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "Kidneys, filtration, reabsorption, ADH and water balance, dialysis",
    blurb: "Follow blood through a kidney filter, decide how much water to save, read urine tests and mix the fluid for a dialysis machine.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/nephron-lab/" }],
    live: true
  },
  {
    title: "PCR and Gel Lab",
    subject: "Biology",
    stages: ["Stage 6"],
    targets: "PCR, primers, gel electrophoresis, DNA profiling",
    blurb: "Design two primers, run the PCR cycles while the copies double, then load and run a gel and compare the bands against a ladder to solve a forensic or paternity case.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/pcr-gel/" }],
    live: true
  },
  {
    title: "Immune Response Lab",
    subject: "Biology",
    stages: ["Stage 5"],
    targets: "Immune response, antigens and antibodies, memory cells, vaccination",
    blurb: "Be the immune system: send in phagocytes, find the lymphocyte that fits a flu virus and make antibodies. Then give a vaccine, compare what an infection and a vaccine do to the body, test boosters and changed viruses, and solve blood test cases.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/immune-lab/" },
      { label: "Notes", url: "https://stage-5-science-help.xtattik.workers.dev/biology/immunity-and-prevention/#layer-2-the-immune-response" }
    ],
    live: true
  },
  {
    title: "Microbe Lab",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Bacteria, viruses and fungi, how germs spread, tracing an outbreak (extension)",
    blurb: "Grow bacteria, mould and yeast, and find out why a virus is different. Follow the germs around a school, work out how each disease travels and choose the protection that blocks it, then trace five outbreaks to their source, including London in 1854.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/microbe-lab/" },
      { label: "Notes", url: "https://stage-4-science-help.xtattik.workers.dev/biology/microbes-and-disease/" }
    ],
    live: true
  },
  {
    title: "Disease Spread Simulator",
    subject: "Biology",
    stages: ["Stage 5"],
    targets: "How infectious disease spreads, vaccination, herd immunity",
    blurb: "Pick a disease like measles or COVID-19 (set to real-world values), change how easily it spreads and the hospital beds, then test masks, distancing and vaccination on the outbreak and find the herd immunity threshold.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/disease-spread/" }],
    live: true
  },
  {
    title: "Is It Alive?",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Living, dead and non-living things, MRS GREN",
    blurb: "Test 18 things with MRS GREN, from a dog to fire, a dried-out water bear and a beam of light. See where the checklist fails, then build a better rule and argue about the hardest cases.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/is-it-alive/" }],
    live: true
  },
  {
    title: "Cell Explorer",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Plant and animal cells, organelles, specialised cells",
    blurb: "Look inside plant and animal cells and watch each part work, build a cell, match special cells to their jobs and solve mystery cells. Then beat your best score in a quiz with four levels, from spotting parts by name to working them out from clues. Extension: fungi and bacteria.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/cell-explorer/" }],
    live: true
  },
  {
    title: "Dichotomous Key Lab",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Classification, using and making dichotomous keys",
    blurb: "See one key change between seven layouts, from a branched tree to a circle. Identify space critters, find the mistakes in copied keys, learn what makes a good question, then build and test a key of your own.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/key-lab/" }],
    live: true
  },
  {
    title: "Food Web Lab",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Food webs, trophic levels, energy flow and change",
    blurb: "Draw a food web, find out why food chains are short, then change one species and see which others move.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/food-web/" }],
    live: true
  },
  {
    title: "Foodweb Frenzy",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Food webs, competition and change in ecosystems",
    blurb: "Choose an animal, then build a food web that keeps it alive. Release species, play event cards and beat a friend or the computer. Starts with a short tutorial.",
    kind: "Game",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/foodweb-frenzy/" }],
    live: true
  },
  {
    title: "Photosynthesis Lab",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Photosynthesis, respiration and fair tests",
    blurb: "Go inside a leaf and work out what it needs to make food. Count bubbles from pondweed, test leaves for starch, and find out where a tree gets its mass. Then balance the air in a sealed jar and fix four greenhouses.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/photosynthesis-lab/" }],
    live: true
  },
  {
    title: "Plant Transport Lab",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Xylem and phloem, how water and sugar move in plants",
    blurb: "Follow dye and sugar through a see-through plant, build each kind of tube, and predict what happens when a tree loses a ring of bark. Then collect evidence to find out what is wrong with six sick plants. Extension: find out what pulls water up a tall tree.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/plant-transport/" }],
    live: true
  },
  {
    title: "Plant Life Simulator",
    subject: "Biology",
    stages: ["Stage 4"],
    targets: "Plant needs and life cycles",
    blurb: "Choose a species and soil, then manage sunlight and water as the plant moves through its life cycle in real time.",
    kind: "Simulation",
    links: [{ label: "Open", url: "https://classroom-sims.xtattik.workers.dev/plant-life/" }],
    live: true
  },
  {
    title: "Circuit Scramble",
    subject: "Technologies",
    stages: ["Stage 4", "Stage 5"],
    targets: "Logic gates (AND, OR, NOT)",
    blurb: "Flip inputs and switches until power reaches END. 135 puzzles that build up logic gate reasoning.",
    kind: "Game",
    links: [{ label: "Play", url: "https://circuit-scramble.xtattik.workers.dev/" }],
    live: true,
    credit: "Unofficial classroom rebuild of Circuit Scramble by Suborbital Games Inc."
  },
  {
    title: "Mole in the Lab",
    subject: "Technologies",
    stages: ["Stage 4", "Stage 5", "Stage 6"],
    targets: "Logical deduction and critical thinking",
    blurb: "Spies are hiding among the scientists. Use the clues to prove who is who, with no guessing. New puzzles every time, a tutorial, four levels and step-by-step hints.",
    kind: "Game",
    links: [{ label: "Play", url: "https://mole-in-the-lab.xtattik.workers.dev/" }],
    live: true
  },
  {
    title: "Right-Hand Rule Lab",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Magnetic fields of wires and solenoids, right-hand grip rule",
    blurb: "Grip a wire with a 3D right hand, see the field lines around wires and coils, test electromagnet cores and check which way the field points.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/right-hand-rule/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/electricity-and-magnetism/magnetism/#magnetic-field-lines" }
    ],
    live: true
  },
  {
    title: "Field Mapper",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Electric fields, Coulomb's law, E = V/d",
    blurb: "Place charges and feel out the field with a test charge, explore parallel plates and fire electrons between them.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/field-mapper/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/electricity-and-magnetism/electrostatics/#part-2-electric-fields-and-forces" }
    ],
    live: true
  },
  {
    title: "Kirchhoff Checker",
    subject: "Physics",
    stages: ["Stage 6"],
    targets: "Series and parallel circuits, junction and loop rules",
    blurb: "Watch current split at junctions, walk a loop where voltage is height, fill in missing values and explain real meter readings.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/kirchhoff-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/year11-physics/electricity-and-magnetism/electric-circuits/#part-3-series-and-parallel-circuits" }
    ],
    live: true
  },
  {
    title: "Dilution Bench",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Dilutions, serial dilutions and c1V1 = n = c2V2",
    blurb: "Pipette stock into a volumetric flask and watch the same moles spread out, plan serial dilutions to suit your glassware, and make a set of standards.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/dilution-bench/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/quantitative-chemistry/measures-of-concentration/#dilution" }
    ],
    live: true
  },
  {
    title: "Shapes and Forces",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "VSEPR shapes, polarity, intermolecular forces and boiling points",
    blurb: "Watch electron pairs push into shapes, predict shape and polarity from dot diagrams, melt and boil molecules and guess which boils first.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/shapes-forces/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/properties-and-structure-of-matter/chemical-bonding/#molecular-shape-vsepr-theory" }
    ],
    live: true
  },
  {
    title: "Counting by Weighing",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "The mole, molar mass and n = m ÷ MM",
    blurb: "Weigh out a mole of different substances, compare them, build molar masses and solve mole problems.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/counting-by-weighing/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/quantitative-chemistry/mole-concept/#why-the-mole-is-so-useful-carbon-12-and-molar-mass" }
    ],
    live: true
  },
  {
    title: "Trend Explorer",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Periodic trends: radius, ionisation energy, electronegativity and ions",
    blurb: "See the trends as bar heights on the periodic table, plot them, make ions and build the explanations.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/trend-explorer/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/properties-and-structure-of-matter/patterns-and-trends-in-the-periodic-table/#the-four-trends" }
    ],
    live: true
  },
  {
    title: "Activity Series Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Metal displacement, activity series and half-equations",
    blurb: "Test metals in water, acid and ion solutions, rank them, then follow the electrons.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/activity-series/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/chemical-reactions/classifying-chemical-reactions/#the-activity-series" }
    ],
    live: true
  },
  {
    title: "Oxidation State Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Oxidation state rules, calculations and redox",
    blurb: "Score elements and ions, work out unknown states, then find what was oxidised and reduced.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/oxidation-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/chemical-reactions/classifying-chemical-reactions/#oxidation-states" }
    ],
    live: true
  },
  {
    title: "Electron Configuration Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Sublevels, orbitals, spdf notation and ionisation energy",
    blurb: "Turn orbitals in 3D, fill them for any element up to krypton and test the evidence.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/electron-config-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/properties-and-structure-of-matter/atomic-structure-and-electron-configuration/#energy-levels-sublevels-and-orbitals" }
    ],
    live: true
  },
  {
    title: "Gas Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Gas laws, absolute zero, PV = nRT and molar volume",
    blurb: "Squash and heat a gas, plot the readings and watch the particles.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/gas-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/quantitative-chemistry/properties-of-gases/#pressure-and-volume-constant-temperature" }
    ],
    live: true
  },
  {
    title: "Distillation Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Simple and fractional distillation, crude oil and percentage composition",
    blurb: "Collect fractions through a column, sort crude oil by boiling point and run the sand and salt practical.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/distillation-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/properties-and-structure-of-matter/separation-of-mixtures/#the-big-idea-use-a-difference-in-a-physical-property" }
    ],
    live: true
  },
  {
    title: "Collision Theory Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Activation energy, orientation and the Maxwell-Boltzmann distribution",
    blurb: "Fire molecules together, reshape the energy curve and build rate explanations.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/rates-lab/year11/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-11/chemical-reactions/rates-of-reactions/#collision-theory" }
    ],
    live: true
  },
  {
    title: "Equilibrium Sandbox",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Dynamic equilibrium, Le Chatelier's principle, Q and K",
    blurb: "Let a reversible reaction settle, then add, remove, heat, cool or squeeze it. Watch the particles and the graph, predict the shift, and work out which way a mixture will go.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/equilibrium-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/equilibrium/factors-that-affect-equilibrium/#le-chateliers-principle" }
    ],
    live: true
  },
  {
    title: "ICE Table Trainer",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "ICE tables, the equilibrium constant, equilibrium concentrations",
    blurb: "Fill in a reaction table one step at a time, with a check and advice at every step. Then watch the same mixture settle in the Equilibrium Sandbox.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/ice-tables/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/equilibrium/calculating-the-equilibrium-constant/#reaction-tables-ice-tables" }
    ],
    live: true
  },
  {
    title: "Will It Precipitate?",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Solubility product (Ksp), Q and Ksp, predicting precipitates, solubility calculations",
    blurb: "Mix two solutions and see if a solid forms. Predict what happens, then work through the numbers one step at a time and watch your own question on the bench.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/ksp-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/equilibrium/solution-equilibria/#predicting-whether-a-precipitate-forms" }
    ],
    live: true
  },
  {
    title: "Acid Strength and Buffer Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Strong and weak acids, concentration, pH, Ka, buffers",
    blurb: "Compare acids particle by particle, add acid and base to a buffer until it breaks, and take pH readings in a virtual prac.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/acid-strength/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/acid-base-reactions/acid-strength-and-buffers/" }
    ],
    live: true
  },
  {
    title: "Molecule Builder",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Naming organic molecules, functional groups, isomers",
    blurb: "Build a molecule and see its name, name molecules step by step, then hunt for every isomer of a formula.",
    kind: "Game",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/molecule-builder/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/organic-chemistry/hydrocarbons/#naming-hydrocarbons-iupac" }
    ],
    live: true
  },
  {
    title: "Molecule Builder: Beyond the HSC",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Extension beyond the HSC: naming rings, ketones, ethers, peroxides, amines, amides and more",
    blurb: "Go past the course: build rings, ethers, ketones and more, watch the name change, and name the molecules in paracetamol and vanilla.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/molecule-beyond/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/beyond/naming-more-families/" }
    ],
    live: true
  },
  {
    title: "Galvanic Cell Builder",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Galvanic cells, electron and ion flow, standard reduction potentials, cell voltage",
    blurb: "Join two half-cells and follow the electrons. Work out the voltage step by step, then measure cells in a virtual prac.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/galvanic-cell/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/applying-chemical-ideas/redox-and-galvanic-cells/#galvanic-cells" }
    ],
    live: true
  },
  {
    title: "Ester Lab",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Esterification, reflux, separating and purifying, percentage yield",
    blurb: "Make an ester that smells of bananas, then clean it up. See what each step removes and why the order matters.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/ester-lab/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/organic-chemistry/esters/#practical-making-and-purifying-an-ester" }
    ],
    live: true
  },
  {
    title: "Polymer Builder",
    subject: "Chemistry",
    stages: ["Stage 6"],
    targets: "Addition and condensation polymers, repeating units, structure and properties",
    blurb: "Draw repeating units, link up a polyester and count the water, then test how six plastics float, bend and melt.",
    kind: "Simulation",
    links: [
      { label: "Open", url: "https://classroom-sims.xtattik.workers.dev/polymer-builder/" },
      { label: "Notes", url: "https://senior-science-website.pages.dev/chemistry/year-12/applying-chemical-ideas/petroleum-and-polymers/#addition-polymers" }
    ],
    live: true
  }
];

/*
  Extra words for the search bar: what a student or teacher might type that isn't already on the card.
  They are never shown. Use the card's exact title.
*/
window.SEARCH_WORDS = {
  "Inheritance Lab": "genetics genes heredity alleles",
  "DNA Face Builder": "genetics genes inheritance",
  "Meiosis Lab": "genetics inheritance",
  "Natural Selection Lab": "evolution adaptation",
  "Selection Pressure Lab": "evolution adaptation",
  "Allele Drift Lab": "evolution inheritance",
  "Light Bench": "optics reflection",
  "Eye Lab": "optics lenses light",
  "Colour Lab": "optics light",
  "Interference Lab": "optics light",
  "Circuit Lab": "electricity electrical",
  "Black Box Circuits": "electricity electrical voltage current",
  "Kirchhoff Checker": "electricity electrical",
  "Power Bill Lab": "electricity electrical",
  "Power Grid Lab": "electricity renewable energy",
  "Generator Lab": "electricity electromagnet magnets",
  "Transformer Lab": "electricity electromagnet induction",
  "Magnetic Forces Lab": "magnetism magnets",
  "Climate Lab": "global warming climate change",
  "Energy Budget Lab": "global warming climate change",
  "Carbon Cycle Lab": "global warming climate change",
  "Homeostasis Lab": "brain nerves nervous system reflexes hormones insulin diabetes coordination",
  "Disease Spread Simulator": "epidemic pandemic infectious virus vaccines",
  "Microbe Lab": "infectious disease epidemic",
  "Immune Response Lab": "vaccination infectious disease",
  "Breathing Lab": "respiratory system respiration body systems",
  "Circulation Lab": "circulatory system body systems heart",
  "Digestion Lab": "body systems gut stomach",
  "Nephron Lab": "body systems excretion",
  "Food Web Lab": "ecosystems ecology",
  "Foodweb Frenzy": "ecology food chains",
  "Biomes and Habitats Lab": "ecosystems ecology",
  "Dichotomous Key Lab": "classification living things",
  "Decay Lab": "radioactivity radioactive radiation half-life",
  "Half-life Lab": "radioactivity radioactive nuclear radiation",
  "Nuclear Energy Lab": "radioactivity fission fusion",
  "Photoelectric Lab": "quantum photons",
  "Energy Ladder Lab": "quantum photons spectra",
  "Collision Track": "newtons laws",
  "Push and Pull Lab": "newtons laws friction",
  "Connected Blocks Lab": "newtons laws friction",
  "Conservation of Mass Lab": "balancing equations chemical reactions",
  "Combustion Lab": "balancing equations chemical reactions",
  "Rates Lab": "chemical reactions reaction rate",
  "Collision Theory Lab": "chemical reactions rates of reaction",
  "Activity Series Lab": "chemical reactions redox metals electrochemistry",
  "Oxidation State Lab": "electrochemistry redox",
  "Galvanic Cell Builder": "electrochemistry battery batteries redox electricity",
  "Electron Configuration Lab": "quantum periodic table",
  "Atom and Crystal Lab": "atomic structure bonding periodic table",
  "Atomic Odyssey": "atomic structure atoms",
  "Shapes and Forces": "bonding vsepr",
  "Separation Lab": "filtration filtering evaporation mixtures",
  "Mass Spec Lab": "spectroscopy spectrometry",
  "NMR Lab": "spectroscopy",
  "Colourimetry and AAS Lab": "spectroscopy",
  "Reading Scales Lab": "measurement measuring",
  "Uncertainty Trainer": "measurement error",
  "Search and Rescue": "trigonometry pythagoras",
  "Balance Breaker": "algebra equations",
  "F(x) Apothecary": "algebra functions",
  "Zombies vs Equations": "algebra graphs gradient",
  "Graph Matcher": "motion speed",
  "Motion Graphs Lab": "speed kinematics",
  "Solar System Scale Walk": "planets space astronomy",
  "Sun, Earth and Moon Lab": "space astronomy solar system",
  "Star Life Lab": "space astronomy universe",
  "Star Lab": "space astronomy universe",
  "Spectrum Detective": "space astronomy universe stars",
  "Plate Boundary Lab": "volcanoes earthquakes tectonic plates",
  "Earthquake Lab": "seismic tectonic plates"
};
