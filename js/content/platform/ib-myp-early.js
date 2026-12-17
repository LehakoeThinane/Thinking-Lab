"use strict";

// ---------- IB Middle Years Programme, years 2 and 3 (Grades 7 and 8), for the new app only. Original content. ----------
// Grade 7 = MYP year 2, Grade 8 = MYP year 3 (ib-myp.js has years 4 and 5). Until now, CAPS lessons stood in at these
// grades. Each lesson opens with a statement of inquiry, key concept and global context. Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const IB = { curriculum: "IB" };
  const MA = { ...IB, subject: "Mathematics", domain: "Logical and Analytical Thinking" };
  const LL = { ...IB, subject: "Language and Literature", domain: "Communication and Expression" };
  const SC = { ...IB, subject: "Sciences", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration" };
  const SOI = (statement, concept, context) => ({ h: "Statement of inquiry", say: `Statement of inquiry: ${statement} Key concept: ${concept}. Global context: ${context}.`,
    html: P(`<b>Statement of inquiry:</b> ${statement}`) + P(`Key concept: <b>${concept}</b> · Global context: <b>${context}</b>`) });
  const myp = (year, subject, focus) => `IB MYP year ${year} ${subject}: ${focus}`;

  PLATFORM_UNITS.push(
  // ===================== GRADE 7 (MYP year 2) =====================
  { ...MA, id: "ib7-ratio", grade: 7, title: "Ratio and fair shares", topic: "Number: ratio and proportion", category: "Problem Solving",
    caps: myp(2, "Mathematics", "Number: ratio and proportion (criterion D: applying mathematics in real-life contexts)"),
    intention: "Today I am using ratios to share things fairly.", prompt: "Is 'equal' always the same as 'fair'?",
    lesson: [
      SOI("Relationships between quantities help communities share resources fairly.", "Relationships", "Fairness and development"),
      { h: "What a ratio says", say: "A ratio compares quantities. If two families share maize in the ratio 3 to 2, for every 3 bags the first family gets, the second gets 2.", html: P("3 : 2 → 5 parts in total") },
      { h: "Sharing in a ratio", say: "To share an amount in a ratio, add the parts, find the value of one part, then multiply.", html: chainRow(["Add the parts", "Amount ÷ parts", "Multiply"]) }
    ],
    example: { q: "Share 40 bags of maize in the ratio 3 : 2.", steps: ["3 + 2 = 5 parts.", "40 ÷ 5 = 8 bags per part.", "3 × 8 = 24 and 2 × 8 = 16."] },
    questions: [
      { type: "order", q: "Share R60 in the ratio 1 to 2. Order the steps to find the larger share.", items: ["Add 1 + 2 to get 3 parts", "Divide R60 by 3 to get R20", "Double R20 to get R40"], orderLabel: "first to last", hints: ["Find the value of one part first."], explain: "The larger share has two of the three parts." },
      { type: "sort", q: "Match each ratio to its simplest form.", items: ["12 : 8", "8 : 12", "12 : 4"], bins: ["3 : 1", "3 : 2", "2 : 3"], answer: [1, 2, 0], hints: ["Divide both sides by four."], explain: "Keep the two numbers in the same order as you divide." },
      { type: "num", q: "A recipe uses 2 cups of rice for 6 people. How many cups for 15 people?", answer: "5", options: ["5", "6", "4", "7.5"], hints: ["Find cups per person, or scale up.", "6 people → 2 cups, so 3 people → 1 cup.", "15 ÷ 3."], explain: "1 cup feeds 3 people, so 15 people need 5 cups." },
      { type: "mcq", q: "Two families share land in the ratio of their family sizes, 6 : 4. Why might this be fairer than sharing equally?", options: ["The larger family needs more food", "Ratios are always fair", "Equal shares are never allowed", "Smaller families don't need land"], answer: 0, hints: ["Think about needs.", "More people need more.", "Fairness and need."], explain: "Sharing by family size matches the land to each family's needs." }
    ],
    reflect: R("Adding the parts", "The statement of inquiry", "The example"),
    parent: "Your child used ratios to share amounts fairly, and discussed when 'fair' differs from 'equal'.",
    teacher: "Shows simplifying ratios, sharing in a given ratio and proportional reasoning in a real-life context (MYP year 2 Mathematics, criterion D).",
    done: "Add the parts, find one part, then multiply." },

  { ...LL, id: "ib7-ll-character", grade: 7, title: "How writers build a character", topic: "Analysing characterisation", category: "Communication",
    caps: myp(2, "Language and Literature", "analysing how writers create character through actions, speech and description (criterion A: analysing)"),
    intention: "Today I am explaining how a writer shows what a character is like.", prompt: "How can you tell what someone is like without being told?",
    lesson: [
      SOI("Writers make choices that shape how readers see characters and identities.", "Perspective", "Identities and relationships"),
      { h: "Show, don't tell", say: "Writers often show character through what a character does, says and thinks, and how others react, instead of telling us directly.", html: chainRow(["Actions", "Speech", "Thoughts", "Others' reactions"]) },
      { h: "Read closely", say: "Read this. Zola gave her last biscuit to the new girl, then said, 'I wasn't hungry anyway,' and looked away. What does this show?", html: `<div class="passage-text"><p>Zola gave her last biscuit to the new girl, then said, “I wasn't hungry anyway,” and looked away. <span class="muted">(a 2to.iQ text)</span></p></div>` }
    ],
    example: { q: "What does 'looked away' suggest about Zola?", steps: ["She doesn't want attention for being kind.", "She may be modest, or hiding that she was hungry.", "So she is generous and modest."] },
    questions: [
      { type: "sort", q: "Match each action to the trait it suggests.", items: ["Shares her last biscuit", "Waits calmly in a long queue", "Returns a lost wallet untouched"], bins: ["Patience", "Honesty", "Generosity"], answer: [2, 0, 1], hints: ["What does each choice tell us about the person?"], explain: "Sharing suggests generosity, waiting suggests patience and returning the wallet suggests honesty." },
      { type: "mcq", q: "She says 'I wasn't hungry anyway.' What might this suggest?", options: ["She is playing down her kindness", "She hates biscuits", "She is lying to be mean", "She is very hungry and angry"], answer: 0, hints: ["Why would she say it?", "She doesn't want the girl to feel bad.", "Playing it down."], explain: "She plays down her kindness so the new girl doesn't feel guilty." },
      { type: "sort", q: "Sort the lines by how they describe feelings.", items: ["His hands shook.", "He was nervous.", "She was delighted.", "She grinned from ear to ear."], bins: ["Tells", "Shows"], answer: [1, 0, 0, 1], hints: ["Which lines name a feeling directly?"], explain: "Actions show feelings. Naming the emotion tells the reader." }
    ],
    reflect: R("The four methods", "Close reading", "The example"),
    parent: "Your child analysed how a writer shows character through actions and speech.",
    teacher: "Shows inferring character from actions, speech and reactions, and distinguishing showing from telling (MYP year 2 Language and Literature, criterion A).",
    done: "Look at what characters do, say and think to see what they are like." },

  { ...SC, id: "ib7-sci-variables", grade: 7, title: "Planning an investigation", topic: "Inquiring and designing: variables",
    caps: myp(2, "Sciences", "inquiring and designing: independent, dependent and control variables (criterion B)"),
    intention: "Today I am identifying the variables in an investigation.", prompt: "How do you make sure a test is fair?",
    lesson: [
      SOI("Scientists control conditions to find reliable relationships in the natural world.", "Relationships", "Scientific and technical innovation"),
      { h: "Three kinds of variable", say: "The independent variable is what you change. The dependent variable is what you measure. Control variables are kept the same, so the test is fair.", html: chainRow(["Change: independent", "Measure: dependent", "Keep the same: control"]) },
      { h: "An example", say: "Does the amount of sunlight affect how tall bean plants grow? You change the sunlight, measure the height, and keep the water, soil and pot size the same.", html: P("Change sunlight → measure height → control water, soil, pot") }
    ],
    example: { q: "Investigation: Does water temperature affect how fast sugar dissolves? Name the variables.", steps: ["Independent: water temperature.", "Dependent: time for sugar to dissolve.", "Control: amount of sugar, amount of water, stirring."] },
    questions: [
      { type: "sort", q: "A class varies light and measures plant height with equal water. Match the variables.", items: ["Hours of light", "Plant height", "Amount of water"], bins: ["Measured", "Kept the same", "Changed on purpose"], answer: [2, 0, 1], hints: ["Find what the class measures at the end."], explain: "The class changes the light, measures height and keeps water constant." },
      { type: "mcq", q: "Why do scientists keep control variables the same?", options: ["So only one thing changes and the test is fair", "To save money", "Because they forgot to change them", "To make the experiment longer"], answer: 0, hints: ["Think about fairness.", "If many things change, you can't tell the cause.", "One change only."], explain: "Keeping other things the same makes sure only the independent variable could cause the result." },
      { type: "sort", q: "Sugar investigation: sort the variables.", items: ["Water temperature", "Time to dissolve", "Amount of sugar"], bins: ["Independent", "Dependent", "Control"], answer: [0, 1, 2], hints: ["What do you change?", "What do you measure?", "What do you keep the same?"], explain: "Temperature is changed, time is measured, and the amount of sugar is kept the same." }
    ],
    reflect: R("Change, measure, keep the same", "The statement of inquiry", "The example"),
    parent: "Your child learned to plan a fair test by identifying variables.",
    teacher: "Shows identifying independent, dependent and control variables when designing an investigation (MYP year 2 Sciences, criterion B).",
    done: "Change one thing, measure one thing, keep everything else the same." },

  // ===================== GRADE 8 (MYP year 3) =====================
  { ...MA, id: "ib8-linear-equations", grade: 8, title: "Solving linear equations", topic: "Algebra: linear equations", category: "Problem Solving",
    caps: myp(3, "Mathematics", "Algebra: forming and solving linear equations (criterion A: knowing and understanding)"),
    intention: "Today I am forming and solving linear equations.", prompt: "How can you find a missing number using balance?",
    lesson: [
      SOI("Representing situations as equations helps us find unknowns and make decisions.", "Logic", "Orientation in space and time"),
      { h: "Keep it balanced", say: "An equation is like a balance. Whatever you do to one side, do to the other.", html: P("2x + 3 = 11 → subtract 3 → 2x = 8 → divide by 2 → x = 4") },
      { h: "Forming an equation", say: "Turn words into algebra. A taxi charges R10 plus R5 per kilometre, and a trip cost R45. Then 10 plus 5k equals 45.", html: P("10 + 5k = 45") }
    ],
    example: { q: "Solve 10 + 5k = 45.", steps: ["Subtract 10: 5k = 35.", "Divide by 5: k = 7.", "The trip was 7 km."] },
    questions: [
      { type: "sort", q: "Match each equation to n.", items: ["3n = 15", "2n − 1 = 9", "n + 2 = 8"], bins: ["5", "6"], answer: [0, 0, 1], hints: ["Substitute the proposed value."], explain: "3n = 15 → 5. 2n − 1 = 9 → 5. n + 2 = 8 → 6." },
      { type: "order", q: "Solve 2(n + 1) = 14 by dividing first.", items: ["Divide both sides by 2", "Subtract 1 from 7", "Check 2 × (6 + 1)"], orderLabel: "first to last", hints: ["Undo the outside operation first."], explain: "Divide both sides by 2 → Subtract 1 from 7 → Check 2 × (6 + 1)." },
      { type: "mcq", q: "A number doubled, plus 6, is 20. Which equation matches?", options: ["2n + 6 = 20", "n + 6 = 20", "2(n + 6) = 20", "6n + 2 = 20"], answer: 0, hints: ["Doubled means 2n.", "Then add 6.", "2n + 6."], explain: "Double the number (2n), then add 6: 2n + 6 = 20." },
      { type: "num", q: "Solve 2n + 6 = 20. What is n?", answer: "7", options: ["7", "13", "14", "10"], hints: ["Subtract 6.", "2n = 14.", "Divide by 2."], explain: "2n = 14, so n = 7." }
    ],
    reflect: R("Keeping the balance", "Forming equations", "The taxi example"),
    parent: "Your child formed and solved linear equations from real situations.",
    teacher: "Shows forming linear equations from contexts and solving them using inverse operations (MYP year 3 Mathematics, criterion A).",
    done: "Do the same to both sides until the unknown is alone." },

  { ...LL, id: "ib8-ll-persuasion", grade: 8, title: "Persuasive speeches", topic: "Rhetoric in speeches", category: "Communication",
    caps: myp(3, "Language and Literature", "analysing persuasive techniques in speeches and creating a persuasive text (criteria A and C)"),
    intention: "Today I am spotting persuasive techniques and using them in my own writing.", prompt: "What makes a speech stick in your mind?",
    lesson: [
      SOI("Speakers use language deliberately to influence how audiences think and act.", "Communication", "Fairness and development"),
      { h: "Ethos, pathos, logos", say: "Persuasion appeals to trust in the speaker, called ethos; to feelings, called pathos; and to logic and evidence, called logos.", html: chainRow(["Ethos: trust", "Pathos: feelings", "Logos: logic"]) },
      { h: "Techniques", say: "Speakers use repetition, rhetorical questions, the rule of three and inclusive pronouns like 'we'.", html: `<div class="passage-text"><p>“We can clean this river. We can protect this river. We <i>will</i> protect this river. Who else will, if not us?” <span class="muted">(a 2to.iQ text)</span></p></div>` }
    ],
    example: { q: "Name two techniques in the river speech.", steps: ["'We can … We can … We will…' is repetition and the rule of three.", "'Who else will, if not us?' is a rhetorical question.", "'We' makes the audience feel included."] },
    questions: [
      { type: "sort", q: "Sort the speech devices.", items: ["Who wants polluted water?", "We can act together.", "Why wait any longer?"], bins: ["Rhetorical question", "Inclusive language"], answer: [0, 1, 0], hints: ["Look for questions intended to persuade."], explain: "Who wants polluted water? → Rhetorical question. We can act together. → Inclusive language. Why wait any longer? → Rhetorical question." },
      { type: "sort", q: "Match each appeal.", items: ["Personal story of loss", "Survey figures", "Cost calculation"], bins: ["Logos", "Pathos"], answer: [1, 0, 0], hints: ["Separate reasoning from emotion."], explain: "Personal story of loss → Pathos. Survey figures → Logos. Cost calculation → Logos." },
      { type: "mcq", q: "Why do speakers say 'we' instead of 'you'?", options: ["It makes the audience feel part of the cause", "It is shorter", "It sounds more formal", "It avoids responsibility"], answer: 0, hints: ["Think about belonging.", "We includes the speaker and audience.", "Inclusion."], explain: "'We' makes listeners feel included and responsible together." },
      { type: "mcq", q: "'Over 2 000 tonnes of plastic enter our rivers each year.' This appeals mainly to…", options: ["logos", "pathos", "ethos", "humour"], answer: 0, hints: ["It is a number.", "Numbers are evidence.", "Logos."], explain: "A statistic is evidence, so it appeals to logos." }
    ],
    reflect: R("Ethos, pathos, logos", "Spotting techniques", "The river speech"),
    parent: "Your child analysed persuasive speeches. Watch a short speech together and spot the techniques.",
    teacher: "Shows identifying rhetorical appeals and techniques and explaining their effect on an audience (MYP year 3 Language and Literature, criteria A and C).",
    done: "Persuasion uses trust, feeling and logic, with techniques like repetition and questions." },

  { ...SC, id: "ib8-sci-chemical-change", grade: 8, title: "Physical and chemical changes", topic: "Chemistry: physical and chemical change",
    caps: myp(3, "Sciences", "Chemistry: distinguishing physical and chemical changes from evidence (criterion A: knowing and understanding)"),
    intention: "Today I am using evidence to decide whether a change is physical or chemical.", prompt: "Can you un-bake a cake?",
    lesson: [
      SOI("Evidence from observations helps us explain how matter changes.", "Change", "Scientific and technical innovation"),
      { h: "Physical changes", say: "In a physical change, no new substance forms. Melting, freezing, dissolving and cutting are physical changes, and they can often be reversed.", html: P("Ice → water: still H₂O") },
      { h: "Chemical changes", say: "In a chemical change, new substances form. Evidence includes a gas being given off, a colour change, light or heat, or a new solid forming.", html: chainRow(["Gas bubbles", "Colour change", "Heat or light", "New solid"]) }
    ],
    example: { q: "Is rusting a physical or chemical change?", steps: ["Iron turns into reddish-brown rust.", "Rust is a new substance, iron oxide.", "So it is a chemical change."] },
    questions: [
      { type: "sort", q: "Sort these changes.", items: ["Melting ice", "Burning wood", "Dissolving salt", "Baking a cake"], bins: ["Physical", "Chemical"], answer: [0, 1, 0, 1], hints: ["Does a new substance form?", "Burning and baking make new substances.", "Melting and dissolving don't."], explain: "Melting and dissolving are physical; burning and baking are chemical." },
      { type: "sort", q: "Classify each change.", items: ["Iron rusting", "Ice melting", "Paper tearing"], bins: ["Physical", "Chemical"], answer: [1, 0, 0], hints: ["Look for a new substance."], explain: "Iron rusting → Chemical. Ice melting → Physical. Paper tearing → Physical." },
      { type: "mcq", q: "Why can't you 'un-bake' a cake?", options: ["New substances formed in a chemical change", "It is too hot", "The cake is too big", "Baking is a physical change"], answer: 0, hints: ["What happened to the ingredients?", "They reacted.", "New substances."], explain: "Baking is a chemical change: new substances formed and it can't easily be reversed." }
    ],
    reflect: R("Looking for evidence", "Sorting the changes", "The rust example"),
    parent: "Your child learned to tell physical and chemical changes apart using evidence. Spot both kinds while cooking.",
    teacher: "Shows classifying changes as physical or chemical using observable evidence (MYP year 3 Sciences, criterion A).",
    done: "New substance? Chemical change. Same substance? Physical change." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "ib7-ratio": w(["⚖️", "Ratio", "a way of comparing two amounts"], ["🧩", "Part", "one of the equal pieces in a ratio"], ["🤝", "Fair", "right for everyone's needs"]),
    "ib7-ll-character": w(["🎭", "Character", "a person in a story"], ["👀", "Show, don't tell", "let actions reveal feelings instead of naming them"], ["💭", "Infer", "work something out from clues"]),
    "ib7-sci-variables": w(["🔧", "Independent variable", "the thing you change"], ["📏", "Dependent variable", "the thing you measure"], ["🔒", "Control variable", "something you keep the same"]),
    "ib8-linear-equations": w(["⚖️", "Equation", "a statement that two things are equal"], ["❓", "Unknown", "the number you are trying to find"], ["🔄", "Inverse operation", "the opposite operation, like subtract for add"]),
    "ib8-ll-persuasion": w(["📣", "Persuade", "get someone to agree or act"], ["❔", "Rhetorical question", "a question asked to make people think, not to be answered"], ["🧠", "Logos", "persuading with logic and evidence"]),
    "ib8-sci-chemical-change": w(["🧪", "Chemical change", "a change that makes a new substance"], ["🧊", "Physical change", "a change where no new substance forms"], ["🔍", "Evidence", "what you observe that supports an idea"])
  });
}
