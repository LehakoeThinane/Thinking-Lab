"use strict";

// ---------- CAPS Physical Sciences, Grades 10 to 12, for the new app only. Original content. ----------
// The shared CAPS-aligned set had Life Sciences but no Physical Sciences. One Physics and one Chemistry lesson per grade,
// each on a topic from that grade's CAPS content. Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const PS = { subject: "Physical Sciences", domain: "Inquiry and Systems Thinking" };
  const PHY = { ...PS, category: "Problem Solving" };
  const CHEM = { ...PS, category: "Inquiry and Exploration" };
  const caps = (grade, part, focus) => `CAPS Grade ${grade} Physical Sciences (${part}): ${focus}`;

  PLATFORM_UNITS.push(
  // ===================== GRADE 10 =====================
  { ...CHEM, id: "ps10-atom", grade: 10, title: "Inside the atom", topic: "Chemistry: The atom and atomic structure",
    caps: caps(10, "Chemistry: matter and materials", "the atom: protons, neutrons, electrons, atomic number and mass number"),
    intention: "Today I am working out the particles in an atom from its atomic number and mass number.", prompt: "What is everything made of?",
    lesson: [
      { h: "Three particles", say: "An atom has a tiny nucleus made of protons and neutrons. Electrons move around the nucleus. Protons are positive, electrons are negative and neutrons have no charge.", html: chainRow(["Proton: +", "Neutron: 0", "Electron: −"]) },
      { h: "Atomic number", say: "The atomic number, Z, is the number of protons. It tells you which element it is. In a neutral atom, the number of electrons equals the number of protons.", html: P("Z = protons = electrons (neutral atom)") },
      { h: "Mass number", say: "The mass number, A, is protons plus neutrons. So neutrons equal A minus Z.", html: P("Neutrons = A − Z") }
    ],
    example: { q: "Sodium has Z = 11 and A = 23. How many neutrons does it have?", steps: ["Neutrons = A − Z.", "23 − 11.", "12 neutrons."] },
    questions: [
      { type: "sort", q: "Match particles in carbon-12 to their counts.", items: ["Total nucleons", "Neutrons", "Protons"], bins: ["6", "12"], answer: [1, 0, 0], hints: ["Carbon has atomic number 6."], explain: "Total nucleons → 12. Neutrons → 6. Protons → 6." },
      { type: "sort", q: "Match oxygen isotopes to neutron counts.", items: ["Oxygen-17", "Oxygen-16", "Oxygen-18"], bins: ["8", "9", "10"], answer: [1, 0, 2], hints: ["Subtract the atomic number 8."], explain: "Oxygen-17 → 9. Oxygen-16 → 8. Oxygen-18 → 10." },
      { type: "mcq", q: "What does the atomic number tell you?", options: ["The number of protons", "The number of neutrons", "The mass of the atom", "The number of atoms"], answer: 0, hints: ["It identifies the element.", "Z counts one particle.", "Protons."], explain: "The atomic number is the number of protons." },
      { type: "sort", q: "Where is each particle found?", items: ["Proton", "Electron", "Neutron"], bins: ["In the nucleus", "Around the nucleus"], answer: [0, 1, 0], hints: ["The nucleus holds the heavy particles.", "One particle moves around it.", "Electrons are outside."], explain: "Protons and neutrons are in the nucleus; electrons are around it." },
      { type: "num", q: "Chlorine has Z = 17 and 18 neutrons. What is its mass number?", answer: "35", options: ["35", "17", "18", "1"], hints: ["A = protons + neutrons.", "17 + 18.", "35."], explain: "17 + 18 = 35." }
    ],
    reflect: R("The A − Z rule", "The particle chart", "The example"),
    parent: "Your child worked out the protons, neutrons and electrons in atoms.",
    teacher: "Shows using atomic number and mass number to find subatomic particles (CAPS Grade 10 Physical Sciences: the atom).",
    done: "Z is protons; A is protons plus neutrons; neutrons = A − Z." },

  { ...PHY, id: "ps10-motion", grade: 10, title: "Speed, velocity and acceleration", topic: "Physics: Motion in one dimension",
    caps: caps(10, "Physics: mechanics", "motion in one dimension: distance, displacement, speed, velocity and acceleration"),
    intention: "Today I am calculating speed, velocity and acceleration.", prompt: "Is a car going 60 km/h always going the same way?",
    lesson: [
      { h: "Distance and displacement", say: "Distance is how far you travel. Displacement is how far you are from where you started, in a straight line, with a direction. Distance is a scalar; displacement is a vector.", html: P("Walk 3 m east, then 3 m west: distance 6 m, displacement 0 m.") },
      { h: "Speed and velocity", say: "Average speed is distance divided by time. Velocity is displacement divided by time, so it has a direction.", html: P("v = Δx ÷ Δt") },
      { h: "Acceleration", say: "Acceleration is how fast velocity changes: change in velocity divided by time. It is measured in metres per second squared.", html: P("a = (v<sub>f</sub> − v<sub>i</sub>) ÷ Δt") }
    ],
    example: { q: "A taxi speeds up from 0 m/s to 20 m/s in 10 s. What is its acceleration?", steps: ["Change in velocity = 20 − 0 = 20 m/s.", "Divide by time: 20 ÷ 10.", "a = 2 m/s²."] },
    questions: [
      { type: "order", q: "Order speeds from lowest to highest.", items: ["10 m in 5 s", "10 m in 2 s", "10 m in 1 s"], orderLabel: "first to last", hints: ["Divide distance by time."], explain: "10 m in 5 s → 10 m in 2 s → 10 m in 1 s." },
      { type: "sort", q: "Match changes over 2 s to acceleration.", items: ["Gain 2 m·s⁻¹", "Gain 6 m·s⁻¹", "Gain 4 m·s⁻¹"], bins: ["2 m·s⁻²", "3 m·s⁻²", "1 m·s⁻²"], answer: [2, 1, 0], hints: ["Divide velocity change by two."], explain: "Gain 2 m·s⁻¹ → 1 m·s⁻². Gain 6 m·s⁻¹ → 3 m·s⁻². Gain 4 m·s⁻¹ → 2 m·s⁻²." },
      { type: "sort", q: "Group quantities.", items: ["Displacement", "Velocity", "Speed", "Distance"], bins: ["Scalar", "Vector"], answer: [1, 1, 0, 0], hints: ["A vector includes direction."], explain: "Displacement → Vector. Velocity → Vector. Speed → Scalar. Distance → Scalar." },
      { type: "num", q: "You walk 5 m north, then 5 m south. What is your displacement in metres?", answer: "0", options: ["0", "10", "5", "25"], hints: ["Where do you end up?", "Back where you started.", "0."], explain: "You end where you started, so the displacement is 0 m." },
      { type: "mcq", q: "What is the unit of acceleration?", options: ["m/s²", "m/s", "m", "s"], answer: 0, hints: ["It is velocity per second.", "m/s divided by s.", "m/s²."], explain: "Acceleration is measured in metres per second squared, m/s²." }
    ],
    reflect: R("The formulas", "Distance vs displacement", "The example"),
    parent: "Your child calculated speed, velocity and acceleration, and learned how distance and displacement differ.",
    teacher: "Shows distinguishing scalars and vectors and calculating average speed and acceleration (CAPS Grade 10 Physical Sciences: motion in one dimension).",
    done: "Velocity has direction; acceleration is change in velocity over time." },

  // ===================== GRADE 11 =====================
  { ...PHY, id: "ps11-newton", grade: 11, title: "Newton's second law", topic: "Physics: Newton's laws",
    caps: caps(11, "Physics: mechanics", "Newton's laws of motion, including F_net = ma"),
    intention: "Today I am using Fnet = ma to calculate force, mass and acceleration.", prompt: "Why is it harder to push a full trolley than an empty one?",
    lesson: [
      { h: "Net force", say: "The net force is the overall force on an object after all the forces are added, with their directions. If the forces balance, the net force is zero.", html: P("Net force = all forces added with direction") },
      { h: "The second law", say: "Newton's second law says that the acceleration of an object is directly proportional to the net force on it, and inversely proportional to its mass. We write it as F net equals m times a.", html: P("F<sub>net</sub> = m × a") },
      { h: "Using it", say: "Force is in newtons, mass in kilograms, acceleration in metres per second squared. Rearrange the formula to find what you need.", html: chainRow(["F = ma", "a = F ÷ m", "m = F ÷ a"]) }
    ],
    example: { q: "A net force of 30 N acts on a 6 kg box. What is its acceleration?", steps: ["a = F ÷ m.", "30 ÷ 6.", "a = 5 m/s²."] },
    questions: [
      { type: "sort", q: "Match net force for a 2 kg mass.", items: ["3 m·s⁻²", "5 m·s⁻²", "4 m·s⁻²"], bins: ["8 N", "10 N", "6 N"], answer: [2, 1, 0], hints: ["Multiply mass by acceleration."], explain: "3 m·s⁻² → 6 N. 5 m·s⁻² → 10 N. 4 m·s⁻² → 8 N." },
      { type: "sort", q: "Match acceleration under 20 N net force.", items: ["4 kg", "5 kg", "2 kg"], bins: ["5 m·s⁻²", "10 m·s⁻²", "4 m·s⁻²"], answer: [0, 2, 1], hints: ["Divide by mass."], explain: "4 kg → 5 m·s⁻². 5 kg → 4 m·s⁻². 2 kg → 10 m·s⁻²." },
      { type: "order", q: "Order masses by increasing acceleration under equal positive net forces.", items: ["10 kg", "5 kg", "1 kg"], orderLabel: "first to last", hints: ["Greater mass means less acceleration."], explain: "10 kg → 5 kg → 1 kg." },
      { type: "num", q: "Two people push a box: 40 N to the right and 10 N to the left. What is the net force in newtons?", answer: "30", options: ["30", "50", "10", "40"], hints: ["The forces are in opposite directions.", "Subtract.", "40 − 10."], explain: "40 N − 10 N = 30 N to the right." },
      { type: "mcq", q: "What is the unit of force?", options: ["Newton (N)", "Kilogram (kg)", "Joule (J)", "Watt (W)"], answer: 0, hints: ["It is named after the scientist.", "Isaac Newton.", "Newton."], explain: "Force is measured in newtons, N." }
    ],
    reflect: R("The formula triangle", "Net force", "The example"),
    parent: "Your child used Newton's second law to calculate forces and accelerations.",
    teacher: "Shows calculating net force and applying F_net = ma, including rearranging (CAPS Grade 11 Physical Sciences: Newton's laws).",
    done: "Fnet = ma: more force, more acceleration; more mass, less acceleration." },

  { ...CHEM, id: "ps11-imf", grade: 11, title: "Intermolecular forces", topic: "Chemistry: Intermolecular forces",
    caps: caps(11, "Chemistry: matter and materials", "intermolecular forces and their effect on boiling point and other physical properties"),
    intention: "Today I am using intermolecular forces to explain boiling points.", prompt: "Why does water boil at 100 °C but methane is a gas at room temperature?",
    lesson: [
      { h: "Between molecules", say: "Intermolecular forces are attractions between molecules. They are much weaker than the bonds inside a molecule.", html: P("Bonds hold atoms together; intermolecular forces hold molecules near each other.") },
      { h: "Kinds of forces", say: "From weakest to strongest: London forces act between all molecules; dipole-dipole forces act between polar molecules; hydrogen bonds act when hydrogen is bonded to nitrogen, oxygen or fluorine.", html: chainRow(["London", "Dipole-dipole", "Hydrogen bonds"]) },
      { h: "Effect on boiling point", say: "To boil a liquid, you must overcome the intermolecular forces. Stronger forces mean more energy is needed, so the boiling point is higher.", html: P("Stronger forces → higher boiling point") }
    ],
    example: { q: "Why does water have a high boiling point for such a small molecule?", steps: ["Water has hydrogen bonded to oxygen.", "So water molecules form hydrogen bonds.", "These strong forces need a lot of energy to overcome."] },
    questions: [
      { type: "sort", q: "Group pure substances by hydrogen bonding between molecules.", items: ["CH₄", "NH₃", "H₂O"], bins: ["Present", "Absent"], answer: [1, 0, 0], hints: ["Look for H bonded to N, O or F."], explain: "CH₄ → Absent. NH₃ → Present. H₂O → Present." },
      { type: "mcq", q: "Stronger intermolecular forces give a…", options: ["higher boiling point", "lower boiling point", "lower melting point", "smaller molecule"], answer: 0, hints: ["More energy is needed to separate molecules.", "So you must heat it more.", "Higher boiling point."], explain: "Stronger forces need more energy to overcome, so the boiling point is higher." },
      { type: "mcq", q: "Which molecule can form hydrogen bonds?", options: ["H₂O", "CH₄", "CO₂", "Cl₂"], answer: 0, hints: ["H must be bonded to N, O or F.", "Look for O–H.", "Water."], explain: "Water has H bonded to O, so it forms hydrogen bonds." },
      { type: "order", q: "Order these forces from weakest to strongest.", items: ["London forces", "Dipole-dipole forces", "Hydrogen bonds"], orderLabel: "weakest to strongest", hints: ["London forces act between all molecules.", "Hydrogen bonds are a strong special case.", "Dipole-dipole is in between."], explain: "London, then dipole-dipole, then hydrogen bonds." }
    ],
    reflect: R("The strength order", "Linking to boiling point", "The water example"),
    parent: "Your child learned how the forces between molecules explain why substances boil at different temperatures.",
    teacher: "Shows ranking intermolecular forces and relating their strength to boiling point (CAPS Grade 11 Physical Sciences: intermolecular forces).",
    done: "Stronger forces between molecules mean a higher boiling point." },

  // ===================== GRADE 12 =====================
  { ...PHY, id: "ps12-momentum", grade: 12, title: "Momentum and impulse", topic: "Physics: Momentum and impulse",
    caps: caps(12, "Physics: mechanics", "momentum, impulse and the conservation of linear momentum"),
    intention: "Today I am calculating momentum and using impulse to explain safety features.", prompt: "Why do airbags make a crash safer?",
    lesson: [
      { h: "Momentum", say: "Momentum is mass times velocity. It is a vector, so it has a direction. Its unit is kilogram metres per second.", html: P("p = m × v") },
      { h: "Impulse", say: "Impulse is the net force times the time it acts. It equals the change in momentum.", html: P("F<sub>net</sub> × Δt = Δp") },
      { h: "Safety", say: "In a crash, your momentum must change to zero. Airbags and crumple zones make the collision time longer, so the force on you is smaller.", html: P("Same change in momentum, longer time → smaller force") }
    ],
    example: { q: "A 1 000 kg car moves at 20 m/s. What is its momentum?", steps: ["p = m × v.", "1 000 × 20.", "p = 20 000 kg·m/s."] },
    questions: [
      { type: "sort", q: "Match mass and velocity to momentum in kg·m·s⁻¹.", items: ["2 kg at 10 m·s⁻¹", "5 kg at 4 m·s⁻¹", "3 kg at 5 m·s⁻¹"], bins: ["20", "15"], answer: [0, 0, 1], hints: ["Multiply mass by velocity."], explain: "2 kg at 10 m·s⁻¹ → 20. 5 kg at 4 m·s⁻¹ → 20. 3 kg at 5 m·s⁻¹ → 15." },
      { type: "sort", q: "Match impulse for a constant force of 50 N.", items: ["3 s", "2 s", "1 s"], bins: ["100 N·s", "50 N·s", "150 N·s"], answer: [2, 0, 1], hints: ["Multiply by duration."], explain: "3 s → 150 N·s. 2 s → 100 N·s. 1 s → 50 N·s." },
      { type: "mcq", q: "Why do airbags reduce injury?", options: ["They increase the time of the collision, so the force is smaller", "They increase your momentum", "They stop the car moving", "They make the car heavier"], answer: 0, hints: ["Impulse = F × Δt.", "The change in momentum is the same.", "Longer time, smaller force."], explain: "A longer stopping time means a smaller force for the same change in momentum." },
      { type: "mcq", q: "Momentum is a vector. This means it has…", options: ["size and direction", "size only", "direction only", "no unit"], answer: 0, hints: ["Vectors point somewhere.", "Like velocity.", "Size and direction."], explain: "A vector has both size and direction." }
    ],
    reflect: R("The formulas", "The safety idea", "The example"),
    parent: "Your child learned about momentum and impulse, and why airbags and seatbelts save lives.",
    teacher: "Shows calculating momentum and impulse and explaining safety features using F_net Δt = Δp (CAPS Grade 12 Physical Sciences: momentum and impulse).",
    done: "p = mv; impulse = FΔt = Δp; a longer time means a smaller force." },

  { ...CHEM, id: "ps12-rates", grade: 12, title: "Rates of reaction", topic: "Chemistry: Rates of reaction",
    caps: caps(12, "Chemistry: chemical change", "rates of reaction and the factors that affect them, explained by collision theory"),
    intention: "Today I am using collision theory to explain what makes reactions faster.", prompt: "Why does food go off more slowly in the fridge?",
    lesson: [
      { h: "Collision theory", say: "For a reaction to happen, particles must collide with enough energy, called the activation energy, and in the right orientation.", html: P("Effective collisions → reaction") },
      { h: "Factors", say: "Four factors change the rate: concentration, temperature, surface area and a catalyst. Each one changes how often particles collide effectively.", html: chainRow(["Concentration", "Temperature", "Surface area", "Catalyst"]) },
      { h: "Why they work", say: "Higher concentration and bigger surface area mean more collisions. Higher temperature gives more particles enough energy. A catalyst lowers the activation energy.", html: P("More effective collisions per second → faster rate") }
    ],
    example: { q: "Why does powdered sugar dissolve faster than a sugar cube?", steps: ["Powder has a much bigger surface area.", "More particles are exposed to the water.", "More collisions happen per second, so it is faster."] },
    questions: [
      { type: "sort", q: "Group effects of raising temperature at constant activation energy.", items: ["Average kinetic energy", "Activation energy", "Fraction above barrier"], bins: ["Increases", "Unchanged"], answer: [0, 1, 0], hints: ["Separate particle energies from the barrier."], explain: "Average kinetic energy → Increases. Activation energy → Unchanged. Fraction above barrier → Increases." },
      { type: "mcq", q: "What does a catalyst do?", options: ["Lowers the activation energy", "Gets used up", "Raises the temperature", "Adds more reactants"], answer: 0, hints: ["It isn't used up.", "It provides an easier path.", "Lower activation energy."], explain: "A catalyst gives a path with a lower activation energy." },
      { type: "sort", q: "Which changes make a reaction faster, and which make it slower?", items: ["Heating it", "Cooling it", "Crushing a solid into powder", "Diluting a solution"], bins: ["Faster", "Slower"], answer: [0, 1, 0, 1], hints: ["Heat and powder increase collisions.", "Cooling and diluting reduce them.", "Heating and crushing are faster."], explain: "Heating and crushing speed it up; cooling and diluting slow it down." },
      { type: "mcq", q: "Why does food go off more slowly in the fridge?", options: ["Lower temperature slows the reactions", "The fridge adds a catalyst", "The light is off", "Food gets heavier"], answer: 0, hints: ["Spoiling is a set of reactions.", "The fridge is cold.", "Lower temperature, slower rate."], explain: "At lower temperatures, reactions that spoil food happen more slowly." }
    ],
    reflect: R("Collision theory", "The four factors", "The example"),
    parent: "Your child learned what makes chemical reactions faster or slower. Spot examples in your kitchen.",
    teacher: "Shows explaining the effect of concentration, temperature, surface area and catalysts on reaction rate using collision theory (CAPS Grade 12 Physical Sciences).",
    done: "More effective collisions mean a faster reaction." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "ps10-atom": w(["⚛️", "Atom", "the smallest part of an element"], ["➕", "Proton", "a positive particle in the nucleus"], ["➖", "Electron", "a negative particle that moves around the nucleus"]),
    "ps10-motion": w(["📏", "Displacement", "how far you are from the start, in a straight line, with a direction"], ["🏎️", "Velocity", "speed in a certain direction"], ["🚀", "Acceleration", "how quickly velocity changes"]),
    "ps11-newton": w(["💪", "Force", "a push or a pull"], ["⚖️", "Net force", "all the forces added together, with their directions"], ["🧱", "Mass", "how much matter something has, in kilograms"]),
    "ps11-imf": w(["🧲", "Intermolecular force", "an attraction between molecules"], ["♨️", "Boiling point", "the temperature at which a liquid turns into a gas"], ["💧", "Hydrogen bond", "a strong attraction between molecules like water"]),
    "ps12-momentum": w(["🎳", "Momentum", "mass times velocity"], ["💥", "Impulse", "force times the time it acts"], ["🛡️", "Airbag", "a cushion that fills with air in a crash"]),
    "ps12-rates": w(["⏱️", "Rate", "how fast something happens"], ["🎯", "Collision", "when particles hit each other"], ["🪄", "Catalyst", "a substance that speeds up a reaction without being used up"])
  });
}
