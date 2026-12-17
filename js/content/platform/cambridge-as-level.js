"use strict";

// ---------- Cambridge International AS Level (Grade 12), for the new app only. Original content. ----------
// Until now, CAPS Grade 12 lessons stood in for Cambridge learners in Grade 12. One lesson each for AS Mathematics,
// English Language and Biology. Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const CAM = { curriculum: "Cambridge", grade: 12 };

  PLATFORM_UNITS.push(
  { ...CAM, id: "cam12-quadratics", subject: "Mathematics", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    title: "Completing the square", topic: "Pure Mathematics 1: Quadratics",
    caps: "Cambridge International AS Level Mathematics (9709), Pure Mathematics 1: Quadratics (completing the square, vertex and discriminant)",
    intention: "Today I am completing the square to find the vertex of a parabola.", prompt: "How can you find the lowest point of a curve without drawing it?",
    lesson: [
      { h: "Completing the square", say: "Any quadratic x squared plus b x plus c can be written as x plus b over 2, all squared, minus b over 2 squared, plus c.", html: P("x² + bx + c = (x + b/2)² − (b/2)² + c") },
      { h: "The vertex", say: "In the form a times x minus p, all squared, plus q, the vertex is at p comma q. If a is positive, it is a minimum point.", html: P("y = (x − p)² + q → vertex (p, q)") },
      { h: "The discriminant", say: "For a x squared plus b x plus c equals zero, the discriminant is b squared minus 4 a c. If it is positive there are two real roots; zero, one repeated root; negative, no real roots.", html: chainRow(["b² − 4ac > 0: two", "= 0: one", "< 0: none"]) }
    ],
    example: { q: "Write x² + 6x + 5 in completed-square form and give the vertex.", steps: ["Half of 6 is 3: (x + 3)² − 9 + 5.", "= (x + 3)² − 4.", "Vertex (−3, −4), a minimum."] },
    questions: [
      { type: "order", q: "Complete the square for x² − 4x + 7.", items: ["Halve −4 to get −2", "Square −2 to get 4", "Rewrite as (x − 2)² + 7 − 4", "Simplify to (x − 2)² + 3"], orderLabel: "first to last", hints: ["Keep the expression equivalent."], explain: "Halve −4 to get −2 → Square −2 to get 4 → Rewrite as (x − 2)² + 7 − 4 → Simplify to (x − 2)² + 3." },
      { type: "sort", q: "Match each function to its vertex.", items: ["(x + 2)² + 3", "(x − 2)² + 3", "(x − 2)² − 3"], bins: ["(2, 3)", "(−2, 3)", "(2, −3)"], answer: [1, 0, 2], hints: ["Set the squared bracket to zero."], explain: "(x + 2)² + 3 → (−2, 3). (x − 2)² + 3 → (2, 3). (x − 2)² − 3 → (2, −3)." },
      { type: "num", q: "Find the discriminant of x² + 2x + 5.", answer: "-16", options: ["-16", "24", "16", "-4"], hints: ["b² − 4ac with a = 1, b = 2, c = 5.", "4 − 20.", "−16."], explain: "2² − 4(1)(5) = 4 − 20 = −16." },
      { type: "mcq", q: "So how many real roots does x² + 2x + 5 = 0 have?", options: ["None", "One", "Two", "Infinitely many"], answer: 0, hints: ["The discriminant is negative.", "Negative means no real roots.", "None."], explain: "A negative discriminant means no real roots." }
    ],
    reflect: R("Halving b", "The vertex form", "The discriminant"),
    parent: "Your child completed the square and used the discriminant, as in Cambridge AS Mathematics.",
    teacher: "Shows completing the square, reading the vertex and using the discriminant to determine the nature of roots (Cambridge AS Mathematics 9709, P1 Quadratics).",
    done: "Halve b to complete the square; b² − 4ac tells you how many roots." },

  { ...CAM, id: "cam12-language-analysis", subject: "English", domain: "Communication and Expression", category: "Communication",
    title: "Analysing a writer's style", topic: "English Language: analysing style and effect",
    caps: "Cambridge International AS Level English Language (9093), Paper 1: Reading (analysing form, structure and language, and their effects)",
    intention: "Today I am explaining how a writer's choices create an effect.", prompt: "Why does the same news feel different in two newspapers?",
    lesson: [
      { h: "Form, structure, language", say: "AS analysis looks at form, which is the type of text; structure, which is how it is organised; and language, which is the words and sentences chosen.", html: chainRow(["Form", "Structure", "Language", "Effect on the reader"]) },
      { h: "Read closely", say: "Read this opening of a travel article.", html: `<div class="passage-text"><p>Dawn. The Karoo exhales. Somewhere a windmill creaks, and the silence rushes back in, vast and patient, as if it has all the time in the world. Which, of course, it does. <span class="muted">(a 2to.iQ text)</span></p></div>` },
      { h: "Effect, not feature-spotting", say: "Don't just name a technique. Explain its effect. The one-word sentence 'Dawn.' slows the reader and creates a calm, cinematic opening.", html: P("Feature → example → effect") }
    ],
    example: { q: "Analyse 'The Karoo exhales.'", steps: ["Feature: personification, the land breathing.", "Effect: the landscape feels alive and calm.", "It invites the reader to slow down, like the land."] },
    questions: [
      { type: "sort", q: "Group possible effects on reading pace.", items: ["Long reflective aside", "Repeated pauses", "Rapid action verbs in succession"], bins: ["Slower", "Faster"], answer: [0, 0, 1], hints: ["Imagine reading the text aloud."], explain: "Long reflective aside → Slower. Repeated pauses → Slower. Rapid action verbs in succession → Faster." },
      { type: "mcq", q: "'The silence rushes back in' is an example of…", options: ["personification and paradox", "a statistic", "a rhetorical question", "alliteration only"], answer: 0, hints: ["Can silence rush?", "It is given an action.", "And silence rushing is a contradiction."], explain: "Silence is given an action (personification), and a 'rushing' silence is paradoxical." },
      { type: "mcq", q: "What makes 'Which, of course, it does.' effective?", options: ["Its wry, conversational tone adds humour", "It gives directions", "It contradicts the rest of the text", "It is a quotation"], answer: 0, hints: ["Read it aloud.", "It's like an aside to the reader.", "A wry tone."], explain: "The aside creates a wry, conversational tone and gently humorous ending." },
      { type: "order", q: "Put the steps of a good analytical point in order.", items: ["Name the feature", "Quote an example", "Explain the effect on the reader"], orderLabel: "first to last", hints: ["Start by naming.", "Support with evidence.", "End with the effect."], explain: "Feature, example, effect." }
    ],
    reflect: R("Feature, example, effect", "Close reading", "The example"),
    parent: "Your child analysed how a writer's choices create effects, as in Cambridge AS English Language.",
    teacher: "Shows analysing language and structure and explaining effects rather than spotting features (Cambridge AS English Language 9093, Paper 1).",
    done: "Name the feature, quote it, explain the effect." },

  { ...CAM, id: "cam12-bio-enzymes", subject: "Biology", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    title: "Enzymes and activation energy", topic: "Biology: Enzymes",
    caps: "Cambridge International AS Level Biology (9700): Enzymes (mode of action, activation energy and factors affecting enzyme activity)",
    intention: "Today I am explaining how enzymes work and what affects their activity.", prompt: "Why does a high fever become dangerous?",
    lesson: [
      { h: "Biological catalysts", say: "Enzymes are proteins that act as biological catalysts. They lower the activation energy of reactions without being used up.", html: P("Enzyme + substrate → enzyme–substrate complex → enzyme + products") },
      { h: "The active site", say: "Each enzyme has an active site with a specific shape. In the induced-fit model, the active site changes shape slightly as the substrate binds.", html: P("Specific shape → specific substrate") },
      { h: "Temperature and pH", say: "Activity rises with temperature up to an optimum. Beyond it, bonds holding the enzyme's shape break, the active site changes, and the enzyme is denatured. Extreme pH also denatures enzymes.", html: chainRow(["Rise to optimum", "Too hot", "Active site changes", "Denatured"]) }
    ],
    example: { q: "Why does a high fever become dangerous?", steps: ["Body enzymes have an optimum near 37 °C.", "At high temperatures they start to denature.", "Vital reactions slow down."] },
    questions: [
      { type: "sort", q: "Match enzyme terms.", items: ["Activation energy", "Catalyst", "Active site"], bins: ["Energy barrier", "Binding region", "Speeds reaction"], answer: [0, 2, 1], hints: ["Separate a region from an energy requirement."], explain: "Activation energy → Energy barrier. Catalyst → Speeds reaction. Active site → Binding region." },
      { type: "mcq", q: "What happens when an enzyme is denatured?", options: ["Its active site changes shape so the substrate no longer fits", "It works faster", "It becomes a different enzyme", "It is used up in the reaction"], answer: 0, hints: ["Bonds holding its shape break.", "Shape matters for binding.", "The substrate can't fit."], explain: "Denaturing changes the active site, so the substrate can no longer bind." },
      { type: "mcq", q: "Why is each enzyme specific to one substrate?", options: ["Its active site has a complementary shape to that substrate", "It is made of sugar", "It is very large", "It changes into the product"], answer: 0, hints: ["Think about shape.", "Lock and key, or induced fit.", "Complementary shape."], explain: "The active site's shape is complementary to one substrate." },
      { type: "sort", q: "Sort the effects of raising the temperature.", items: ["From 20 °C to 37 °C", "From 37 °C to 60 °C"], bins: ["Activity increases", "Activity falls"], answer: [0, 1], hints: ["Body enzymes have an optimum near 37 °C.", "Below it, activity rises.", "Above it, enzymes denature."], explain: "Up to the optimum, activity rises; above it, the enzyme denatures and activity falls." }
    ],
    reflect: R("The active site", "Denaturing", "The fever example"),
    parent: "Your child explained how enzymes work and why temperature and pH matter, as in Cambridge AS Biology.",
    teacher: "Shows explaining enzyme action, specificity, activation energy and denaturation (Cambridge AS Biology 9700: Enzymes).",
    done: "Enzymes lower activation energy; too much heat or extreme pH denatures them." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "cam12-quadratics": w(["📈", "Quadratic", "an expression with x² as the highest power"], ["⛰️", "Vertex", "the turning point of a parabola"], ["🔎", "Discriminant", "b² − 4ac, which tells you how many roots there are"]),
    "cam12-language-analysis": w(["🖋️", "Style", "the way a writer uses language"], ["🎬", "Effect", "what a choice makes the reader feel or think"], ["🌬️", "Personification", "giving human actions to something that isn't human"]),
    "cam12-bio-enzymes": w(["🧬", "Enzyme", "a protein that speeds up reactions in living things"], ["🔑", "Active site", "the part of an enzyme where the substrate fits"], ["🔥", "Denatured", "changed in shape so it no longer works"])
  });
}
