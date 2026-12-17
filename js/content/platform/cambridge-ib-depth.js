"use strict";

// ---------- More Cambridge Primary and IB lessons, for the new app only. Original content. ----------
// Cambridge Primary Stages 1 to 6: a second lesson in English, Mathematics and Science at every stage, on another strand
// of the curriculum framework. IB PYP: Science for Grades 1 to 3, which had none. IB DP: Group 3 (Economics, History) and
// Group 6 (Visual Arts). Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const CAM = { curriculum: "Cambridge" };
  const M = { ...CAM, subject: "Mathematics", domain: "Logical and Analytical Thinking" };
  const E = { ...CAM, subject: "English", domain: "Communication and Expression" };
  const S = { ...CAM, subject: "Science", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration" };
  const cm = (stage, focus) => `Cambridge Primary Mathematics (0096), Stage ${stage}: ${focus}`;
  const ce = (stage, focus) => `Cambridge Primary English (0058), Stage ${stage}: ${focus}`;
  const cs = (stage, focus) => `Cambridge Primary Science (0097), Stage ${stage}: ${focus}`;
  const IB = { curriculum: "IB" };
  const PS = { ...IB, subject: "Science", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration" };
  const pyp = (focus, theme) => `IB PYP Science, transdisciplinary theme '${theme}': ${focus}`;
  const dp = (subject, focus) => `IB Diploma Programme ${subject}: ${focus}`;
  const IDEA = (idea, concept, profile) => ({ h: "Central idea", say: `Central idea: ${idea} Key concept: ${concept}. Today we are ${profile.toLowerCase()}.`,
    html: P(`<b>Central idea:</b> ${idea}`) + P(`Key concept: <b>${concept}</b> · Learner profile: <b>${profile}</b>`) });
  const BIG = t => `<p style="font-size:2rem;margin:0">${t}</p>`;
  const TXT = (title, body) => `<div class="passage-text"><p><b>${title}</b> <span class="muted">(a 2to.iQ text)</span></p>${body}</div>`;

  const petGraph = `<div role="img" aria-label="Pet votes. Dog has four blocks, cat has three and fish has two.">
    <div><span style="display:inline-block;width:4em">Dog</span> ■ ■ ■ ■</div>
    <div><span style="display:inline-block;width:4em">Cat</span> ■ ■ ■</div>
    <div><span style="display:inline-block;width:4em">Fish</span> ■ ■</div>
  </div>`;

  PLATFORM_UNITS.push(
  // ===================== CAMBRIDGE STAGE 1 =====================
  { ...M, id: "camp1-position", grade: 1, title: "Where is it?", topic: "Geometry: position and direction", category: "Pattern Thinking",
    caps: cm(1, "Geometry and measure: describe position using words such as above, below, next to, in front of and behind"),
    intention: "Today I am using position words to say where things are.", prompt: "Where is your bag right now?",
    lesson: [
      { h: "Position words", say: "Position words tell us where something is: on, under, next to, in front of and behind.", html: chainRow(["on", "under", "next to", "in front of", "behind"]) },
      { h: "Look", say: "The cat is on the box. The ball is under the table.", html: BIG("🐱📦 · ⚽ under 🪑") },
      { h: "Say it", say: "Use a whole sentence: The cup is next to the plate.", html: P("The cup is <b>next to</b> the plate.") }
    ],
    example: { q: "The dog is in the kennel. Where is the dog?", steps: ["Look at the dog.", "It is inside the kennel.", "The dog is in the kennel."] },
    questions: [
      { type: "sort", q: "Where is each thing compared with the top of the tree?", items: ["Bird high over the top", "Roots in the ground", "Kite higher than the top"], bins: ["Below", "Above"], answer: [1, 0, 1], hints: ["Compare each thing with the top of the tree."], explain: "The bird and kite are above the top of the tree. The roots are below it." },
      { type: "order", q: "The line starts with a dog. The cat is behind the dog. The duck is behind the cat. Build the line.", items: ["Dog", "Cat", "Duck"], orderLabel: "first to last", hints: ["Find the animal in front first."], explain: "The cat stands between the dog and the duck." },
      { type: "mcq", q: "Your shoes are on the floor, below the bed. They are ___ the bed.", options: ["under", "on", "above", "inside"], answer: 0, hints: ["Below means lower.", "Beneath it.", "Under."], explain: "Below the bed means under it." }
    ],
    reflect: R("The position words", "The pictures", "Saying sentences"),
    parent: "Play 'Where is it?' at home using on, under, next to, in front of and behind.",
    teacher: "Shows using positional language to describe location (Cambridge Primary Mathematics Stage 1: position and direction).",
    done: "Use position words like on, under and behind to say where things are." },

  { ...E, id: "camp1-retell", grade: 1, title: "Retelling a story", topic: "Speaking and listening: retelling", category: "Communication",
    caps: ce(1, "Speaking and listening: listen to a story and retell the main events in order"),
    intention: "Today I am retelling a story in order.", prompt: "What is your favourite story?",
    lesson: [
      { h: "Listen", say: "Listen to this story. Tumi planted a seed. She watered it every day. One morning, a green shoot came up. Tumi smiled.", html: TXT("Tumi's seed", "<p>Tumi planted a seed. She watered it every day. One morning, a green shoot came up. Tumi smiled.</p>") },
      { h: "Beginning, middle, end", say: "A story has a beginning, a middle and an end.", html: chainRow(["Beginning: planted", "Middle: watered", "End: shoot came up"]) },
      { h: "Retell it", say: "Use first, then and at the end to retell it.", html: P("First… Then… At the end…") }
    ],
    example: { q: "Retell Tumi's story in three parts.", steps: ["First, Tumi planted a seed.", "Then she watered it every day.", "At the end, a shoot came up."] },
    questions: [
      { type: "order", q: "Put the story in order.", items: ["Tumi planted a seed", "She watered it every day", "A green shoot came up"], orderLabel: "first to last", hints: ["What happened first?", "Then she looked after it.", "The shoot came last."], explain: "Planted, watered, shoot came up." },
      { type: "mcq", q: "How did Tumi feel at the end?", options: ["Happy", "Angry", "Scared", "Sleepy"], answer: 0, hints: ["What did she do?", "She smiled.", "Happy."], explain: "She smiled, so she felt happy." },
      { type: "order", q: "Put the story words in the order you would use them.", items: ["First", "Then", "At the end"], orderLabel: "first to last", hints: ["Start with the word that introduces the beginning."], explain: "First starts the story. Then links the next event. At the end tells how it finishes." }
    ],
    reflect: R("Listening", "Beginning, middle, end", "Using order words"),
    parent: "After a bedtime story, ask your child to retell it with first, then and at the end.",
    teacher: "Shows recalling and sequencing the main events of a heard story (Cambridge Primary English Stage 1: speaking and listening).",
    done: "First, then, at the end." },

  { ...S, id: "camp1-senses", grade: 1, title: "My five senses", topic: "Biology: humans and the senses",
    caps: cs(1, "Biology: identify the senses and the body parts linked to them"),
    intention: "Today I am matching each sense to the part of my body that uses it.", prompt: "How do you know a cake is in the oven before you see it?",
    lesson: [
      { h: "Five senses", say: "We have five senses: sight, hearing, smell, taste and touch.", html: BIG("👀 👂 👃 👅 ✋") },
      { h: "Body parts", say: "We see with our eyes, hear with our ears, smell with our nose, taste with our tongue and feel with our skin.", html: P("eyes · ears · nose · tongue · skin") },
      { h: "Senses keep us safe", say: "Smelling smoke or hearing a car helps keep us safe.", html: BIG("🔥👃 · 🚗👂") }
    ],
    example: { q: "Which sense tells you a cake is baking before you see it?", steps: ["You can't see it yet.", "You notice a lovely smell.", "Smell, using your nose."] },
    questions: [
      { type: "sort", q: "Match each job to a body part.", items: ["Hear a bell", "See a bird", "See a rainbow", "Hear a drum"], bins: ["Eyes", "Ears"], answer: [1, 0, 0, 1], hints: ["Which jobs use sound?"], explain: "Eyes see the bird and rainbow. Ears hear the bell and drum." },
      { type: "sort", q: "Match each clue to a sense.", items: ["Cold ice in your hand", "Sweet mango on your tongue", "Soft cloth on your arm", "Salty soup on your tongue"], bins: ["Touch", "Taste"], answer: [0, 1, 0, 1], hints: ["Which clues come from your skin?"], explain: "Skin feels the cold and the softness. Your tongue tastes sweet and salty." },
      { type: "num", q: "How many senses do we have?", answer: "5", options: ["5", "3", "2", "10"], hints: ["Count them: sight, hearing…", "…smell, taste, touch.", "5."], explain: "We have 5 senses." }
    ],
    reflect: R("The five senses", "Matching body parts", "Staying safe"),
    parent: "Play a senses game: guess foods by smell or objects by touch with eyes closed.",
    teacher: "Shows naming the five senses and linking each to a body part (Cambridge Primary Science Stage 1: biology).",
    done: "Eyes see, ears hear, nose smells, tongue tastes, skin feels." },

  // ===================== CAMBRIDGE STAGE 2 =====================
  { ...M, id: "camp2-block-graph", grade: 2, title: "Block graphs", topic: "Statistics: tally charts and block graphs", category: "Pattern Thinking",
    caps: cm(2, "Statistics and probability: collect data in a tally chart and show it in a block graph"),
    intention: "Today I am reading and making a block graph.", prompt: "How could you show which pet your class likes best?",
    lesson: [
      { h: "Collect", say: "Ask a question and record answers with tally marks.", html: P("Dog |||| · Cat ||| · Fish ||") },
      { h: "Block graph", say: "In a block graph, each block stands for one answer. Use one row for each pet.", html: petGraph },
      { h: "Read it", say: "The longest row shows the most popular pet. Compare rows to see the difference.", html: P("Dog 4 · Cat 3 · Fish 2") }
    ],
    example: { q: "Dog 4, fish 2. How many more chose dog?", steps: ["Dog has 4 blocks.", "Fish has 2 blocks.", "4 − 2 = 2 more."] },
    questions: [
      { type: "order", q: "Each block is one vote. Put the pets in order from fewest votes to most.", html: petGraph, items: ["Fish", "Cat", "Dog"], orderLabel: "first to last", hints: ["Count the blocks beside each pet."], explain: "Fish has two votes, cat has three and dog has four." },
      { type: "sort", q: "Match each pet to the number of votes in the graph.", html: petGraph, items: ["Dog", "Fish", "Cat"], bins: ["3", "4", "2"], answer: [1, 2, 0], hints: ["Count each row once. Each block stands for one child."], explain: "Four chose dog, two chose fish and three chose cat." },
      { type: "num", q: "How many children were asked altogether?", html: petGraph, answer: "9", options: ["9", "4", "8", "10"], hints: ["Add all the rows.", "4 + 3 + 2.", "9."], explain: "4 + 3 + 2 = 9 children." }
    ],
    reflect: R("Tally first", "Counting blocks", "Comparing rows"),
    parent: "Make a block graph of family members' favourite fruits with blocks or paper squares.",
    teacher: "Shows recording data with tallies and interpreting block graphs (Cambridge Primary Mathematics Stage 2: statistics).",
    done: "Each block stands for one vote. The longest row shows the most popular pet." },

  { ...E, id: "camp2-characters", grade: 2, title: "Characters in stories", topic: "Reading: characters", category: "Communication",
    caps: ce(2, "Reading: identify characters and describe them using evidence from the text"),
    intention: "Today I am describing a character using clues from the story.", prompt: "Who is your favourite character in a story?",
    lesson: [
      { h: "Characters", say: "Characters are the people or animals in a story.", html: BIG("🐢 🐇") },
      { h: "Clues", say: "The story gives clues about what a character is like, from what they say and do.", html: TXT("Tortoise and Hare", "<p>Hare laughed at Tortoise. “You're so slow!” he said. Tortoise said nothing. He just kept walking, step by step, all day long.</p>") },
      { h: "Describe", say: "Hare is rude and boastful. Tortoise is patient and determined.", html: P("Hare: rude · Tortoise: patient") }
    ],
    example: { q: "What clue shows Tortoise is patient?", steps: ["Find what Tortoise does.", "He kept walking, step by step, all day.", "He doesn't give up: he is patient."] },
    questions: [
      { type: "sort", q: "Match each clue to the character in the story.", items: ["Laughed at the other animal", "Kept walking", "Said nothing", "Called the other animal slow"], bins: ["Tortoise", "Hare"], answer: [1, 0, 0, 1], hints: ["Which animal spoke? Which kept going?"], explain: "Hare laughed and spoke. Tortoise stayed quiet and kept walking." },
      { type: "mcq", q: "Which word describes Hare?", options: ["Rude", "Kind", "Shy", "Patient"], answer: 0, hints: ["He laughed at Tortoise.", "That isn't nice.", "Rude."], explain: "Laughing at Tortoise is rude." },
      { type: "order", q: "Put the events in order. Start with Hare laughing.", items: ["Hare laughed", "Hare said “You’re so slow!”", "Tortoise kept walking all day"], orderLabel: "first to last", hints: ["Think about how Tortoise responded to the words."], explain: "Tortoise kept going after Hare laughed. That shows determination." }
    ],
    reflect: R("Finding clues", "Describing words", "The story"),
    parent: "When you read together, ask: what is this character like, and how do you know?",
    teacher: "Shows describing characters using evidence from actions and speech (Cambridge Primary English Stage 2: reading).",
    done: "Use what characters say and do as clues." },

  { ...S, id: "camp2-habitats", grade: 2, title: "Habitats", topic: "Biology: habitats",
    caps: cs(2, "Biology: identify habitats and explain how they meet the needs of the plants and animals living there"),
    intention: "Today I am matching animals to their habitats.", prompt: "Where would a fish live?",
    lesson: [
      { h: "A habitat", say: "A habitat is the place where a plant or animal lives. It gives them food, water and shelter.", html: chainRow(["Food", "Water", "Shelter"]) },
      { h: "Different habitats", say: "Fish live in water. Camels live in deserts. Monkeys live in forests.", html: BIG("🐟🌊 · 🐪🏜️ · 🐒🌳") },
      { h: "Suited to it", say: "Animals have features that suit their habitat. A fish has gills to breathe in water.", html: P("Fish: gills and fins for water.") }
    ],
    example: { q: "Why does a camel suit the desert?", steps: ["The desert is hot and dry.", "A camel can go a long time without water.", "So it is suited to the desert."] },
    questions: [
      { type: "mcq", q: "What is a habitat?", options: ["The place where an animal or plant lives", "A kind of food", "A baby animal", "A type of weather"], answer: 0, hints: ["It's a home.", "It gives food and shelter.", "Where it lives."], explain: "A habitat is where a plant or animal lives." },
      { type: "sort", q: "Match each animal to its habitat.", items: ["Fish", "Camel", "Whale", "Scorpion"], bins: ["Water", "Desert"], answer: [0, 1, 0, 1], hints: ["Which ones swim?", "Which ones live where it's dry?", "Fish and whales swim."], explain: "Fish and whales live in water; camels and scorpions live in deserts." },
      { type: "sort", q: "Match each thing a habitat gives a bird to the need it meets.", items: ["Seeds to eat", "A place to hide", "A pool to drink from"], bins: ["Shelter", "Water", "Food"], answer: [2, 0, 1], hints: ["Which one helps a thirsty bird?"], explain: "Seeds provide food. A hiding place gives shelter and a pool provides water." }
    ],
    reflect: R("Food, water, shelter", "Matching animals", "Special features"),
    parent: "Look for habitats in your garden or park: under stones, in trees, near water.",
    teacher: "Shows identifying habitats and explaining how they meet living things' needs (Cambridge Primary Science Stage 2: biology).",
    done: "A habitat gives food, water and shelter, and animals suit their habitats." },

  // ===================== CAMBRIDGE STAGE 3 =====================
  { ...M, id: "camp3-fractions", grade: 3, title: "Halves and quarters", topic: "Number: fractions", category: "Problem Solving",
    caps: cm(3, "Number: understand and find halves and quarters of shapes and small quantities"),
    intention: "Today I am finding halves and quarters.", prompt: "How would you share a pizza fairly between four people?",
    lesson: [
      { h: "Equal parts", say: "A fraction is an equal part of a whole. A half is one of two equal parts. A quarter is one of four equal parts.", html: P("½ = 1 of 2 equal parts · ¼ = 1 of 4 equal parts") },
      { h: "Of a number", say: "To find a half of 8, share 8 into 2 equal groups: 4. To find a quarter of 8, share into 4 groups: 2.", html: P("½ of 8 = 4 · ¼ of 8 = 2") },
      { h: "Equal matters", say: "Parts must be equal. Cutting a pizza into one big and one small piece isn't halves.", html: P("Equal parts only!") }
    ],
    example: { q: "What is a quarter of 12?", steps: ["Share 12 into 4 equal groups.", "12 ÷ 4.", "3."] },
    questions: [
      { type: "sort", q: "Find half of each number.", items: ["10", "16", "12"], bins: ["6", "5", "8"], answer: [1, 2, 0], hints: ["Double a possible answer to see where it belongs."], explain: "Two fives make 10, two eights make 16 and two sixes make 12." },
      { type: "sort", q: "Find one quarter of each number.", items: ["16", "8", "12"], bins: ["2", "3", "4"], answer: [2, 0, 1], hints: ["Split each number into four equal groups."], explain: "Four fours make 16. A quarter of eight is two and a quarter of 12 is three." },
      { type: "mcq", q: "How many quarters make a whole?", options: ["4", "2", "3", "1"], answer: 0, hints: ["Quarters are 4 equal parts.", "All four together.", "4."], explain: "4 quarters make 1 whole." }
    ],
    reflect: R("Equal parts", "Sharing into groups", "The pizza idea"),
    parent: "Share snacks into halves and quarters together, checking the parts are equal.",
    teacher: "Shows finding halves and quarters of shapes and quantities, recognising equal parts (Cambridge Primary Mathematics Stage 3).",
    done: "Halves are 2 equal parts; quarters are 4 equal parts." },

  { ...E, id: "camp3-instructions", grade: 3, title: "Writing instructions", topic: "Writing: instructions", category: "Planning and Organisation",
    caps: ce(3, "Writing: write instructions with a goal, a list of equipment, numbered steps and command verbs"),
    intention: "Today I am writing clear instructions.", prompt: "How would you teach a friend to make a sandwich?",
    lesson: [
      { h: "The parts", say: "Instructions have a title saying the goal, a list of what you need, and numbered steps in order.", html: chainRow(["Goal", "You will need", "Numbered steps"]) },
      { h: "Command verbs", say: "Each step starts with a command verb that tells you what to do: cut, mix, pour, place.", html: P("<b>Cut</b> the bread. <b>Spread</b> the butter.") },
      { h: "Clear and short", say: "Keep each step short and in the right order.", html: TXT("How to plant a seed", "<p>You will need: a pot, soil, a seed, water.<br>1. <b>Fill</b> the pot with soil.<br>2. <b>Push</b> the seed into the soil.<br>3. <b>Water</b> it gently.</p>") }
    ],
    example: { q: "Turn 'You should maybe put water in the cup' into a command.", steps: ["Start with the verb.", "Remove extra words.", "Pour water into the cup."] },
    questions: [
      { type: "sort", q: "Sort words from a planting guide. Which tell you what to do and which name things?", items: ["Mix", "Seed", "Pot", "Pour"], bins: ["Things", "Commands"], answer: [1, 0, 0, 1], hints: ["Imagine the first word of a step telling you what to do."], explain: "Mix and pour are commands. Seed and pot name things in the guide." },
      { type: "order", q: "Put the seed instructions in order.", items: ["Fill the pot with soil", "Push the seed into the soil", "Water it gently"], orderLabel: "first to last", hints: ["Soil comes first.", "Then the seed.", "Water last."], explain: "Fill, push, water." },
      { type: "mcq", q: "Why are instruction steps numbered?", options: ["To show the order", "To look pretty", "To make them longer", "Because of maths"], answer: 0, hints: ["Order matters.", "Do step 1, then step 2.", "To show order."], explain: "Numbers show the order to follow." }
    ],
    reflect: R("The parts of instructions", "Command verbs", "Numbering"),
    parent: "Ask your child to write instructions for a simple task, then follow them exactly.",
    teacher: "Shows writing procedural text with equipment list, numbered steps and imperative verbs (Cambridge Primary English Stage 3: writing).",
    done: "Goal, what you need, numbered steps that start with command verbs." },

  { ...S, id: "camp3-plant-needs", grade: 3, title: "What plants need", topic: "Biology: plants",
    caps: cs(3, "Biology: investigate how plants need water, light and a suitable temperature to grow well"),
    intention: "Today I am finding out what plants need to grow well.", prompt: "What would happen to a plant kept in a dark cupboard?",
    lesson: [
      { h: "Plant needs", say: "Plants need water, light, air and a suitable temperature to grow well.", html: chainRow(["Water", "Light", "Air", "Warmth"]) },
      { h: "A fair test", say: "Grow two similar plants. Give one light and keep one in the dark. Keep everything else the same.", html: P("Change only one thing: light.") },
      { h: "Results", say: "The plant in the dark grows pale and weak. The plant in the light grows green and strong.", html: P("Light → green and healthy") }
    ],
    example: { q: "A plant's leaves droop. What might it need?", steps: ["Drooping leaves often mean thirst.", "Check the soil: is it dry?", "It probably needs water."] },
    questions: [
      { type: "order", q: "Order the steps of a test about light.", items: ["Choose two similar seedlings", "Put one in light and one in darkness", "Wait one week", "Compare the leaves"], orderLabel: "first to last", hints: ["Choose the plants before changing the light."], explain: "After the same amount of time, compare the leaves of the two seedlings." },
      { type: "sort", q: "Sort the parts of a fair test about light.", items: ["Amount of water", "Amount of light", "Type of plant", "Size of pot"], bins: ["Change", "Keep the same"], answer: [1, 0, 1, 1], hints: ["Change only the thing you are investigating."], explain: "Change the light. Use the same type of plant, pot size and amount of water." },
      { type: "mcq", q: "Which is NOT something a plant needs to grow?", options: ["Music", "Water", "Light", "Air"], answer: 0, hints: ["Three are real needs.", "One is just for fun.", "Music."], explain: "Plants need water, light and air, not music." }
    ],
    reflect: R("The four needs", "The fair test", "The results"),
    parent: "Do the light test at home with two seedlings: one on a sunny windowsill and one in a cupboard.",
    teacher: "Shows identifying plants' needs and planning a fair test changing one variable (Cambridge Primary Science Stage 3: biology).",
    done: "Plants need water, light, air and warmth; test one thing at a time." },

  // ===================== CAMBRIDGE STAGE 4 =====================
  { ...M, id: "camp4-perimeter", grade: 4, title: "Perimeter", topic: "Geometry and measure: perimeter", category: "Problem Solving",
    caps: cm(4, "Geometry and measure: draw rectangles and measure and calculate their perimeter"),
    intention: "Today I am calculating the perimeter of rectangles.", prompt: "How long is a walk all the way around a sports field?",
    lesson: [
      { h: "What perimeter is", say: "Perimeter is the total distance around the outside of a shape.", html: P("Walk all the way around the edge.") },
      { h: "Rectangles", say: "A rectangle has two pairs of equal sides. Add the length and width, then double it.", html: P("Perimeter = 2 × (length + width)") },
      { h: "Units", say: "Perimeter is a length, so it's measured in centimetres or metres.", html: P("cm, m") }
    ],
    example: { q: "A rectangle is 7 cm by 3 cm. Find its perimeter.", steps: ["7 + 3 = 10.", "Double it: 2 × 10.", "20 cm."] },
    questions: [
      { type: "order", q: "Order the rectangles by perimeter, shortest first. All sides are in metres.", items: ["2 by 3", "2 by 5", "3 by 5", "4 by 6"], orderLabel: "first to last", hints: ["Add the length and width and double the result."], explain: "The perimeters are 10, 14, 16 and 20 metres." },
      { type: "sort", q: "Match each square to its perimeter.", items: ["Side 6 cm", "Side 4 cm", "Side 5 cm"], bins: ["20 cm", "24 cm", "16 cm"], answer: [1, 2, 0], hints: ["A square has four equal sides."], explain: "Multiply each side by four to get 24 cm, 16 cm and 20 cm respectively." },
      { type: "mcq", q: "Which unit could you use for perimeter?", options: ["Metres", "Litres", "Kilograms", "Seconds"], answer: 0, hints: ["Perimeter is a length.", "Length is measured in…", "Metres."], explain: "Perimeter is a length, measured in metres or centimetres." }
    ],
    reflect: R("Adding then doubling", "Squares", "The example"),
    parent: "Measure the perimeter of a table or rug at home together.",
    teacher: "Shows calculating the perimeter of rectangles and squares (Cambridge Primary Mathematics Stage 4: geometry and measure).",
    done: "Perimeter = 2 × (length + width)." },

  { ...E, id: "camp4-poetry", grade: 4, title: "Reading a poem", topic: "Reading: poetry and imagery", category: "Communication",
    caps: ce(4, "Reading: explore how poets use imagery, rhythm and sound effects"),
    intention: "Today I am finding images and sound effects in a poem.", prompt: "What makes a poem different from a story?",
    lesson: [
      { h: "Read the poem", say: "Listen to this poem about a storm.", html: TXT("Storm", "<p>The sky growls like a hungry lion,<br>the rain drums, drums, drums on the roof,<br>and lightning cracks the night in two.</p>") },
      { h: "Imagery", say: "Imagery helps us picture things. 'The sky growls like a hungry lion' is a simile: it compares the thunder to a lion.", html: P("Simile: compares using 'like' or 'as'.") },
      { h: "Sound effects", say: "'Drums, drums, drums' repeats a word to copy the sound of rain. 'Cracks' sounds sharp, like lightning.", html: P("Repetition and sharp words create sound.") }
    ],
    example: { q: "Why compare the sky to a hungry lion?", steps: ["Lions roar loudly.", "A hungry lion is fierce.", "It makes the thunder sound loud and scary."] },
    questions: [
      { type: "sort", q: "Sort the lines by how they describe a storm.", items: ["The sky growls like a lion", "The rain falls", "The wind blows", "Clouds drift like ships"], bins: ["Literal description", "Simile"], answer: [1, 0, 0, 1], hints: ["Look for a comparison using like."], explain: "The lion and ship comparisons are similes. The other lines describe events directly." },
      { type: "mcq", q: "Why does the poet repeat 'drums'?", options: ["To copy the sound of rain hitting the roof", "Because the poet forgot", "To make it shorter", "To show it is sunny"], answer: 0, hints: ["Listen to the repeated word.", "Rain hits again and again.", "It copies the sound."], explain: "Repeating 'drums' echoes the steady sound of rain." },
      { type: "sort", q: "Group the words by the mood they suggest.", items: ["thunders", "whispers", "roars", "murmurs"], bins: ["Gentle", "Dramatic"], answer: [1, 0, 1, 0], hints: ["Imagine the volume of each sound."], explain: "Thunder and roaring suggest drama. Whispers and murmurs sound gentle." }
    ],
    reflect: R("Spotting similes", "Hearing sound effects", "Thinking about mood"),
    parent: "Read a poem aloud together and talk about the pictures it puts in your head.",
    teacher: "Shows identifying similes, repetition and sound effects and their effect on mood (Cambridge Primary English Stage 4: reading poetry).",
    done: "Look for images and sounds, and think about the mood they create." },

  { ...S, id: "camp4-skeleton", grade: 4, title: "Skeletons and muscles", topic: "Biology: skeleton and muscles",
    caps: cs(4, "Biology: describe the functions of the human skeleton and how muscles work in pairs to move bones"),
    intention: "Today I am explaining what the skeleton does and how muscles move us.", prompt: "What would you be like without bones?",
    lesson: [
      { h: "The skeleton's jobs", say: "The skeleton supports the body, protects organs, and helps us move. The skull protects the brain, and the ribs protect the heart and lungs.", html: chainRow(["Support", "Protect", "Move"]) },
      { h: "Muscles pull", say: "Muscles move bones by pulling. They can't push.", html: P("Muscles only pull.") },
      { h: "Working in pairs", say: "Muscles work in pairs. To bend your arm, the biceps contracts. To straighten it, the triceps contracts.", html: P("Bend: biceps · Straighten: triceps") }
    ],
    example: { q: "Which bones protect the heart?", steps: ["The heart is in the chest.", "The chest is protected by a cage of bones.", "The ribs."] },
    questions: [
      { type: "sort", q: "Match each body part to the bones that protect it.", items: ["Brain", "Lungs", "Heart"], bins: ["Rib cage", "Skull"], answer: [1, 0, 0], hints: ["Which organ is in the head?"], explain: "The skull protects the brain. The rib cage protects the heart and lungs." },
      { type: "order", q: "Order the events as a muscle moves a bone.", items: ["The muscle contracts", "It pulls on the bone", "The bone moves at the joint"], orderLabel: "first to last", hints: ["What produces the pull?"], explain: "A contracting muscle pulls a bone and moves it at a joint." },
      { type: "mcq", q: "Which muscle contracts to bend your arm?", options: ["Biceps", "Triceps", "Heart", "Calf"], answer: 0, hints: ["It's at the front of the upper arm.", "Flex your arm and feel it.", "Biceps."], explain: "The biceps contracts to bend the arm." }
    ],
    reflect: R("The three jobs", "Muscles in pairs", "Feeling my own arm"),
    parent: "Feel your biceps and triceps as you bend and straighten your arms together.",
    teacher: "Shows describing skeleton functions and antagonistic muscle pairs (Cambridge Primary Science Stage 4: biology).",
    done: "Bones support, protect and help us move; muscles pull in pairs." },

  // ===================== CAMBRIDGE STAGE 5 =====================
  { ...M, id: "camp5-chance", grade: 5, title: "Chance", topic: "Statistics and probability: likelihood", category: "Flexible Thinking",
    caps: cm(5, "Statistics and probability: use the language of chance (impossible, unlikely, even chance, likely, certain)"),
    intention: "Today I am describing how likely things are.", prompt: "Will it snow in Durban tomorrow?",
    lesson: [
      { h: "A scale of chance", say: "We can describe chance from impossible to certain.", html: chainRow(["Impossible", "Unlikely", "Even chance", "Likely", "Certain"]) },
      { h: "Even chance", say: "When you flip a coin, heads and tails are equally likely. That's an even chance.", html: P("🪙 Heads or tails: even chance") },
      { h: "Using reasons", say: "Explain your choice. It's unlikely to snow in Durban because it is warm there.", html: P("Give a reason for your answer.") }
    ],
    example: { q: "A bag has 9 red balls and 1 blue. You pick one without looking. Is red likely?", steps: ["Most balls are red.", "Blue is only 1 out of 10.", "Picking red is likely."] },
    questions: [
      { type: "mcq", q: "The sun will rise tomorrow. How likely?", options: ["Certain", "Impossible", "Unlikely", "Even chance"], answer: 0, hints: ["Does it happen every day?", "Yes.", "Certain."], explain: "The sun rising is certain." },
      { type: "order", q: "Order the chances on a fair six-sided die from least to most likely.", items: ["Rolling 7", "Rolling 6", "Rolling an even number", "Rolling less than 7"], orderLabel: "first to last", hints: ["Count the faces that work for each event."], explain: "The events match zero, one, three and six faces." },
      { type: "sort", q: "Match each event on a fair six-sided die to its chance.", items: ["Roll an odd number", "Roll 8", "Roll 1 to 6"], bins: ["Certain", "Even chance", "Impossible"], answer: [1, 2, 0], hints: ["There are three odd faces out of six."], explain: "Odd numbers cover half the faces. Eight is impossible and every face is between one and six." }
    ],
    reflect: R("The chance scale", "Giving reasons", "The bag example"),
    parent: "Talk about chance during the day: is it likely to rain? Is it certain we'll eat supper?",
    teacher: "Shows using the vocabulary of probability and justifying likelihood (Cambridge Primary Mathematics Stage 5).",
    done: "Use the chance scale and give a reason." },

  { ...E, id: "camp5-story-structure", grade: 5, title: "Planning a story", topic: "Writing: narrative structure", category: "Planning and Organisation",
    caps: ce(5, "Writing: plan and write narratives with an opening, a build-up, a problem, a resolution and an ending"),
    intention: "Today I am planning a story with a clear structure.", prompt: "What makes a story exciting to read?",
    lesson: [
      { h: "Story mountain", say: "Many stories follow a story mountain: opening, build-up, problem, resolution and ending.", html: chainRow(["Opening", "Build-up", "Problem", "Resolution", "Ending"]) },
      { h: "The problem", say: "The problem is the most exciting part. It's when something goes wrong.", html: P("Problem: the climax of the story") },
      { h: "Plan before writing", say: "Write one sentence for each part before you write the whole story.", html: P("Plan → write → check") }
    ],
    example: { q: "Plan a story about a lost dog.", steps: ["Opening: Zola walks her dog in the park. Build-up: the dog chases a ball.", "Problem: the dog disappears.", "Resolution: Zola follows barking and finds him. Ending: they walk home happily."] },
    questions: [
      { type: "order", q: "Put the parts of the story mountain in order.", items: ["Opening", "Build-up", "Problem", "Resolution", "Ending"], orderLabel: "first to last", hints: ["Start at the beginning.", "The problem is at the top.", "The ending is last."], explain: "Opening, build-up, problem, resolution, ending." },
      { type: "sort", q: "Match the story events to their roles.", items: ["The dog disappears", "The family searches nearby streets", "The dog is found"], bins: ["Search", "Resolution", "Problem"], answer: [2, 0, 1], hints: ["Find the event that solves the problem."], explain: "The disappearance creates the problem. Finding the dog resolves it." },
      { type: "mcq", q: "What is a resolution?", options: ["How the problem is solved", "The first sentence", "The title", "A character's name"], answer: 0, hints: ["It resolves something.", "It fixes the problem.", "The solution."], explain: "The resolution is how the problem gets solved." }
    ],
    reflect: R("The story mountain", "Planning first", "The example"),
    parent: "Plan a story together with one sentence for each part of the story mountain.",
    teacher: "Shows planning a narrative using a five-part structure (Cambridge Primary English Stage 5: writing).",
    done: "Opening, build-up, problem, resolution, ending." },

  { ...S, id: "camp5-sun-earth-moon", grade: 5, title: "The Sun, Earth and Moon", topic: "Earth and space: day, night and the Moon",
    caps: cs(5, "Earth and space: explain day and night, the Earth's orbit and the phases of the Moon"),
    intention: "Today I am explaining day, night and a year.", prompt: "Why is it dark at night?",
    lesson: [
      { h: "Day and night", say: "The Earth spins on its axis once every 24 hours. The side facing the Sun has day; the side facing away has night.", html: P("1 spin = 1 day (24 hours)") },
      { h: "A year", say: "The Earth also travels around the Sun. One full orbit takes about 365 days: one year.", html: P("1 orbit = 1 year (365 days)") },
      { h: "The Moon", say: "The Moon orbits the Earth about once a month. It doesn't make its own light: it reflects sunlight.", html: P("🌑🌓🌕🌗 phases of the Moon") }
    ],
    example: { q: "Why does the Sun seem to move across the sky?", steps: ["The Sun doesn't move around us.", "The Earth spins.", "So the Sun appears to rise and set."] },
    questions: [
      { type: "order", q: "Order these durations from shortest to longest.", items: ["One hour", "Half a day", "One day", "Two days"], orderLabel: "first to last", hints: ["Express each duration in hours."], explain: "The durations are 1, 12, 24 and 48 hours." },
      { type: "order", q: "Follow one place through a full turn of Earth. Start at sunrise.", items: ["Sunrise", "Midday", "Sunset", "Midnight", "Next sunrise"], orderLabel: "first to last", hints: ["Trace the move into daylight and back into darkness."], explain: "Earth rotates, carrying the place through daylight and night to another sunrise." },
      { type: "mcq", q: "Why does the Moon shine?", options: ["It reflects light from the Sun", "It is on fire", "It has lamps", "It is a star"], answer: 0, hints: ["It makes no light of its own.", "Light bounces off it.", "Reflects sunlight."], explain: "The Moon reflects sunlight." }
    ],
    reflect: R("Spin vs orbit", "The Moon", "The example"),
    parent: "Use a torch and a ball to show day and night as the 'Earth' spins.",
    teacher: "Shows explaining day and night by rotation, the year by orbit, and moonlight as reflection (Cambridge Primary Science Stage 5).",
    done: "Spin = day; orbit = year; the Moon reflects sunlight." },

  // ===================== CAMBRIDGE STAGE 6 =====================
  { ...M, id: "camp6-coordinates", grade: 6, title: "Coordinates in four quadrants", topic: "Geometry: coordinates", category: "Pattern Thinking",
    caps: cm(6, "Geometry and measure: read and plot coordinates in all four quadrants"),
    intention: "Today I am reading and plotting coordinates, including negative ones.", prompt: "How does a map app know exactly where you are?",
    lesson: [
      { h: "Axes", say: "Coordinates use two axes: the x-axis across and the y-axis up. They cross at the origin, (0, 0).", html: P("(x, y): along first, then up") },
      { h: "Negative numbers", say: "Left of the origin, x is negative. Below the origin, y is negative. This makes four quadrants.", html: P("(−3, 2): 3 left, 2 up") },
      { h: "Plotting", say: "Start at the origin. Move along by x, then up or down by y.", html: chainRow(["Start at (0, 0)", "Move along x", "Move up/down y"]) }
    ],
    example: { q: "Plot (2, −4).", steps: ["Start at the origin.", "Move 2 right.", "Move 4 down."] },
    questions: [
      { type: "sort", q: "Match each point to a move from the origin.", items: ["(−3, 1)", "(3, −1)", "(−3, −1)"], bins: ["3 left and 1 down", "3 left and 1 up", "3 right and 1 down"], answer: [1, 2, 0], hints: ["Read the horizontal coordinate first."], explain: "Negative x goes left and negative y goes down. Positive x goes right and positive y goes up." },
      { type: "order", q: "Plot (2; 3) by moving horizontally first. Order the steps.", items: ["Start at the origin", "Move two units right", "Move three units up", "Mark the endpoint"], orderLabel: "first to last", hints: ["Use the first coordinate for the first move."], explain: "The x-coordinate gives the horizontal move and the y-coordinate gives the vertical move." },
      { type: "mcq", q: "The point (−2, −5) is…", options: ["left and down from the origin", "right and up", "left and up", "right and down"], answer: 0, hints: ["Negative x is left.", "Negative y is down.", "Left and down."], explain: "Both negative: left and down." }
    ],
    reflect: R("Along then up", "Negative directions", "The example"),
    parent: "Play battleships on a grid that includes negative coordinates.",
    teacher: "Shows reading and plotting coordinates in all four quadrants (Cambridge Primary Mathematics Stage 6).",
    done: "x first (along), then y (up or down); negatives go left or down." },

  { ...E, id: "camp6-inference", grade: 6, title: "Reading between the lines", topic: "Reading: inference", category: "Flexible Thinking",
    caps: ce(6, "Reading: infer characters' feelings, thoughts and motives from evidence in the text"),
    intention: "Today I am working out what the writer suggests but doesn't say.", prompt: "How can you tell a friend is upset without them saying so?",
    lesson: [
      { h: "Inference", say: "Inference means using clues to work out something the writer doesn't say directly.", html: P("Clues + what I know = inference") },
      { h: "Read", say: "Read this. Musa stared at his report and folded it smaller and smaller until it fit in his fist. At supper he said he wasn't hungry.", html: TXT("The report", "<p>Musa stared at his report. He folded it smaller and smaller until it fit inside his fist. At supper, he said he wasn't hungry.</p>") },
      { h: "Use evidence", say: "Musa may be worried or ashamed about his report. Folding it small suggests he wants to hide it.", html: P("Point → evidence → explanation") }
    ],
    example: { q: "What does 'said he wasn't hungry' suggest?", steps: ["He usually eats supper.", "Worry can take away appetite.", "He is probably upset about the report."] },
    questions: [
      { type: "sort", q: "Sort what the story says and what a reader might infer.", items: ["Musa folded his report.", "He may feel worried.", "He said he was not hungry.", "He may want to hide his marks."], bins: ["Inference", "Stated detail"], answer: [1, 0, 1, 0], hints: ["Could you point to the exact action in the story?"], explain: "The folding and the words at supper are details. The possible feelings and motives are inferences." },
      { type: "mcq", q: "Which clue suggests he wants to hide the report?", options: ["He folded it until it fit in his fist", "He stared at it", "He ate supper", "He laughed"], answer: 0, hints: ["What did he do to the paper?", "Made it very small.", "Folded into his fist."], explain: "Folding it small enough to hide in his fist suggests hiding it." },
      { type: "order", q: "Order the reasoning from observation to inference.", items: ["Notice Musa folding the report", "Notice it fits inside his fist", "Link the small size to hiding something", "Suggest he may want to hide it"], orderLabel: "first to last", hints: ["Start with the action the writer describes."], explain: "The conclusion is a possibility supported by details about the report." }
    ],
    reflect: R("Finding clues", "Point, evidence, explanation", "The example"),
    parent: "While reading together, ask: how do you think this character feels, and what tells you?",
    teacher: "Shows inferring feelings and motives with supporting evidence (Cambridge Primary English Stage 6: reading).",
    done: "Use clues from the text to work out what isn't said." },

  { ...S, id: "camp6-changes", grade: 6, title: "Reversible and irreversible changes", topic: "Chemistry: changes to materials",
    caps: cs(6, "Chemistry: distinguish reversible changes (melting, dissolving) from irreversible changes (burning, cooking)"),
    intention: "Today I am sorting changes into reversible and irreversible.", prompt: "Can you turn toast back into bread?",
    lesson: [
      { h: "Reversible", say: "A reversible change can be undone. Ice melts to water and can freeze again. Salt dissolves in water and can be got back by evaporating the water.", html: P("Melting · freezing · dissolving") },
      { h: "Irreversible", say: "An irreversible change makes something new and can't be undone. Burning, cooking and rusting are irreversible.", html: P("Burning · cooking · rusting") },
      { h: "How to tell", say: "Ask: can I get the original material back? If not, the change is irreversible.", html: P("Can I get it back?") }
    ],
    example: { q: "Is making toast reversible?", steps: ["Heat changes the bread.", "Toast can't become bread again.", "Irreversible."] },
    questions: [
      { type: "sort", q: "Sort these changes.", items: ["Melting chocolate", "Burning paper", "Freezing juice", "Frying an egg"], bins: ["Reversible", "Irreversible"], answer: [0, 1, 0, 1], hints: ["Can you get it back?", "Chocolate and juice can change back.", "Burning and frying can't."], explain: "Melting and freezing are reversible; burning and frying are irreversible." },
      { type: "order", q: "Order what happens as salt water evaporates.", items: ["Salt is dissolved in water", "Some water becomes vapour", "The remaining solution gets more concentrated", "Salt crystals remain after the water is gone"], orderLabel: "first to last", hints: ["Which part of the solution leaves as vapour?"], explain: "Water evaporates and salt stays behind. The salt can be recovered." },
      { type: "mcq", q: "Rusting is irreversible because…", options: ["a new material forms", "it is cold", "it is slow", "iron is heavy"], answer: 0, hints: ["Rust isn't iron any more.", "It's something new.", "A new material."], explain: "Rusting forms a new material, so it can't easily be reversed." }
    ],
    reflect: R("Can I get it back?", "Sorting", "The toast example"),
    parent: "Spot reversible and irreversible changes while cooking: melting butter vs frying an egg.",
    teacher: "Shows classifying reversible and irreversible changes and recovering a dissolved solid by evaporation (Cambridge Primary Science Stage 6).",
    done: "If you can get it back, it's reversible; if something new forms, it's irreversible." },

  // ===================== IB PYP SCIENCE, GRADES 1 TO 3 =====================
  { ...PS, id: "pyp1-sci-materials", grade: 1, title: "What is it made of?", topic: "How the world works: materials",
    caps: pyp("exploring materials and their properties (hard, soft, bendy, waterproof)", "How the world works"),
    intention: "Today I am finding out what things are made of and how they feel.", prompt: "What is your raincoat made of?",
    lesson: [
      IDEA("Materials have properties that make them useful for different jobs.", "Function", "Inquirers"),
      { h: "Properties", say: "Materials can be hard or soft, bendy or stiff, and waterproof or not.", html: chainRow(["Hard / soft", "Bendy / stiff", "Waterproof?"]) },
      { h: "The right job", say: "A raincoat is plastic because plastic is waterproof. A window is glass because we can see through it.", html: BIG("🧥 plastic · 🪟 glass") }
    ],
    example: { q: "Why are cushions soft?", steps: ["We sit on them.", "Soft materials are comfortable.", "So cushions are made of soft fabric and foam."] },
    questions: [
      { type: "mcq", q: "Which material is waterproof?", options: ["Plastic", "Paper", "Cotton", "Bread"], answer: 0, hints: ["Water runs off it.", "Raincoats use it.", "Plastic."], explain: "Plastic is waterproof." },
      { type: "sort", q: "Hard or soft?", items: ["Rock", "Pillow", "Metal spoon", "Wool"], bins: ["Hard", "Soft"], answer: [0, 1, 0, 1], hints: ["Press it in your mind.", "Rocks and spoons don't squash.", "Pillows and wool do."], explain: "Rock and metal are hard; pillows and wool are soft." },
      { type: "sort", q: "Sort the materials. Can you see through them?", items: ["Clear glass", "Thick wood", "Cardboard", "Clear plastic"], bins: ["Can see through", "Cannot see through"], answer: [0, 1, 1, 0], hints: ["Think of looking through a window."], explain: "Clear glass and clear plastic let you see through them. Thick wood and cardboard block the view." }
    ],
    reflect: R("Feeling materials", "Matching to jobs", "Being an inquirer"),
    parent: "Go on a materials hunt at home: find something hard, soft, bendy and waterproof.",
    teacher: "Shows describing material properties and linking them to function (IB PYP Science, How the world works).",
    done: "Materials are chosen for their properties." },

  { ...PS, id: "pyp2-sci-life-cycles", grade: 2, title: "Life cycles", topic: "Sharing the planet: life cycles",
    caps: pyp("living things grow and change through life cycles", "Sharing the planet"),
    intention: "Today I am putting a life cycle in order.", prompt: "Were you always as big as you are now?",
    lesson: [
      IDEA("Living things grow and change in a cycle.", "Change", "Thinkers"),
      { h: "A butterfly", say: "A butterfly starts as an egg, hatches into a caterpillar, becomes a pupa, then an adult butterfly that lays eggs.", html: BIG("🥚 → 🐛 → 🫘 → 🦋") },
      { h: "A cycle", say: "It's called a cycle because it goes round and round: the adult lays eggs and it starts again.", html: P("egg → caterpillar → pupa → butterfly → egg…") }
    ],
    example: { q: "What comes after the caterpillar?", steps: ["The caterpillar eats and grows.", "Then it makes a hard case.", "It becomes a pupa."] },
    questions: [
      { type: "order", q: "Put the butterfly's life cycle in order.", items: ["Egg", "Caterpillar", "Pupa", "Butterfly"], orderLabel: "first to last", hints: ["It starts tiny.", "Then it eats and grows.", "It ends with wings."], explain: "Egg, caterpillar, pupa, butterfly." },
      { type: "order", q: "Start with an adult butterfly. Show how the cycle begins again.", items: ["The adult lays an egg", "A caterpillar hatches", "A pupa forms", "A new butterfly emerges"], orderLabel: "first to last", hints: ["Think about what hatches from the egg."], explain: "A new butterfly can lay eggs and start the cycle again." },
      { type: "mcq", q: "A frog's life cycle starts with…", options: ["eggs (frogspawn)", "a tadpole with legs", "an adult frog", "a pupa"], answer: 0, hints: ["Most animals start as eggs.", "Frogs lay frogspawn.", "Eggs."], explain: "Frogs start as eggs, called frogspawn." }
    ],
    reflect: R("The order", "Why it's a cycle", "Thinking like a thinker"),
    parent: "Look at photos of your child as a baby and talk about how people grow and change.",
    teacher: "Shows sequencing life cycles and explaining their cyclical nature (IB PYP Science, Sharing the planet).",
    done: "Living things grow and change in a cycle." },

  { ...PS, id: "pyp3-sci-forces", grade: 3, title: "Pushes and pulls", topic: "How the world works: forces",
    caps: pyp("forces are pushes and pulls that change how things move", "How the world works"),
    intention: "Today I am finding pushes and pulls and what they do.", prompt: "How do you make a swing go higher?",
    lesson: [
      IDEA("Forces change the way objects move.", "Causation", "Inquirers"),
      { h: "Push or pull", say: "A force is a push or a pull. Kicking a ball is a push. Opening a drawer is a pull.", html: chainRow(["Push: kick a ball", "Pull: open a drawer"]) },
      { h: "What forces do", say: "Forces can start something moving, stop it, speed it up, slow it down or change its direction.", html: P("Start · stop · speed up · slow down · turn") }
    ],
    example: { q: "How does a goalkeeper use a force?", steps: ["The ball flies towards the goal.", "The goalkeeper pushes it away.", "The push changes the ball's direction."] },
    questions: [
      { type: "sort", q: "Push or pull?", items: ["Kicking a ball", "Opening a door towards you", "Pressing a button", "Tug of war"], bins: ["Push", "Pull"], answer: [0, 1, 0, 1], hints: ["Push moves things away.", "Pull brings things closer.", "Kicking and pressing are pushes."], explain: "Kicking and pressing are pushes; opening a door towards you and tug of war are pulls." },
      { type: "mcq", q: "What can a force NOT do?", options: ["Change a ball's colour", "Start it moving", "Stop it", "Change its direction"], answer: 0, hints: ["Forces change movement.", "Colour isn't movement.", "Colour."], explain: "Forces change movement, not colour." },
      { type: "order", q: "Order the pushes on a swing from weakest to strongest.", items: ["A gentle push", "A medium push", "A strong push"], orderLabel: "first to last", hints: ["Imagine how much effort each push takes."], explain: "With the same starting position, a stronger push can send the swing higher." }
    ],
    reflect: R("Push vs pull", "What forces do", "The goalkeeper example"),
    parent: "Find pushes and pulls in the playground or kitchen.",
    teacher: "Shows identifying pushes and pulls and their effects on motion (IB PYP Science, How the world works).",
    done: "Forces are pushes and pulls that change how things move." },

  // ===================== IB DP: GROUP 3 AND GROUP 6 =====================
  { ...IB, id: "dp11-econ-elasticity", grade: 11, subject: "Economics", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    title: "Price elasticity of demand", topic: "Microeconomics: price elasticity of demand",
    caps: dp("Economics (SL/HL), Unit 2 Microeconomics", "price elasticity of demand (PED): calculation, determinants and implications for revenue"),
    intention: "Today I am calculating PED and explaining what it means for a firm's revenue.", prompt: "Why might a taxi fare increase hardly change how many people ride?",
    lesson: [
      { h: "The formula", say: "Price elasticity of demand measures how much quantity demanded responds to a price change: percentage change in quantity demanded divided by percentage change in price.", html: P("PED = %ΔQd ÷ %ΔP") },
      { h: "Elastic or inelastic", say: "If the absolute value is greater than 1, demand is elastic: very responsive. Less than 1 is inelastic. Necessities with few substitutes tend to be inelastic.", html: chainRow(["|PED| > 1: elastic", "|PED| < 1: inelastic"]) },
      { h: "Revenue", say: "If demand is inelastic, raising the price increases total revenue. If demand is elastic, raising the price lowers total revenue.", html: P("Inelastic: ↑P → ↑TR · Elastic: ↑P → ↓TR") }
    ],
    example: { q: "Price rises 10%; quantity demanded falls 5%. Find PED and comment.", steps: ["PED = −5% ÷ 10% = −0.5.", "|PED| = 0.5 < 1, so demand is inelastic.", "Raising the price increases revenue."] },
    questions: [
      { type: "sort", q: "Match percentage changes in quantity and price to signed elasticity.", items: ["−10% and +5%", "−5% and +10%", "−20% and +10%"], bins: ["−2", "−0.5"], answer: [0, 1, 0], hints: ["Divide the first change by the second."], explain: "−10% and +5% → −2. −5% and +10% → −0.5. −20% and +10% → −2." },
      { type: "sort", q: "Group demand by absolute elasticity.", items: ["0.3", "2.0", "0.8"], bins: ["Inelastic", "Elastic"], answer: [0, 1, 0], hints: ["Compare with one."], explain: "0.3 → Inelastic. 2.0 → Elastic. 0.8 → Inelastic." },
      { type: "mcq", q: "Demand is elastic. A firm raises its price. Total revenue will…", options: ["fall", "rise", "stay the same", "double"], answer: 0, hints: ["Elastic: quantity falls a lot.", "The fall in quantity outweighs the higher price.", "Fall."], explain: "With elastic demand, quantity falls proportionally more, so revenue falls." }
    ],
    reflect: R("The formula", "Elastic vs inelastic", "Revenue effects"),
    parent: "Your child calculated price elasticity of demand, as in IB DP Economics.",
    teacher: "Shows calculating and interpreting PED, its determinants and its implications for total revenue (IB DP Economics, microeconomics).",
    done: "PED = %ΔQd ÷ %ΔP; inelastic demand means price rises increase revenue." },

  { ...IB, id: "dp12-his-sources", grade: 12, subject: "History", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    title: "Evaluating sources (OPVL)", topic: "Paper 1 skills: origin, purpose, value and limitation",
    caps: dp("History (SL/HL), Paper 1", "evaluating sources with reference to origin, purpose, value and limitation (OPVL)"),
    intention: "Today I am evaluating a source's value and limitations using its origin and purpose.", prompt: "Is a government press release a reliable source about a protest?",
    lesson: [
      { h: "OPVL", say: "Evaluate a source by its origin: who made it, when and where; its purpose: why it was made; then its value and limitations for a historian.", html: chainRow(["Origin", "Purpose", "Value", "Limitation"]) },
      { h: "Read the source", say: "Read the source.", html: TXT("Source A: government statement, 22 March 1960 (made up for practice)", "<p>“Police at Sharpeville acted in self-defence when a crowd of thousands armed with weapons attacked the police station. Order has been restored.”</p>") },
      { h: "Link O and P to V and L", say: "A strong evaluation links origin and purpose to value and limitation. The statement is valuable for showing the government's official position, but limited because its purpose was to justify police actions.", html: P("Purpose to justify → value: official view · limitation: likely one-sided") }
    ],
    example: { q: "Give one limitation of Source A.", steps: ["Origin: the government, the day after.", "Purpose: to justify the police and calm the public.", "Limitation: it is likely to omit or distort evidence that the crowd was largely peaceful."] },
    questions: [
      { type: "sort", q: "Match source evaluation questions.", items: ["What is missing?", "Who created it?", "Why publish it?"], bins: ["Origin", "Purpose", "Limitation"], answer: [2, 0, 1], hints: ["Consider author, motive and omissions."], explain: "What is missing? → Limitation. Who created it? → Origin. Why publish it? → Purpose." },
      { type: "mcq", q: "What is a value of Source A to a historian?", options: ["It shows the official government position at the time", "It proves exactly what happened", "It is neutral", "It gives victims' views"], answer: 0, hints: ["What can we learn from who wrote it?", "The government's view.", "Official position."], explain: "It is valuable as evidence of how the government presented events." },
      { type: "sort", q: "Origin/purpose or value/limitation?", items: ["Written by the government on 22 March 1960", "Likely one-sided", "Intended to restore public confidence", "Shows the official response"], bins: ["Origin or purpose", "Value or limitation"], answer: [0, 1, 0, 1], hints: ["Origin and purpose describe the source.", "Value and limitation evaluate it.", "Dates and intentions are O/P."], explain: "Who, when and intention are origin and purpose; one-sidedness and showing the official view are limitation and value." }
    ],
    reflect: R("OPVL", "Linking purpose to limitation", "The source"),
    parent: "Your child practised evaluating historical sources, as in IB DP History Paper 1.",
    teacher: "Shows applying OPVL and explicitly linking origin and purpose to value and limitation (IB DP History, Paper 1).",
    done: "Origin and purpose explain the value and limitations of a source." },

  { ...IB, id: "dp11-va-analysis", grade: 11, subject: "Visual Arts", domain: "Creativity and Metacognition", category: "Creativity",
    title: "Analysing an artwork", topic: "Comparative study: formal analysis",
    caps: dp("Visual Arts (SL/HL), comparative study", "analysing artworks through formal qualities, function and purpose, and cultural context"),
    intention: "Today I am analysing an artwork's form, meaning and context.", prompt: "What makes you stop and look at an artwork?",
    lesson: [
      { h: "Three lenses", say: "Analyse an artwork through its formal qualities, such as colour, line and composition; its function and purpose; and its cultural context.", html: chainRow(["Formal qualities", "Function and purpose", "Cultural context"]) },
      { h: "An artwork, described", say: "Imagine a large mural on a township wall: bold reds and yellows, children holding hands in a circle, a dove above them, painted in 1994.", html: TXT("Artwork: a mural, described (made up for practice)", "<p>Bold reds and yellows. Children of many backgrounds hold hands in a circle. A white dove hovers above. Painted on a township wall in 1994.</p>") },
      { h: "Connecting", say: "The circle and dove suggest unity and peace. Painted in 1994, the year of South Africa's first democratic election, it celebrates a new beginning.", html: P("Form → meaning → context") }
    ],
    example: { q: "Analyse the use of colour.", steps: ["Bold reds and yellows are warm and energetic.", "They create a joyful, hopeful mood.", "This suits a celebration of a new beginning."] },
    questions: [
      { type: "sort", q: "Classify visual elements.", items: ["Curved outline", "Blue", "Ochre"], bins: ["Colour", "Line"], answer: [1, 0, 0], hints: ["Separate hue from contour."], explain: "Curved outline → Line. Blue → Colour. Ochre → Colour." },
      { type: "sort", q: "Separate description from interpretation.", items: ["Peace", "A white dove", "An olive branch"], bins: ["Image", "Meaning"], answer: [1, 0, 0], hints: ["What is directly visible?"], explain: "Peace → Meaning. A white dove → Image. An olive branch → Image." },
      { type: "mcq", q: "Why does the date, 1994, matter to the analysis?", options: ["It links the mural to South Africa's first democratic election", "It shows the paint was cheap", "It means the artist was young", "It doesn't matter"], answer: 0, hints: ["What happened in South Africa in 1994?", "A historic election.", "Cultural context."], explain: "1994 connects the mural's themes to South Africa's transition to democracy." }
    ],
    reflect: R("The three lenses", "Linking form to meaning", "Context"),
    parent: "Your child analysed an artwork's form, meaning and context, as in IB DP Visual Arts.",
    teacher: "Shows analysing formal qualities, symbolism and cultural context in an integrated way (IB DP Visual Arts, comparative study).",
    done: "Look at the form, the purpose and the context, and connect them." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "camp1-position": w(["⬆️", "Above", "higher than something"], ["⬇️", "Under", "lower than something, beneath it"], ["↔️", "Next to", "right beside something"]),
    "camp1-retell": w(["🔁", "Retell", "tell a story again in your own words"], ["🏁", "Beginning", "the start of a story"], ["🔚", "End", "the last part of a story"]),
    "camp1-senses": w(["👀", "Sense", "a way your body knows about the world"], ["👅", "Taste", "the sense your tongue uses"], ["✋", "Touch", "the sense your skin uses"]),
    "camp2-block-graph": w(["📊", "Block graph", "a graph where each block stands for one"], ["✏️", "Tally", "a mark for each thing counted"], ["🏆", "Most popular", "chosen by the most people"]),
    "camp2-characters": w(["🐢", "Character", "a person or animal in a story"], ["🔍", "Clue", "a hint that helps you work something out"], ["🗣️", "Describe", "say what something is like"]),
    "camp2-habitats": w(["🏡", "Habitat", "the place where an animal or plant lives"], ["⛺", "Shelter", "a safe place to stay"], ["🏜️", "Desert", "a very dry place"]),
    "camp3-fractions": w(["½", "Half", "one of two equal parts"], ["¼", "Quarter", "one of four equal parts"], ["⚖️", "Equal", "the same size"]),
    "camp3-instructions": w(["📋", "Instructions", "steps that tell you how to do something"], ["🏃", "Command verb", "a doing word that tells you what to do"], ["🔢", "Step", "one part of a set of instructions"]),
    "camp3-plant-needs": w(["💧", "Water", "what plants drink through their roots"], ["☀️", "Light", "what plants use to make food"], ["⚖️", "Fair test", "a test where you change only one thing"]),
    "camp4-perimeter": w(["🔲", "Perimeter", "the distance all the way around a shape"], ["📏", "Length", "how long something is"], ["↔️", "Width", "how wide something is"]),
    "camp4-poetry": w(["🦁", "Simile", "comparing two things using like or as"], ["🥁", "Repetition", "saying the same word again"], ["🌩️", "Mood", "the feeling a poem creates"]),
    "camp4-skeleton": w(["💀", "Skeleton", "all the bones in your body"], ["💪", "Muscle", "a body part that pulls bones to move them"], ["🫁", "Ribs", "bones that protect your heart and lungs"]),
    "camp5-chance": w(["🎲", "Chance", "how likely something is to happen"], ["✅", "Certain", "it will definitely happen"], ["❌", "Impossible", "it can't happen"]),
    "camp5-story-structure": w(["⛰️", "Story mountain", "a plan showing how a story builds up and resolves"], ["💥", "Problem", "when something goes wrong in a story"], ["🛠️", "Resolution", "how the problem is solved"]),
    "camp5-sun-earth-moon": w(["🌍", "Orbit", "the path one object takes around another"], ["🔄", "Axis", "an imaginary line the Earth spins around"], ["🌓", "Phases", "the changing shapes of the Moon we see"]),
    "camp6-coordinates": w(["📍", "Coordinates", "two numbers that give a point's position"], ["➕", "Axis", "a number line on a graph"], ["🎯", "Origin", "the point (0, 0) where the axes cross"]),
    "camp6-inference": w(["🕵️", "Infer", "work something out from clues"], ["🧾", "Evidence", "words in the text that support an idea"], ["🤔", "Motive", "the reason someone does something"]),
    "camp6-changes": w(["🔁", "Reversible", "can be changed back"], ["🔥", "Irreversible", "can't be changed back"], ["☀️", "Evaporate", "turn from liquid into gas"]),
    "pyp1-sci-materials": w(["🧱", "Material", "what something is made of"], ["☔", "Waterproof", "doesn't let water through"], ["🪟", "Transparent", "you can see through it"]),
    "pyp2-sci-life-cycles": w(["🔄", "Life cycle", "the stages a living thing goes through, again and again"], ["🐛", "Caterpillar", "the young stage of a butterfly"], ["🫘", "Pupa", "the resting stage before a butterfly"]),
    "pyp3-sci-forces": w(["👉", "Force", "a push or a pull"], ["🚪", "Pull", "move something towards you"], ["⚽", "Push", "move something away from you"]),
    "dp11-econ-elasticity": w(["📉", "Elasticity", "how much demand responds to a price change"], ["🛒", "Demand", "how much people want to buy at each price"], ["💰", "Total revenue", "price times quantity sold"]),
    "dp12-his-sources": w(["📜", "Source", "something that gives evidence about the past"], ["🎯", "Purpose", "why a source was made"], ["⚠️", "Limitation", "a reason to be careful when using a source"]),
    "dp11-va-analysis": w(["🎨", "Formal qualities", "visual features like colour, line and shape"], ["🕊️", "Symbol", "something that stands for an idea"], ["🌍", "Context", "the time and place an artwork was made"])
  });
}
