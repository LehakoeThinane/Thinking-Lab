"use strict";

// ---------- IEB lessons for the new app only. Original content. ----------
// IEB learners keep every CAPS lesson; these come on top. They practise what IEB examines differently: reasoning in
// unfamiliar problems, source-based and data questions, and judging claims. Advanced Programme Mathematics is an extra
// subject, shown to IEB learners unless they take Mathematical Literacy.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const IEB = { curriculum: "IEB" };
  const MA = { ...IEB, subject: "Mathematics", domain: "Logical and Analytical Thinking" };
  const EN = { ...IEB, subject: "English Home Language", domain: "Communication and Expression" };
  const LS = { ...IEB, subject: "Life Sciences", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration" };
  const AP = { ...IEB, subject: "Advanced Programme Mathematics", domain: "Logical and Analytical Thinking" };
  const READ = html => ({ h: "Read the source", say: "Read the source, or press Read aloud to hear it part by part.", html });
  const ieb = (subject, focus) => `IEB ${subject} (CAPS content, IEB assessment): ${focus}`;
  const apm = focus => `IEB Advanced Programme Mathematics: ${focus}`;

  const CARTOON = `<div class="passage-text"><p><b>Source: a cartoon, described</b> <span class="muted">(a 2to.iQ text)</span></p>
<p>A huge billboard reads <b>"SAVE WATER. SAVE LIVES."</b> Beneath it, a sprinkler is watering the billboard company's perfect green lawn at midday. A thin learner walks past carrying two buckets from a communal tap. The caption reads: <i>"We're all in this together."</i></p></div>`;
  const EDITORIAL = `<div class="passage-text"><p><b>Source: from a community newspaper editorial</b> <span class="muted">(a 2to.iQ text)</span></p>
<p>The so-called experts want us to believe that load-shedding schedules are fair. Ordinary residents know better. Every week, the leafy suburbs seem to get their power back first, while our township waits in the dark. It is time for the municipality to stop hiding behind spreadsheets and tell us the truth.</p></div>`;
  const POEM = `<div class="passage-text"><p><b>Inheritance</b> <span class="muted">(a 2to.iQ poem)</span></p>
<p>My grandmother's hands were maps:<br>rivers of blue under paper skin,<br>a scar where the paraffin stove<br>once argued with her.</p>
<p>She never wrote a letter in her life,<br>yet every recipe I know<br>is written in the margins of her palms,<br>and I am still learning to read them.</p></div>`;
  const CLAIM = `<div class="passage-text"><p><b>Source: a social-media post</b> <span class="muted">(made up)</span></p>
<p>"Scientists PROVE that drinking 3 cups of rooibos tea a day stops heart disease! A study of 40 people found that tea drinkers had lower blood pressure after 2 weeks. Share before Big Pharma deletes this!"</p></div>`;

  PLATFORM_UNITS.push(
  // ===================== GRADE 10 =====================
  { ...MA, id: "ieb10-ma-patterns", grade: 10, title: "Explaining a pattern", topic: "Reasoning in unfamiliar problems", category: "Pattern Thinking",
    caps: ieb("Mathematics", "Grade 10 number patterns, with emphasis on generalising and justifying in unfamiliar contexts"),
    intention: "Today I am finding a rule for a pattern and explaining why it works.", prompt: "How do you know a pattern will continue?",
    lesson: [
      { h: "Unfamiliar, not impossible", say: "IEB papers often set problems you have never seen before. Start by trying small cases, record them in a table, and look for what changes each time.", html: chainRow(["Try small cases", "Make a table", "Spot the change"]) },
      { h: "Finding the rule", say: "Matchstick squares in a row: 1 square uses 4 matches, 2 squares use 7, 3 squares use 10. Each new square adds 3, so the rule is 3n plus 1.", html: P("Squares: 1, 2, 3 → matches: 4, 7, 10") + P("Rule: <b>3n + 1</b>") },
      { h: "Explaining why", say: "A rule is stronger when you explain it from the picture. The first square needs one extra match to start, and each square then adds 3 new matches.", html: P("Explain the rule from the <b>structure</b>, not only from the numbers.") }
    ],
    example: { q: "Using 3n + 1, how many matches make 20 squares in a row?", steps: ["Substitute n = 20.", "3 × 20 + 1.", "61 matches."] },
    questions: [
      { type: "sort", q: "Match n to 3n + 1.", items: ["n is 2", "n is 10", "n is 5"], bins: ["31", "16", "7"], answer: [2, 0, 1], hints: ["Multiply then add."], explain: "n is 2 → 7. n is 10 → 31. n is 5 → 16." },
      { type: "order", q: "Order terms of 4n + 1 starting at n = 3.", items: ["13", "17", "21", "25"], orderLabel: "first to last", hints: ["Add four each time."], explain: "13 → 17 → 21 → 25." },
      { type: "sort", q: "Group patterns by common difference.", items: ["2, 6, 10", "1, 4, 7", "5, 9, 13"], bins: ["4", "3"], answer: [0, 1, 0], hints: ["Subtract consecutive terms."], explain: "2, 6, 10 → 4. 1, 4, 7 → 3. 5, 9, 13 → 4." },
      { type: "num", q: "With 3n + 1, how many squares can you make with exactly 100 matches?", answer: "33", options: ["33", "34", "100", "30"], hints: ["Solve 3n + 1 = 100.", "3n = 99.", "n = 33."], explain: "3n + 1 = 100 gives n = 33." },
      { type: "mcq", q: "Why is explaining the rule from the picture stronger than only checking numbers?", options: ["It shows why the rule always works, not just for the cases tried", "It is faster", "Pictures are always correct", "Examiners don't read numbers"], answer: 0, hints: ["A few cases could be a coincidence.", "The structure explains it.", "Always works."], explain: "Explaining from the structure shows the rule works for every case." }
    ],
    reflect: R("Trying small cases", "Making a table", "Explaining from the picture"),
    parent: "Your child found and explained the rule behind a pattern, as IEB papers ask.",
    teacher: "Shows generalising linear patterns, solving for n, and justifying a rule from the structure of the problem.",
    done: "Try small cases, find the rule, then explain why it works." },

  { ...MA, id: "ieb10-ma-geometry-proof", grade: 10, title: "Justifying in geometry", topic: "Euclidean geometry: reasoning", category: "Problem Solving",
    caps: ieb("Mathematics", "Grade 10 Euclidean geometry, with emphasis on giving reasons for every statement"),
    intention: "Today I am writing geometry answers with a reason for every step.", prompt: "Why might a correct answer still lose marks?",
    lesson: [
      { h: "Statement and reason", say: "In geometry, every statement needs a reason. Write the statement, then the reason in brackets, using the accepted wording.", html: P("∠A = 70° <b>(vertically opposite ∠s)</b>") },
      { h: "Common reasons", say: "Angles on a straight line add up to 180 degrees. Angles in a triangle add up to 180 degrees. With parallel lines, alternate angles are equal and co-interior angles add up to 180 degrees.", html: chainRow(["∠s on a str line", "∠s in a △", "alt ∠s, AB ∥ CD", "co-int ∠s"]) },
      { h: "Building a chain", say: "In unfamiliar diagrams, work forwards from what you know. Each new angle you find, with its reason, can unlock the next one.", html: P("Known → reason → new angle → reason → answer") }
    ],
    example: { q: "AB ∥ CD. A transversal makes ∠1 = 65° at AB. Find the alternate angle at CD.", steps: ["The lines are parallel.", "Alternate angles are equal.", "The angle is 65° (alt ∠s, AB ∥ CD)."] },
    questions: [
      { type: "sort", q: "Match complementary angles.", items: ["Given 45°", "Given 20°", "Given 35°"], bins: ["55°", "70°", "45°"], answer: [2, 1, 0], hints: ["Subtract from 90°."], explain: "Given 45° → 45°. Given 20° → 70°. Given 35° → 55°." },
      { type: "sort", q: "Match equal base angles to the apex angle of an isosceles triangle.", items: ["40° each", "55° each", "70° each"], bins: ["70°", "40°", "100°"], answer: [2, 0, 1], hints: ["Subtract both base angles from 180°."], explain: "40° each → 100°. 55° each → 70°. 70° each → 40°." },
      { type: "order", q: "Build a proof for an isosceles triangle with apex 40°.", items: ["Subtract 40° from 180°", "Set the equal base angles to half the remainder", "Conclude each is 70°"], orderLabel: "first to last", hints: ["Use the angle sum and equal sides."], explain: "Subtract 40° from 180° → Set the equal base angles to half the remainder → Conclude each is 70°." },
      { type: "mcq", q: "Which answer earns full marks?", options: ["∠B = 40° (∠s in a △)", "∠B = 40°", "∠B = 40° because I worked it out", "40"], answer: 0, hints: ["Every statement needs a reason.", "Use the accepted wording.", "The first."], explain: "It gives the statement and the accepted reason." },
      { type: "mcq", q: "When must you state that lines are parallel in your reason?", options: ["When using alternate, corresponding or co-interior angles", "Never", "Only in triangles", "Only for straight lines"], answer: 0, hints: ["Some angle facts only work with parallel lines.", "Which ones?", "Alternate, corresponding, co-interior."], explain: "These angle facts depend on the lines being parallel." }
    ],
    reflect: R("Writing a reason for each step", "Knowing the accepted wording", "Working forwards from what I know"),
    parent: "Your child practised giving a reason for every step in geometry.",
    teacher: "Shows using angle relationships with correctly stated reasons and constructing chains of reasoning in unfamiliar diagrams.",
    done: "Every statement needs a reason, in the accepted wording." },

  { ...EN, id: "ieb10-en-visual", grade: 10, title: "Reading a visual source", topic: "Visual literacy: satire", category: "Reflection",
    caps: ieb("English Home Language", "Grade 10 visual literacy, with emphasis on irony and critical comment in unseen sources"),
    intention: "Today I am analysing how a cartoon uses irony to criticise.", prompt: "Have you seen a cartoon that made a serious point?",
    passage: CARTOON,
    lesson: [
      READ(CARTOON),
      { h: "Irony", say: "Irony is when what is said or shown is the opposite of what is really happening. The billboard says save water, while the company wastes water on its lawn.", html: P("Message: <b>save water</b>. Reality: <b>wasting water</b>.") },
      { h: "Who is criticised?", say: "Satire uses humour or irony to criticise. Here the target is the company, and anyone who preaches to others while doing the opposite.", html: chainRow(["Target", "Technique", "Message"]) }
    ],
    example: { q: "Explain the irony of the caption 'We're all in this together.'", steps: ["The caption claims everyone shares the burden.", "The cartoon shows the company wasting water while a poor learner carries buckets.", "The caption is ironic: they are clearly not in it together."] },
    questions: [
      { type: "sort", q: "Separate visible details from interpretation.", items: ["Billboard", "Hypocrisy", "Sprinkler"], bins: ["Visible", "Interpretation"], answer: [0, 1, 0], hints: ["What is directly drawn?"], explain: "Billboard → Visible. Hypocrisy → Interpretation. Sprinkler → Visible." },
      { type: "sort", q: "Group water-use examples.", items: ["Leaving taps running unused", "Repairing leaks", "Watering at midday in hot sun"], bins: ["Wasteful", "Conserving"], answer: [0, 1, 0], hints: ["Consider avoidable losses."], explain: "Leaving taps running unused → Wasteful. Repairing leaks → Conserving. Watering at midday in hot sun → Wasteful." },
      { type: "sort", q: "Connect the cartoon’s contrasting details.", items: ["Learner carries buckets", "Company waters a lawn", "Hand-carried water"], bins: ["Privilege", "Burden"], answer: [1, 0, 1], hints: ["Who does the work?"], explain: "Learner carries buckets → Burden. Company waters a lawn → Privilege. Hand-carried water → Burden." },
      { type: "mcq", q: "What is satire?", options: ["Using humour or irony to criticise", "A true news report", "A type of poem", "An advert"], answer: 0, hints: ["Cartoons often do it.", "It criticises.", "Through humour or irony."], explain: "Satire criticises through humour or irony." },
      { type: "mcq", q: "Which answer best analyses the caption?", options: ["The caption is ironic, because the cartoon shows the burden falls unequally.", "The caption is nice.", "The caption says we are together.", "There is a caption at the bottom."], answer: 0, hints: ["Analysis explains how and why.", "Not just what it says.", "The first."], explain: "It names the technique and explains its effect." }
    ],
    reflect: R("Spotting the contrast", "Naming the target", "Explaining the irony"),
    parent: "Your child analysed how a cartoon uses irony to criticise.",
    teacher: "Shows interpreting visual texts, identifying irony and satirical targets, and analysing contrasts in unseen sources.",
    done: "Find the contrast, name the target, and explain the irony." },

  { ...EN, id: "ieb10-en-bias", grade: 10, title: "Language, bias and manipulation", topic: "Critical language awareness", category: "Flexible Thinking",
    caps: ieb("English Home Language", "Grade 10 critical language awareness: bias, emotive language and manipulation"),
    intention: "Today I am spotting how language is used to persuade and manipulate.", prompt: "How can the same event be told in two very different ways?",
    passage: EDITORIAL,
    lesson: [
      READ(EDITORIAL),
      { h: "Emotive and loaded words", say: "Writers choose words that carry feelings. Calling people the so-called experts mocks them, and waits in the dark makes us feel sympathy.", html: chainRow(["so-called experts", "waits in the dark", "hiding behind spreadsheets"]) },
      { h: "Evidence or impression?", say: "Ask what evidence is given. The word seem shows the writer has an impression, not proof. Strong criticism needs facts.", html: P("Ask: <b>what is the evidence?</b>") }
    ],
    example: { q: "What is the effect of 'hiding behind spreadsheets'?", steps: ["Hiding suggests dishonesty.", "Spreadsheets suggests cold numbers instead of people.", "It makes the municipality seem secretive and uncaring."] },
    questions: [
      { type: "sort", q: "Separate fact from judgement.", items: ["The vote was on Monday.", "The plan is excellent.", "The idea is ridiculous."], bins: ["Checkable", "Judgement"], answer: [0, 1, 1], hints: ["Which statement could records verify?"], explain: "The vote was on Monday. → Checkable. The plan is excellent. → Judgement. The idea is ridiculous. → Judgement." },
      { type: "sort", q: "Group words by certainty.", items: ["Might", "Definitely", "Seem"], bins: ["Tentative", "Certain"], answer: [0, 1, 0], hints: ["Listen for hesitation."], explain: "Might → Tentative. Definitely → Certain. Seem → Tentative." },
      { type: "order", q: "Rank evidence for a school-wide trend from weakest to strongest.", items: ["A guess", "One documented case", "A representative school survey"], orderLabel: "first to last", hints: ["Consider coverage and evidence."], explain: "A guess → One documented case → A representative school survey." },
      { type: "mcq", q: "'Ordinary residents know better' appeals to…", options: ["a sense of shared identity against the experts", "scientific evidence", "humour", "the law"], answer: 0, hints: ["Who are 'ordinary residents'?", "Us, the readers.", "Us against them."], explain: "It builds a shared 'us' against the experts." },
      { type: "mcq", q: "Which statement is most balanced?", options: ["Some residents believe the schedule favours certain areas, and want the data published.", "The municipality are liars.", "Experts are useless.", "Everyone knows it's unfair."], answer: 0, hints: ["Balanced means fair to both sides.", "No loaded words.", "The first."], explain: "It reports the concern without loaded language." }
    ],
    reflect: R("Finding loaded words", "Asking for evidence", "Rewriting in a balanced way"),
    parent: "Your child spotted bias and emotive language in an editorial.",
    teacher: "Shows identifying loaded and emotive language, distinguishing evidence from impression, and producing balanced alternatives.",
    done: "Spot the loaded words, ask for evidence, and say it fairly." },

  { ...LS, id: "ieb10-ls-graphs", grade: 10, title: "Reading a scientific source", topic: "Data-based questions: graphs",
    caps: ieb("Life Sciences", "Grade 10 scientific skills: reading and interpreting graphs in unseen sources"),
    intention: "Today I am reading a graph carefully and describing the trend.", prompt: "What do you look at first on a graph?",
    lesson: [
      { h: "Read before you answer", say: "Start with the title, the axes, the units and the scale. Many marks are lost by misreading the scale.", html: chainRow(["Title", "Axes and units", "Scale", "Trend"]) },
      { h: "Describing a trend", say: "Describe the overall pattern and give data from the graph. For example: as temperature increases from 10 to 35 degrees Celsius, the rate of photosynthesis increases from 4 to 20 units.", html: P("Trend + <b>data from the graph</b>") },
      { h: "Explain, don't just describe", say: "If the question asks you to explain, give the biological reason, not only the pattern. Enzymes work faster as temperature increases, up to their optimum.", html: P("Describe = <b>what</b>. Explain = <b>why</b>.") }
    ],
    example: { q: "A graph shows heart rate rising from 70 to 140 beats per minute during 5 minutes of exercise. Describe and explain.", steps: ["Describe: heart rate doubles, from 70 to 140 beats per minute.", "Explain: muscles need more oxygen and glucose during exercise.", "So the heart pumps faster to deliver more blood."] },
    questions: [
      { type: "sort", q: "Match graph parts to purposes.", items: ["Scale", "Title", "Axis label"], bins: ["Topic", "Variable", "Intervals"], answer: [2, 0, 1], hints: ["What tells you how far apart values are?"], explain: "Scale → Intervals. Title → Topic. Axis label → Variable." },
      { type: "sort", q: "Group graph trends as x increases.", items: ["Line rises", "Line falls", "Line stays level"], bins: ["Increase", "Decrease", "No change"], answer: [0, 1, 2], hints: ["Read left to right."], explain: "Line rises → Increase. Line falls → Decrease. Line stays level → No change." },
      { type: "order", q: "Order a graph explanation.", items: ["Describe the trend", "Quote values supporting the trend", "Explain the biological reason"], orderLabel: "first to last", hints: ["Separate observation from explanation."], explain: "Describe the trend → Quote values supporting the trend → Explain the biological reason." },
      { type: "num", q: "Heart rate rises from 70 to 140 beats per minute. By how many beats per minute did it increase?", answer: "70", options: ["70", "140", "210", "2"], hints: ["Subtract.", "140 − 70.", "70."], explain: "140 − 70 = 70 beats per minute." },
      { type: "mcq", q: "On a graph, each small square on the y-axis is 2 units, not 1. What is the risk?", options: ["Reading values wrongly if you assume 1 unit per square", "No risk", "The graph is broken", "The x-axis changes"], answer: 0, hints: ["Check the scale.", "Misreading.", "Wrong values."], explain: "Assuming the wrong scale gives wrong readings." }
    ],
    reflect: R("Checking the scale", "Quoting data", "Describing then explaining"),
    parent: "Your child practised reading graphs carefully and explaining trends.",
    teacher: "Shows interpreting axes and scales, describing trends with data, and distinguishing description from explanation.",
    done: "Check the axes and scale, describe with data, then explain with biology." },

  { ...LS, id: "ieb10-ls-investigation", grade: 10, title: "Planning an investigation", topic: "Scientific investigation",
    caps: ieb("Life Sciences", "Grade 10 scientific investigation: aim, hypothesis, variables, validity and reliability"),
    intention: "Today I am planning a valid and reliable investigation.", prompt: "How would you test whether music helps plants grow?",
    lesson: [
      { h: "Aim and hypothesis", say: "The aim says what you are investigating. The hypothesis is a prediction you can test. For example: seeds kept at 25 degrees Celsius will germinate faster than seeds kept at 10 degrees Celsius.", html: P("Aim: <b>to investigate…</b> · Hypothesis: <b>a testable prediction</b>") },
      { h: "Validity", say: "An investigation is valid if it tests what it claims to. Change only one variable, and keep everything else the same.", html: P("Valid: tests the <b>right thing</b>, fairly.") },
      { h: "Reliability", say: "Results are reliable if they can be repeated. Use large samples and repeat the investigation, then calculate averages.", html: P("Reliable: <b>repeat</b> and use <b>large samples</b>.") }
    ],
    example: { q: "Plan: does temperature affect how fast seeds germinate?", steps: ["Independent: temperature. Dependent: time to germinate.", "Fixed: the type of seed, the amount of water, light and soil.", "Use 20 seeds at each temperature and repeat, to improve reliability."] },
    questions: [
      { type: "sort", q: "Match roles in a seed temperature test.", items: ["Time to germinate", "Water per seed", "Temperature"], bins: ["Change", "Measure", "Keep constant"], answer: [1, 2, 0], hints: ["Identify the outcome."], explain: "Time to germinate → Measure. Water per seed → Keep constant. Temperature → Change." },
      { type: "sort", q: "Match methods to goals.", items: ["Use more replicates", "Repeat trials", "Control other variables"], bins: ["Reliability", "Validity"], answer: [0, 0, 1], hints: ["Which actions test consistency?"], explain: "Use more replicates → Reliability. Repeat trials → Reliability. Control other variables → Validity." },
      { type: "order", q: "Order a fair investigation.", items: ["Write a testable hypothesis", "Set up controlled comparisons", "Collect observations", "Compare results with the prediction"], orderLabel: "first to last", hints: ["Plan before collecting evidence."], explain: "Write a testable hypothesis → Set up controlled comparisons → Collect observations → Compare results with the prediction." },
      { type: "mcq", q: "What is the dependent variable when testing temperature on germination?", options: ["Time to germinate", "Temperature", "Type of seed", "Amount of water"], answer: 0, hints: ["What do you measure?", "How long it takes.", "Time to germinate."], explain: "You measure the time to germinate." },
      { type: "mcq", q: "Why repeat the investigation?", options: ["To check the results are consistent", "To use more seeds", "To change the aim", "Because it is fun"], answer: 0, hints: ["Will you get the same result?", "Consistency.", "Reliability."], explain: "Repeating checks that results are consistent." }
    ],
    reflect: R("Writing the hypothesis", "Validity versus reliability", "Choosing what to keep the same"),
    parent: "Your child planned a fair, repeatable science investigation.",
    teacher: "Shows formulating aims and hypotheses, identifying variables, and distinguishing validity from reliability.",
    done: "Valid: test the right thing fairly. Reliable: repeat with large samples." },

  // ===================== GRADE 11 =====================
  { ...MA, id: "ieb11-ma-functions-context", grade: 11, title: "Functions in context", topic: "Modelling with functions", category: "Problem Solving",
    caps: ieb("Mathematics", "Grade 11 functions, with emphasis on interpreting graphs and parameters in real contexts"),
    intention: "Today I am interpreting a parabola in a real situation.", prompt: "What shape does a ball make when you throw it?",
    lesson: [
      { h: "A parabola in context", say: "The height of a ball is h equals minus 5 t squared plus 20 t, where t is time in seconds. The negative sign means the parabola opens downwards: the ball goes up, then comes down.", html: P("h = −5t² + 20t") },
      { h: "Key points mean something", say: "The turning point is the maximum height. The t-intercepts show when the ball is at ground level. Always say what each point means in the context.", html: chainRow(["Turning point: highest point", "t-intercepts: on the ground"]) },
      { h: "Finding the turning point", say: "For a parabola a t squared plus b t, the turning point is at t equals minus b over 2a. Here that is minus 20 over minus 10, which is 2 seconds.", html: P("t = −b ÷ 2a = −20 ÷ (−10) = <b>2 s</b>") }
    ],
    example: { q: "Find the maximum height of h = −5t² + 20t.", steps: ["The turning point is at t = 2 s.", "h = −5(2)² + 20(2) = −20 + 40.", "The maximum height is 20 m."] },
    questions: [
      { type: "sort", q: "Group parabolas by direction.", items: ["−t²", "−5t² + 20t", "t² − 1"], bins: ["Down", "Up"], answer: [0, 0, 1], hints: ["Check the leading coefficient."], explain: "−t² → Down. −5t² + 20t → Down. t² − 1 → Up." },
      { type: "order", q: "Find the peak time for h = −5t² + 20t using its roots.", items: ["Factor as 5t(4 − t)", "Find times 0 and 4", "Take their midpoint"], orderLabel: "first to last", hints: ["Use symmetry."], explain: "The peak occurs at 2 seconds." },
      { type: "order", q: "Order the flight events.", items: ["Launch at t = 0", "Peak at t = 2", "Landing at t = 4"], orderLabel: "first to last", hints: ["Follow increasing time."], explain: "Launch at t = 0 → Peak at t = 2 → Landing at t = 4." },
      { type: "mcq", q: "What does the turning point represent here?", options: ["The ball's maximum height and when it happens", "The start of the throw", "Where the ball lands", "The speed of the ball"], answer: 0, hints: ["The highest point.", "Of the ball's path.", "Maximum height."], explain: "It gives the maximum height and its time." },
      { type: "mcq", q: "Why is only t > 0 sensible here?", options: ["Time after the throw can't be negative", "Parabolas are always positive", "The ball is heavy", "It is a rule of algebra"], answer: 0, hints: ["Think about the context.", "Time starts at the throw.", "No negative time."], explain: "In this context, time starts at 0." }
    ],
    reflect: R("Linking points to the context", "Using t = −b ÷ 2a", "Factorising to find roots"),
    parent: "Your child used a parabola to work out the height and flight time of a ball.",
    teacher: "Shows interpreting a quadratic model, finding and interpreting turning points and roots, and applying contextual restrictions.",
    done: "Every key point on the graph means something in the real situation." },

  { ...MA, id: "ieb11-ma-probability", grade: 11, title: "Probability: dependent or independent?", topic: "Probability: reasoning", category: "Flexible Thinking",
    caps: ieb("Mathematics", "Grade 11 probability: Venn diagrams, independent and mutually exclusive events, with justification"),
    intention: "Today I am deciding whether events are independent, and proving it.", prompt: "Does today's weather change the chance of tomorrow's?",
    lesson: [
      { h: "Mutually exclusive", say: "Two events are mutually exclusive if they can't happen together. Then P of A or B equals P of A plus P of B.", html: P("Mutually exclusive: P(A and B) = 0") },
      { h: "Independent", say: "Two events are independent if one doesn't change the chance of the other. Then P of A and B equals P of A times P of B.", html: P("Independent: P(A and B) = P(A) × P(B)") },
      { h: "Proving it", say: "IEB questions often ask you to prove independence. Calculate P of A times P of B, and compare it with P of A and B. If they are equal, the events are independent.", html: P("Compare <b>P(A) × P(B)</b> with <b>P(A and B)</b>.") }
    ],
    example: { q: "P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. Are A and B independent?", steps: ["P(A) × P(B) = 0.5 × 0.4 = 0.2.", "P(A and B) = 0.2.", "They are equal, so A and B are independent."] },
    questions: [
      { type: "sort", q: "Match independent event probabilities to their intersection.", items: ["0.3 and 0.4", "0.6 and 0.5", "0.2 and 0.5"], bins: ["0.12", "0.30", "0.10"], answer: [0, 1, 2], hints: ["Multiply the probabilities."], explain: "0.3 and 0.4 → 0.12. 0.6 and 0.5 → 0.30. 0.2 and 0.5 → 0.10." },
      { type: "sort", q: "For P(A) = 0.6 and P(B) = 0.5, classify intersections.", items: ["0.20", "0.30", "0.40"], bins: ["Independent", "Dependent"], answer: [1, 0, 1], hints: ["Compare with the product."], explain: "0.20 → Dependent. 0.30 → Independent. 0.40 → Dependent." },
      { type: "order", q: "Find the union for probabilities 0.4 and 0.35 with overlap 0.1.", items: ["Add the probabilities", "Subtract the overlap from 0.75", "Report 0.65"], orderLabel: "first to last", hints: ["Count the overlap only once."], explain: "Add the probabilities → Subtract the overlap from 0.75 → Report 0.65." },
      { type: "mcq", q: "Can two events with non-zero probabilities be both independent and mutually exclusive?", options: ["No", "Yes, always", "Only with coins", "Only with dice"], answer: 0, hints: ["Mutually exclusive: P(A and B) = 0.", "Independent: P(A and B) = P(A) × P(B) > 0.", "They contradict."], explain: "If both probabilities are above 0, the product can't be 0." },
      { type: "mcq", q: "Rolling a 6 on a dice, then tossing heads on a coin. These events are…", options: ["independent", "mutually exclusive", "the same event", "impossible"], answer: 0, hints: ["Does the dice affect the coin?", "No.", "Independent."], explain: "One doesn't affect the other." }
    ],
    reflect: R("Comparing the two values", "Mutually exclusive versus independent", "Writing the conclusion"),
    parent: "Your child tested whether events are independent and proved it with calculations.",
    teacher: "Shows distinguishing independent and mutually exclusive events and justifying independence numerically.",
    done: "Independent if P(A) × P(B) = P(A and B). Show the comparison." },

  { ...EN, id: "ieb11-en-text-visual", grade: 11, title: "Comparing a text and an image", topic: "Comparative analysis", category: "Reflection",
    caps: ieb("English Home Language", "Grade 11 comparative analysis of a written text and a visual source"),
    intention: "Today I am comparing how a poem and an image present the same idea.", prompt: "Which tells a story better, a picture or words?",
    passage: POEM,
    lesson: [
      READ(POEM),
      { h: "The image", say: "Imagine a photograph: an old woman's hands, close up, holding a wooden spoon over a pot. The light falls on the lines and scars of her skin.", html: P("<b>Image (described):</b> close-up of an old woman's hands, holding a wooden spoon over a pot; light on the lines and scars.") },
      { h: "Comparing", say: "Both present hands as carrying history. The poem uses metaphor, hands as maps and margins, while the photograph uses close-up framing and light. Compare the idea, then the methods.", html: chainRow(["Shared idea", "Poem's methods", "Image's methods"]) }
    ],
    example: { q: "Compare how both texts present the grandmother's hands.", steps: ["Shared idea: her hands hold her life story and knowledge.", "The poem uses the map and margin metaphors.", "The image uses a close-up and light to draw attention to scars and lines."] },
    questions: [
      { type: "sort", q: "Group details by medium.", items: ["Line break", "Camera angle", "Stanza"], bins: ["Poem", "Photograph"], answer: [0, 1, 0], hints: ["Look for written or visual form."], explain: "Line break → Poem. Camera angle → Photograph. Stanza → Poem." },
      { type: "sort", q: "Match ways of passing on knowledge.", items: ["Writing a letter", "Telling a story", "Reciting from memory"], bins: ["Oral", "Written"], answer: [1, 0, 0], hints: ["How is the message delivered?"], explain: "Writing a letter → Written. Telling a story → Oral. Reciting from memory → Oral." },
      { type: "order", q: "Move from a wide shot to a close-up.", items: ["The entire room", "The seated woman", "The lines on her hands"], orderLabel: "first to last", hints: ["Narrow the frame."], explain: "The entire room → The seated woman → The lines on her hands." },
      { type: "mcq", q: "Which sentence compares rather than just describes?", options: ["While the poem uses metaphor, the photograph uses light to reveal the same history.", "The poem has two stanzas.", "The photo shows hands.", "Both are good."], answer: 0, hints: ["Comparison links both texts.", "Look for 'while'.", "The first."], explain: "It links the methods of both texts to one idea." },
      { type: "mcq", q: "What does 'I am still learning to read them' suggest?", options: ["The speaker is still discovering what the grandmother taught", "The speaker can't read", "The hands have words", "The grandmother is still teaching reading"], answer: 0, hints: ["Reading the palms is a metaphor.", "Understanding her legacy.", "Still discovering."], explain: "The speaker is still understanding her grandmother's legacy." }
    ],
    reflect: R("Finding the shared idea", "Comparing methods", "Using comparison words"),
    parent: "Your child compared how a poem and an image present the same idea.",
    teacher: "Shows identifying shared themes across a written and a visual text and comparing literary and visual techniques.",
    done: "Find the shared idea, then compare how each text presents it." },

  { ...EN, id: "ieb11-en-argument-eval", grade: 11, title: "Evaluating an argument", topic: "Critical reading: fallacies", category: "Flexible Thinking",
    caps: ieb("English Home Language", "Grade 11 critical reading: evaluating arguments and identifying fallacies"),
    intention: "Today I am testing whether an argument holds up.", prompt: "Have you ever won an argument without really being right?",
    lesson: [
      { h: "Claim, reason, evidence", say: "A sound argument makes a claim, gives reasons and supports them with evidence. Weak arguments skip the evidence or use tricks instead.", html: chainRow(["Claim", "Reason", "Evidence"]) },
      { h: "Common fallacies", say: "A fallacy is a flaw in reasoning. An ad hominem attacks the person instead of the argument. A false dilemma pretends there are only two options. A hasty generalisation draws a big conclusion from too few examples.", html: chainRow(["Ad hominem", "False dilemma", "Hasty generalisation"]) },
      { h: "Evaluating", say: "To evaluate, say whether the reasoning is sound, name any flaw, and explain how it weakens the argument.", html: P("Name the flaw, then explain <b>why it weakens</b> the argument.") }
    ],
    example: { q: "'You can't trust Thandi's idea about recycling; she drives a big car.' Evaluate.", steps: ["The claim attacks Thandi, not her idea.", "This is an ad hominem fallacy.", "Her car doesn't make her recycling argument wrong, so the reasoning is weak."] },
    questions: [
      { type: "sort", q: "Classify argument flaws.", items: ["Agree or you hate progress", "Attack the speaker", "Only two options when more exist"], bins: ["False dilemma", "Personal attack"], answer: [0, 1, 0], hints: ["Are alternatives excluded?"], explain: "Agree or you hate progress → False dilemma. Attack the speaker → Personal attack. Only two options when more exist → False dilemma." },
      { type: "sort", q: "Group claims based on one interview.", items: ["One person said this.", "Everyone thinks this.", "All schools agree."], bins: ["Overreach", "Supported"], answer: [1, 0, 0], hints: ["Keep conclusions within the sample."], explain: "One person said this. → Supported. Everyone thinks this. → Overreach. All schools agree. → Overreach." },
      { type: "sort", q: "Group criticisms.", items: ["Insult the speaker", "Question the sample", "Check the figures"], bins: ["Personal", "Evidence"], answer: [0, 1, 1], hints: ["What is the target?"], explain: "Insult the speaker → Personal. Question the sample → Evidence. Check the figures → Evidence." },
      { type: "mcq", q: "What makes an argument strong?", options: ["Reasons supported by reliable evidence", "Loud repetition", "Attacking opponents", "Using long words"], answer: 0, hints: ["Claim, reason…", "…evidence.", "Reliable evidence."], explain: "Strong arguments support reasons with reliable evidence." },
      { type: "mcq", q: "Which is the best evaluation?", options: ["The argument is weak because it attacks the speaker rather than answering her point.", "The argument is bad.", "I disagree.", "The argument is long."], answer: 0, hints: ["Name the flaw.", "Explain its effect.", "The first."], explain: "It names the flaw and explains why it weakens the argument." }
    ],
    reflect: R("Claim, reason, evidence", "Naming the fallacy", "Explaining the weakness"),
    parent: "Your child tested arguments for flaws in reasoning.",
    teacher: "Shows analysing argument structure, identifying common fallacies and evaluating their effect on persuasiveness.",
    done: "Check the claim, reasons and evidence, and name any flaw." },

  { ...LS, id: "ieb11-ls-data-tables", grade: 11, title: "Data in tables", topic: "Data-based questions: tables",
    caps: ieb("Life Sciences", "Grade 11 scientific skills: interpreting tables, calculating percentages and drawing conclusions"),
    intention: "Today I am interpreting a data table and drawing a conclusion.", prompt: "How would you show that a vaccine works?",
    lesson: [
      { h: "Reading a table", say: "A table shows data in rows and columns. Read the headings and units first. In this study, 1 000 people were vaccinated and 1 000 were not.", html: P("Vaccinated: 1 000 people, 20 got sick.") + P("Not vaccinated: 1 000 people, 150 got sick.") },
      { h: "Calculating percentages", say: "To compare groups, convert to percentages. 20 out of 1 000 is 2 percent. 150 out of 1 000 is 15 percent.", html: chainRow(["20 ÷ 1 000 = 2%", "150 ÷ 1 000 = 15%"]) },
      { h: "Drawing a conclusion", say: "A conclusion answers the aim using the data. The vaccinated group had a much lower rate of illness, so the vaccine reduced illness in this study.", html: P("Conclusion = answer to the aim + <b>data</b>.") }
    ],
    example: { q: "By how many percentage points did vaccination reduce illness?", steps: ["Unvaccinated: 15%.", "Vaccinated: 2%.", "15 − 2 = 13 percentage points."] },
    questions: [
      { type: "sort", q: "Match counts out of 1 000 to percentages.", items: ["100 cases", "50 cases", "20 cases"], bins: ["2%", "5%", "10%"], answer: [2, 1, 0], hints: ["Divide by ten to convert counts to percentages."], explain: "100 cases → 10%. 50 cases → 5%. 20 cases → 2%." },
      { type: "order", q: "Order proportions from smallest to largest.", items: ["20 in 1 000", "100 in 1 000", "150 in 1 000"], orderLabel: "first to last", hints: ["Compare the numerators."], explain: "20 in 1 000 → 100 in 1 000 → 150 in 1 000." },
      { type: "sort", q: "Group statements about two observed rates of 2% and 15%.", items: ["Gap of 13 percentage points", "Everyone is protected", "Rates differ"], bins: ["Supported", "Unsupported"], answer: [0, 1, 0], hints: ["Use only the observed numbers."], explain: "Gap of 13 percentage points → Supported. Everyone is protected → Unsupported. Rates differ → Supported." },
      { type: "mcq", q: "Why were the two groups the same size?", options: ["To make a fair comparison", "To save money", "Because 1 000 is lucky", "It doesn't matter"], answer: 0, hints: ["Comparing groups.", "Equal sizes help.", "Fairness."], explain: "Equal group sizes make comparison fairer." },
      { type: "mcq", q: "Why is a large sample, like 1 000, useful?", options: ["It makes the results more reliable", "It makes the study shorter", "It changes the aim", "It removes the need for a control"], answer: 0, hints: ["Odd results matter less.", "More data.", "Reliability."], explain: "Large samples improve reliability." }
    ],
    reflect: R("Reading the headings", "Converting to percentages", "Linking the conclusion to the aim"),
    parent: "Your child interpreted a data table and drew a careful conclusion.",
    teacher: "Shows extracting data from tables, comparing groups using percentages and drawing evidence-based conclusions.",
    done: "Read the headings, convert to percentages, and conclude with data." },

  { ...LS, id: "ieb11-ls-claims", grade: 11, title: "Evaluating a health claim", topic: "Science in society",
    caps: ieb("Life Sciences", "Grade 11 nature of science: evaluating claims, sample size, controls and sources"),
    intention: "Today I am testing a health claim like a scientist.", prompt: "Have you seen a health 'miracle' online?",
    passage: CLAIM,
    lesson: [
      READ(CLAIM),
      { h: "Questions to ask", say: "How many people were studied? Was there a control group? How long did the study last? Who funded it? Was it published and checked by other scientists?", html: chainRow(["Sample size", "Control", "Duration", "Source"]) },
      { h: "What it does and doesn't show", say: "Lower blood pressure after two weeks is not the same as preventing heart disease. A small, short study can suggest an idea, but it can't prove it.", html: P("Suggests ≠ <b>proves</b>.") }
    ],
    example: { q: "Identify two weaknesses in the rooibos claim.", steps: ["The sample is small: only 40 people.", "The study lasted only 2 weeks, but heart disease develops over years.", "So it can't show that tea 'stops heart disease'."] },
    questions: [
      { type: "order", q: "Order samples from smallest to largest.", items: ["Four groups of ten", "Two groups of fifty", "Three groups of a hundred"], orderLabel: "first to last", hints: ["Multiply group count by size."], explain: "Four groups of ten → Two groups of fifty → Three groups of a hundred." },
      { type: "order", q: "Order follow-up periods from shortest to longest.", items: ["Two weeks", "Six months", "Five years"], orderLabel: "first to last", hints: ["Compare the units."], explain: "Two weeks → Six months → Five years." },
      { type: "sort", q: "Match study features to purposes.", items: ["Repeated trials", "Comparison group", "Random allocation"], bins: ["Baseline", "Consistency", "Reduce selection bias"], answer: [1, 0, 2], hints: ["What problem does each address?"], explain: "Repeated trials → Consistency. Comparison group → Baseline. Random allocation → Reduce selection bias." },
      { type: "mcq", q: "What is the problem with the word 'PROVE'?", options: ["One small study can't prove a claim", "It is spelt wrongly", "Scientists never use words", "It is too short"], answer: 0, hints: ["Science builds evidence.", "Over many studies.", "One study isn't proof."], explain: "One small study can suggest, not prove." },
      { type: "mcq", q: "'Share before Big Pharma deletes this!' is an example of…", options: ["an emotional appeal that avoids evidence", "scientific evidence", "a control group", "a hypothesis"], answer: 0, hints: ["It creates urgency and suspicion.", "No evidence.", "Emotional appeal."], explain: "It uses fear and urgency instead of evidence." }
    ],
    reflect: R("Asking the five questions", "Suggests versus proves", "Spotting emotional appeals"),
    parent: "Your child evaluated a health claim like a scientist.",
    teacher: "Shows evaluating scientific claims in terms of sample size, controls, duration and source reliability.",
    done: "Ask: how many, compared with what, for how long, and who says so?" },

  // ===================== GRADE 12 =====================
  { ...MA, id: "ieb12-ma-optimisation", grade: 12, title: "Calculus in context: optimisation", topic: "Differential calculus", category: "Problem Solving",
    caps: ieb("Mathematics", "Grade 12 differential calculus: optimisation in unfamiliar contexts"),
    intention: "Today I am using calculus to find the best possible value.", prompt: "How would a farmer get the biggest field from a fixed amount of fencing?",
    lesson: [
      { h: "What optimisation means", say: "Optimisation means finding a maximum or minimum, such as the largest area or the lowest cost. At a maximum or minimum, the derivative is zero.", html: P("At a max or min: <b>f′(x) = 0</b>") },
      { h: "Set up the function", say: "A farmer has 40 metres of fencing for a rectangle against a wall. The wall is one side, so only three sides need fencing. Let the two short sides be x. Then the long side is 40 minus 2x. The area is x times 40 minus 2x.", html: P("A = x(40 − 2x) = 40x − 2x²") },
      { h: "Differentiate and solve", say: "The derivative is 40 minus 4x. Set it to zero: x equals 10. The long side is 20, so the largest area is 200 square metres.", html: P("A′ = 40 − 4x = 0 → x = 10 → A = <b>200 m²</b>") }
    ],
    example: { q: "Check that x = 10 gives a maximum.", steps: ["A″ = −4.", "A negative second derivative means the graph is concave down.", "So x = 10 gives a maximum."] },
    questions: [
      { type: "sort", q: "Match slopes at points on a smooth curve.", items: ["Rising with positive slope", "Falling with negative slope", "Horizontal tangent"], bins: ["Positive", "Negative", "Zero"], answer: [0, 1, 2], hints: ["Look at tangent direction."], explain: "Rising with positive slope → Positive. Falling with negative slope → Negative. Horizontal tangent → Zero." },
      { type: "sort", q: "Differentiate A = 40x − 2x² in parts.", items: ["40x", "40x − 2x²", "−2x²"], bins: ["40", "−4x", "40 − 4x"], answer: [0, 2, 1], hints: ["Use the power rule term by term."], explain: "40x → 40. 40x − 2x² → 40 − 4x. −2x² → −4x." },
      { type: "order", q: "Solve for the stationary point.", items: ["Set 40 − 4x equal to zero", "Add 4x to get 40 = 4x", "Divide by 4 to get x = 10"], orderLabel: "first to last", hints: ["Set the derivative to zero."], explain: "Set 40 − 4x equal to zero → Add 4x to get 40 = 4x → Divide by 4 to get x = 10." },
      { type: "num", q: "With x = 10, the area is 10 × (40 − 20). What is it, in m²?", answer: "200", options: ["200", "400", "100", "300"], hints: ["40 − 20 = 20.", "10 × 20.", "200."], explain: "10 × 20 = 200 m²." },
      { type: "mcq", q: "Why must 0 < x < 20 here?", options: ["Both sides must have positive length", "Fences are always shorter than 20 m", "Calculus only works below 20", "It doesn't matter"], answer: 0, hints: ["x > 0 for a side.", "40 − 2x > 0.", "So x < 20."], explain: "Both x and 40 − 2x must be positive." }
    ],
    reflect: R("Setting up the area formula", "Differentiating", "Checking it is a maximum"),
    parent: "Your child used calculus to find the biggest possible area for a fixed amount of fencing.",
    teacher: "Shows formulating a function from context, using f′(x) = 0 to optimise, verifying the nature of the turning point and applying domain restrictions.",
    done: "Write the function, set the derivative to zero, solve, and check." },

  { ...MA, id: "ieb12-ma-proof", grade: 12, title: "Proof and counterexample", topic: "Mathematical reasoning", category: "Flexible Thinking",
    caps: ieb("Mathematics", "Grade 12 reasoning: proving general statements and disproving with counterexamples"),
    intention: "Today I am proving statements, or disproving them with one example.", prompt: "How many examples does it take to prove something is always true?",
    lesson: [
      { h: "Proving in general", say: "To prove a statement is always true, use algebra that covers every case. Checking a few examples is not a proof.", html: P("Examples suggest. <b>Algebra proves.</b>") },
      { h: "A proof", say: "Prove that the sum of two consecutive integers is odd. Let them be n and n plus 1. Their sum is 2n plus 1. 2n is even, so 2n plus 1 is odd, for every integer n.", html: P("n + (n + 1) = 2n + 1 → always <b>odd</b>") },
      { h: "Counterexamples", say: "To disprove a statement, one counterexample is enough. 'All prime numbers are odd' is false, because 2 is prime and even.", html: P("One counterexample <b>disproves</b> a general claim.") }
    ],
    example: { q: "Prove that the product of two even numbers is a multiple of 4.", steps: ["Let the numbers be 2a and 2b.", "Product: 2a × 2b = 4ab.", "4ab is a multiple of 4 for all integers a and b."] },
    questions: [
      { type: "sort", q: "Group integers by parity.", items: ["2", "−4", "7"], bins: ["Even", "Odd"], answer: [0, 0, 1], hints: ["Check divisibility by two."], explain: "2 → Even. −4 → Even. 7 → Odd." },
      { type: "sort", q: "Group expressions for integer n.", items: ["2n + 2", "2n + 1", "2n"], bins: ["Even", "Odd"], answer: [0, 1, 0], hints: ["Factor out two where possible."], explain: "2n + 2 → Even. 2n + 1 → Odd. 2n → Even." },
      { type: "sort", q: "Classify evidence about an integer claim.", items: ["Ten successful cases", "One successful example", "Algebra covering every integer"], bins: ["Examples only", "General proof"], answer: [0, 0, 1], hints: ["How many cases does the reasoning cover?"], explain: "Ten successful cases → Examples only. One successful example → Examples only. Algebra covering every integer → General proof." },
      { type: "mcq", q: "'n² + n + 41 is always prime.' Which value of n is a counterexample?", options: ["n = 40", "n = 1", "n = 2", "n = 3"], answer: 0, hints: ["Try n = 40.", "40² + 40 + 41 = 1 681.", "1 681 = 41²."], explain: "When n = 40, the value is 1 681 = 41², which isn't prime." },
      { type: "mcq", q: "n + (n + 1) = 2n + 1. Why does this prove the sum is odd?", options: ["2n is even, and adding 1 makes it odd for every n", "Because n is odd", "Because 1 is odd", "It doesn't"], answer: 0, hints: ["2n is always even.", "Even + 1…", "…is odd."], explain: "An even number plus 1 is always odd." }
    ],
    reflect: R("Writing numbers in algebra", "Hunting for a counterexample", "Explaining why a proof is general"),
    parent: "Your child proved general statements with algebra and disproved others with counterexamples.",
    teacher: "Shows constructing algebraic proofs, recognising the limits of empirical checking and using counterexamples.",
    done: "Prove with algebra for every case; disprove with one counterexample." },

  { ...EN, id: "ieb12-en-unseen-poem", grade: 12, title: "Responding to an unseen poem", topic: "Unseen poetry", category: "Reflection",
    caps: ieb("English Home Language", "Grade 12 unseen poetry: planning and writing a focused critical response"),
    intention: "Today I am planning a critical response to a poem I haven't seen before.", prompt: "What do you do first when you read a new poem?",
    passage: POEM,
    lesson: [
      READ(POEM),
      { h: "First reading, then focus", say: "Read once for the overall meaning, then again with the question in mind. Underline images, word choices and shifts in tone.", html: chainRow(["Overall meaning", "Re-read for the question", "Mark key words"]) },
      { h: "A focused thesis", say: "Answer the question in one sentence, and then prove it. For example: the poem shows the grandmother's body as a record of knowledge passed on without writing.", html: P("Thesis: <b>an answer you will prove</b>") },
      { h: "Structure and turn", say: "Look for where the poem turns. Here the second stanza moves from describing her hands to what the speaker inherited. Shifts like this are often the key to meaning.", html: P("Find the <b>turn</b>.") }
    ],
    example: { q: "Write a topic sentence about the first stanza.", steps: ["Focus: the hands as a record of hardship.", "Evidence: 'a scar where the paraffin stove once argued with her'.", "'The first stanza presents her hands as a record of a hard life, with the personified stove suggesting daily struggle.'"] },
    questions: [
      { type: "order", q: "Order a close reading.", items: ["Read for overall meaning", "Reread with the question in mind", "Mark relevant quotations", "Build an interpretation from them"], orderLabel: "first to last", hints: ["Understand the whole poem first."], explain: "Read for overall meaning → Reread with the question in mind → Mark relevant quotations → Build an interpretation from them." },
      { type: "sort", q: "Match poetic devices.", items: ["Hands like maps", "The wind complained", "The stove argued"], bins: ["Personification", "Simile"], answer: [1, 0, 0], hints: ["Which objects act like people?"], explain: "Hands like maps → Simile. The wind complained → Personification. The stove argued → Personification." },
      { type: "sort", q: "Group structural features.", items: ["Repeated initial sound", "Change of speaker", "New stanza"], bins: ["Structure", "Sound"], answer: [1, 0, 0], hints: ["Look for shifts in organisation."], explain: "Repeated initial sound → Sound. Change of speaker → Structure. New stanza → Structure." },
      { type: "mcq", q: "Which is the best thesis?", options: ["The poem presents the grandmother's hands as a record of knowledge passed on without writing.", "The poem is about hands.", "I like this poem.", "The poem has eight lines."], answer: 0, hints: ["A thesis is arguable.", "And answers the question.", "The first."], explain: "It is a focused interpretation that can be proved." },
      { type: "mcq", q: "What does 'She never wrote a letter in her life' add?", options: ["A contrast with the 'writing' in her palms", "A fact about the post office", "Humour only", "Nothing"], answer: 0, hints: ["Later her palms are 'written'.", "A contrast.", "Unwritten knowledge."], explain: "It contrasts formal writing with knowledge held in her hands." }
    ],
    reflect: R("Reading twice", "Finding the turn", "Writing a thesis first"),
    parent: "Your child planned a critical response to an unseen poem.",
    teacher: "Shows approaching unseen poetry systematically, formulating a focused thesis and analysing imagery and structural shifts.",
    done: "Read twice, find the turn, write a thesis, then prove it." },

  { ...EN, id: "ieb12-en-transactional", grade: 12, title: "Writing a report from sources", topic: "Transactional writing", category: "Planning and Organisation",
    caps: ieb("English Home Language", "Grade 12 transactional writing: synthesising sources into a formal report"),
    intention: "Today I am writing a formal report using information from sources.", prompt: "Who reads reports, and what do they need from them?",
    lesson: [
      { h: "Purpose and reader", say: "A report informs a decision-maker. It is formal, clear and organised under headings, with a recommendation at the end.", html: chainRow(["Introduction", "Findings", "Recommendation"]) },
      { h: "Synthesising sources", say: "Combine information from several sources, in your own words. Group related points together instead of summarising each source separately.", html: P("Group by <b>theme</b>, not by source.") },
      { h: "Formal register", say: "Use the third person, avoid slang and contractions, and keep opinions for the recommendation, supported by the findings.", html: P("Formal: <b>third person</b>, no slang, no contractions.") }
    ],
    example: { q: "Turn a source note into a formal finding: 'loads of kids walk like 5km in the dark'.", steps: ["Remove slang and vague words.", "Use precise, third-person language.", "'A significant number of learners walk more than five kilometres to school before sunrise.'"] },
    questions: [
      { type: "sort", q: "Match documents to readers.", items: ["Personal diary", "Board report", "Notice for pupils"], bins: ["Decision makers", "Writer", "Learners"], answer: [1, 0, 2], hints: ["Consider who will use the information."], explain: "Personal diary → Writer. Board report → Decision makers. Notice for pupils → Learners." },
      { type: "sort", q: "Group findings by theme.", items: ["Absence rates", "Days present", "Bus fares"], bins: ["Attendance", "Transport"], answer: [0, 0, 1], hints: ["Find a shared topic."], explain: "Absence rates → Attendance. Days present → Attendance. Bus fares → Transport." },
      { type: "sort", q: "Group wording for a formal report.", items: ["Loads stayed away.", "Attendance fell by 12%.", "The survey covered 50 learners."], bins: ["Formal", "Informal"], answer: [1, 0, 0], hints: ["Look for precision and register."], explain: "Loads stayed away. → Informal. Attendance fell by 12%. → Formal. The survey covered 50 learners. → Formal." },
      { type: "mcq", q: "Where does the writer's recommendation belong?", options: ["At the end, supported by the findings", "In the title", "In every sentence", "Nowhere"], answer: 0, hints: ["Findings first.", "Then what should happen.", "At the end."], explain: "The recommendation follows from the findings." },
      { type: "mcq", q: "Which is a contraction to avoid in formal writing?", options: ["don't", "do not", "learners", "therefore"], answer: 0, hints: ["Contractions join words.", "With an apostrophe.", "don't."], explain: "Write 'do not' instead of 'don't'." }
    ],
    reflect: R("Grouping by theme", "Using formal register", "Ending with a recommendation"),
    parent: "Your child practised writing a formal report from several sources.",
    teacher: "Shows synthesising information across sources, organising a formal report and maintaining an appropriate register.",
    done: "Inform the decision-maker: group by theme, stay formal, end with a recommendation." },

  { ...LS, id: "ieb12-ls-evolution-data", grade: 12, title: "Evidence for evolution: resistance", topic: "Evolution: interpreting evidence",
    caps: ieb("Life Sciences", "Grade 12 evolution by natural selection: interpreting data on antibiotic resistance"),
    intention: "Today I am using data to explain natural selection.", prompt: "Why must you finish a course of antibiotics?",
    lesson: [
      { h: "Natural selection", say: "Individuals in a population vary. Some variations help survival. Those individuals survive, reproduce and pass on the helpful alleles, so the population changes over generations.", html: chainRow(["Variation", "Selection", "Survival and reproduction", "Change over generations"]) },
      { h: "The data", say: "In a made-up hospital study, 5 percent of a bacterial population was resistant to an antibiotic in year 1. After years of heavy antibiotic use, 60 percent was resistant by year 6.", html: P("Resistant bacteria: year 1 = <b>5%</b> → year 6 = <b>60%</b>") },
      { h: "Explaining with the data", say: "The antibiotic killed non-resistant bacteria. Resistant ones survived and reproduced, so the proportion of resistant bacteria increased.", html: P("The antibiotic is the <b>selecting agent</b>.") }
    ],
    example: { q: "Use the data to explain the increase in resistance.", steps: ["Resistance rose from 5% to 60% over 6 years.", "The antibiotic killed non-resistant bacteria, while resistant ones survived.", "Survivors reproduced and passed on resistance, so it became more common."] },
    questions: [
      { type: "sort", q: "Match changes to percentage point increases.", items: ["5% to 60%", "10% to 20%", "15% to 70%"], bins: ["55", "10"], answer: [0, 1, 0], hints: ["Subtract the initial percentage."], explain: "5% to 60% → 55. 10% to 20% → 10. 15% to 70% → 55." },
      { type: "sort", q: "Match terms in a selection study.", items: ["Antibiotic exposure", "Share resistant", "Existing differences"], bins: ["Selection pressure", "Variation", "Measured proportion"], answer: [0, 2, 1], hints: ["Separate conditions from measurements."], explain: "Antibiotic exposure → Selection pressure. Share resistant → Measured proportion. Existing differences → Variation." },
      { type: "order", q: "Order the observed percentages from lowest to highest.", items: ["5%", "20%", "60%"], orderLabel: "first to last", hints: ["Compare each proportion out of 100."], explain: "5% → 20% → 60%." },
      { type: "mcq", q: "Why does not finishing a course of antibiotics help resistance spread?", options: ["The more resistant bacteria may survive and multiply", "The antibiotic becomes stronger", "Bacteria forget the antibiotic", "It doesn't matter"], answer: 0, hints: ["Which bacteria are left?", "The toughest.", "They multiply."], explain: "Stopping early can leave the most resistant bacteria to multiply." },
      { type: "mcq", q: "Which statement uses the data correctly?", options: ["Resistance increased from 5% to 60% over six years of heavy antibiotic use.", "All bacteria are now resistant.", "Antibiotics never work.", "Resistance decreased."], answer: 0, hints: ["Quote the data accurately.", "Don't overstate.", "The first."], explain: "It reports the data accurately without exaggerating." }
    ],
    reflect: R("The four steps of natural selection", "Quoting the data", "Naming the selecting agent"),
    parent: "Your child used data to explain how bacteria become resistant to antibiotics.",
    teacher: "Shows explaining natural selection with reference to data, identifying the selecting agent and avoiding Lamarckian misconceptions.",
    done: "Variation, selection, survival and reproduction: support each step with data." },

  { ...LS, id: "ieb12-ls-genetics-ethics", grade: 12, title: "Genetics and ethics", topic: "Genetic technology in society",
    caps: ieb("Life Sciences", "Grade 12 genetics: evaluating the benefits and concerns of genetic technologies"),
    intention: "Today I am weighing up the benefits and concerns of genetic technology.", prompt: "Should everyone know their genetic risks?",
    lesson: [
      { h: "Genetic technologies", say: "Genetic technologies include genetically modified crops, genetic testing and DNA profiling. Each brings benefits and raises concerns.", html: chainRow(["GM crops", "Genetic testing", "DNA profiling"]) },
      { h: "Weighing both sides", say: "GM maize can resist pests, so farmers need less pesticide. But some people worry about the cost of seed for small farmers. They also worry about effects on biodiversity.", html: P("Benefit: fewer pests, less spraying · Concern: seed costs, biodiversity") },
      { h: "Ethical questions", say: "Ethics asks what is right. Who owns genetic information? Should insurers see it? A balanced answer presents both sides, then reaches a justified view.", html: P("Present both sides, then a <b>justified view</b>.") }
    ],
    example: { q: "Give one benefit and one concern of genetic testing for disease risk.", steps: ["Benefit: people can take early action, such as screening or lifestyle changes.", "Concern: the information could be misused, for example by insurers or employers.", "A balanced answer weighs both and suggests protections, such as privacy laws."] },
    questions: [
      { type: "sort", q: "Group possible effects of a crop choice.", items: ["Reduced pesticide spending", "Better yield", "High seed cost"], bins: ["Benefit", "Concern"], answer: [0, 0, 1], hints: ["Consider a grower’s perspective."], explain: "Reduced pesticide spending → Benefit. Better yield → Benefit. High seed cost → Concern." },
      { type: "sort", q: "Group farm costs.", items: ["Fertiliser purchase", "Delivery to market", "Seed purchase"], bins: ["Inputs", "Transport"], answer: [0, 1, 0], hints: ["When is the cost incurred?"], explain: "Fertiliser purchase → Inputs. Delivery to market → Transport. Seed purchase → Inputs." },
      { type: "sort", q: "Separate ethical and factual questions.", items: ["Who should see genetic results?", "Is sharing fair?", "How many tests were done?"], bins: ["Ethical", "Factual"], answer: [0, 0, 1], hints: ["Look for value judgements."], explain: "Who should see genetic results? → Ethical. Is sharing fair? → Ethical. How many tests were done? → Factual." },
      { type: "mcq", q: "DNA profiling is used to…", options: ["identify individuals, for example in forensic cases", "change a person's genes", "make crops grow faster", "cure all diseases"], answer: 0, hints: ["Profiling identifies.", "Crime scenes.", "Identify individuals."], explain: "DNA profiling identifies people from their DNA." },
      { type: "mcq", q: "What makes an ethics answer strong?", options: ["Presenting both sides and reaching a justified view", "Only giving your opinion", "Listing facts with no view", "Agreeing with everyone"], answer: 0, hints: ["Balance.", "Then a conclusion.", "Justified."], explain: "Strong answers weigh both sides and justify a view." }
    ],
    reflect: R("Listing benefits and concerns", "Asking ethical questions", "Reaching a justified view"),
    parent: "Your child weighed up the benefits and concerns of genetic technologies.",
    teacher: "Shows describing genetic technologies, evaluating benefits and concerns, and constructing balanced, justified ethical arguments.",
    done: "Present the benefits and the concerns, then reach a justified view." },

  // ===================== ADVANCED PROGRAMME MATHEMATICS (STARTER SET) =====================
  { ...AP, id: "apm10-absolute", grade: 10, title: "Absolute value", topic: "Algebra: absolute value", category: "Problem Solving",
    caps: apm("Module 1, Algebra (absolute value: equations and inequalities)"),
    intention: "Today I am solving equations with absolute value.", prompt: "How far is −5 from 0?",
    lesson: [
      { h: "Distance from zero", say: "The absolute value of a number is its distance from zero, so it is never negative. The absolute value of minus 5 is 5.", html: P("|−5| = 5 and |5| = 5") },
      { h: "Equations", say: "If the absolute value of x minus 3 equals 4, then x minus 3 is 4 or minus 4. So x is 7 or minus 1.", html: P("|x − 3| = 4 → x − 3 = 4 or x − 3 = −4 → <b>x = 7 or x = −1</b>") },
      { h: "Inequalities", say: "If the absolute value of x is less than 2, then x is within 2 of zero. So x is between minus 2 and 2.", html: P("|x| < 2 → <b>−2 < x < 2</b>") }
    ],
    example: { q: "Solve |2x + 1| = 5.", steps: ["2x + 1 = 5 or 2x + 1 = −5.", "2x = 4 or 2x = −6.", "x = 2 or x = −3."] },
    questions: [
      { type: "sort", q: "Match absolute values.", items: ["Number −4", "Number 8", "Number −8"], bins: ["8", "4"], answer: [1, 0, 0], hints: ["Measure distance from zero."], explain: "Number −4 → 4. Number 8 → 8. Number −8 → 8." },
      { type: "sort", q: "Group solutions of abs(x) = 6.", items: ["−6", "6", "0"], bins: ["Solution", "Other"], answer: [0, 0, 1], hints: ["Check distances from zero."], explain: "−6 → Solution. 6 → Solution. 0 → Other." },
      { type: "sort", q: "Group solutions of abs(x − 3) = 4.", items: ["−1", "7", "4"], bins: ["Solution", "Other"], answer: [0, 0, 1], hints: ["Find points four units from three."], explain: "−1 → Solution. 7 → Solution. 4 → Other." },
      { type: "mcq", q: "Solve |x| < 2.", options: ["−2 < x < 2", "x < 2", "x > 2 or x < −2", "x = 2"], answer: 0, hints: ["Within 2 of zero.", "Between −2 and 2.", "−2 < x < 2."], explain: "x lies between −2 and 2." },
      { type: "mcq", q: "Solve |x + 1| = −3.", options: ["No solution", "x = 2", "x = −4", "x = 2 or x = −4"], answer: 0, hints: ["Can an absolute value be negative?", "No.", "No solution."], explain: "An absolute value can't equal a negative number." }
    ],
    reflect: R("Thinking of distance from zero", "Splitting into two cases", "Checking for no solution"),
    parent: "Your child solved equations and inequalities with absolute value.",
    teacher: "Shows interpreting absolute value as distance, solving absolute value equations by cases and solving simple inequalities.",
    done: "Absolute value is distance: split into two cases, and it is never negative." },

  { ...AP, id: "apm11-induction", grade: 11, title: "Proof by induction", topic: "Algebra: mathematical induction", category: "Pattern Thinking",
    caps: apm("Module 1, Algebra (proof by mathematical induction)"),
    intention: "Today I am proving statements for every natural number using induction.", prompt: "How do you know every domino in a row will fall?",
    lesson: [
      { h: "The domino idea", say: "Induction proves a statement for every natural number. Show the first case is true, then show that if any case is true, the next one is true too. Like dominoes, they all fall.", html: chainRow(["Base case", "Assume true for k", "Prove for k + 1", "Conclude"]) },
      { h: "An example", say: "Prove that 1 plus 2 plus up to n equals n times n plus 1 over 2. When n is 1, both sides are 1. Assume it is true for k.", html: P("1 + 2 + … + n = n(n + 1) ÷ 2") },
      { h: "The inductive step", say: "Add k plus 1 to both sides. The left side becomes k times k plus 1 over 2, plus k plus 1. This simplifies to k plus 1 times k plus 2, over 2. That is the formula for k plus 1. So it is true for all n.", html: P("k(k + 1)/2 + (k + 1) = <b>(k + 1)(k + 2)/2</b>") }
    ],
    example: { q: "Check the base case of 1 + 3 + 5 + … + (2n − 1) = n².", steps: ["When n = 1, the left side is 1.", "The right side is 1² = 1.", "Both sides are equal, so the base case holds."] },
    questions: [
      { type: "order", q: "Order a proof by induction.", items: ["Verify the base case", "Assume the statement at k", "Prove it at k + 1 using the assumption", "Conclude for all integers from the base"], orderLabel: "first to last", hints: ["Show where the chain begins."], explain: "Verify the base case → Assume the statement at k → Prove it at k + 1 using the assumption → Conclude for all integers from the base." },
      { type: "sort", q: "Match proof roles.", items: ["Derive P(k + 1)", "Assume P(k)", "Check n = 1"], bins: ["Base case", "Hypothesis", "Inductive step"], answer: [2, 1, 0], hints: ["Separate the assumption from the goal."], explain: "Derive P(k + 1) → Inductive step. Assume P(k) → Hypothesis. Check n = 1 → Base case." },
      { type: "order", q: "Order partial sums of the positive integers starting at 1.", items: ["1", "3", "6", "10", "15"], orderLabel: "first to last", hints: ["Add the next integer each time."], explain: "1 → 3 → 6 → 10 → 15." },
      { type: "num", q: "Using 1 + 2 + … + n = n(n + 1) ÷ 2, find 1 + 2 + … + 10.", answer: "55", options: ["55", "110", "50", "100"], hints: ["n = 10.", "10 × 11 ÷ 2.", "55."], explain: "10 × 11 ÷ 2 = 55." },
      { type: "mcq", q: "Why are both steps needed?", options: ["The base case starts the chain, and the step keeps it going", "Only one is needed", "To make the proof longer", "Examiners like two steps"], answer: 0, hints: ["Dominoes need a first push…", "…and each must knock the next.", "Both."], explain: "Without either step, the chain breaks." }
    ],
    reflect: R("The domino picture", "Writing the k + 1 statement", "Using the assumption"),
    parent: "Your child learnt to prove statements for every number using mathematical induction.",
    teacher: "Shows structuring a proof by induction: base case, inductive hypothesis, inductive step and conclusion.",
    done: "Prove the first case, assume k, prove k + 1, then conclude." },

  { ...AP, id: "apm11-complex", grade: 11, title: "Complex numbers", topic: "Algebra: complex numbers", category: "Flexible Thinking",
    caps: apm("Module 1, Algebra (complex numbers: arithmetic and solving quadratics)"),
    intention: "Today I am working with complex numbers.", prompt: "What number squared gives −1?",
    lesson: [
      { h: "The number i", say: "There is no real number whose square is minus 1. We define i so that i squared equals minus 1. Numbers like 3 plus 2i are complex numbers.", html: P("i² = −1 · complex number: <b>a + bi</b>") },
      { h: "Adding and multiplying", say: "Add the real parts and the imaginary parts separately. When multiplying, expand the brackets and replace i squared with minus 1.", html: P("(1 + 2i)(3 − i) = 3 − i + 6i − 2i² = <b>5 + 5i</b>") },
      { h: "Solving quadratics", say: "x squared plus 4 equals 0 has no real solutions, but it has complex ones: x equals 2i or minus 2i.", html: P("x² = −4 → <b>x = ±2i</b>") }
    ],
    example: { q: "Simplify (2 + 3i) + (4 − i).", steps: ["Real parts: 2 + 4 = 6.", "Imaginary parts: 3i − i = 2i.", "6 + 2i."] },
    questions: [
      { type: "sort", q: "Match powers of i.", items: ["i³", "i⁴", "i²"], bins: ["−1", "−i", "1"], answer: [1, 2, 0], hints: ["Use i² = −1."], explain: "i³ → −i. i⁴ → 1. i² → −1." },
      { type: "sort", q: "Match sums.", items: ["2i + 4", "3 + (1 + 6i)", "(1 + 2i) + (3 + 4i)"], bins: ["4 + 6i", "4 + 2i"], answer: [1, 0, 0], hints: ["Combine real and imaginary parts separately."], explain: "2i + 4 → 4 + 2i. 3 + (1 + 6i) → 4 + 6i. (1 + 2i) + (3 + 4i) → 4 + 6i." },
      { type: "sort", q: "Match imaginary coefficients.", items: ["5 + 5i", "5 − 5i", "2 + 5i"], bins: ["5", "−5"], answer: [0, 1, 0], hints: ["Include the sign."], explain: "5 + 5i → 5. 5 − 5i → −5. 2 + 5i → 5." },
      { type: "mcq", q: "Solve x² + 9 = 0.", options: ["x = ±3i", "x = ±3", "x = 9i", "No solution"], answer: 0, hints: ["x² = −9.", "√(−9) = 3i.", "±3i."], explain: "x = ±3i." },
      { type: "mcq", q: "What is i⁴?", options: ["1", "−1", "i", "−i"], answer: 0, hints: ["i⁴ = (i²)².", "(−1)².", "1."], explain: "i⁴ = (−1)² = 1." }
    ],
    reflect: R("Remembering i² = −1", "Collecting real and imaginary parts", "Solving with ±i"),
    parent: "Your child calculated with complex numbers and used them to solve equations.",
    teacher: "Shows performing arithmetic with complex numbers and solving quadratics with complex roots.",
    done: "i² = −1. Keep real and imaginary parts separate." },

  { ...AP, id: "apm11-limits", grade: 11, title: "Limits and continuity", topic: "Calculus: limits", category: "Pattern Thinking",
    caps: apm("Module 1, Calculus (limits and continuity)"),
    intention: "Today I am finding limits and testing whether a function is continuous.", prompt: "Can you get closer and closer to something without reaching it?",
    lesson: [
      { h: "What a limit is", say: "As x gets closer to a, f of x gets closer to some value. That value is the limit of f of x as x approaches a. The function doesn't need to be defined at a itself.", html: P("lim (x → a) f(x)") },
      { h: "Simplify first", say: "Substituting x equals 2 into x squared minus 4 over x minus 2 gives 0 over 0. Factorise first: x minus 2 times x plus 2, over x minus 2, simplifies to x plus 2. The limit is 4.", html: P("(x² − 4) ÷ (x − 2) = x + 2 → limit as x → 2 is <b>4</b>") },
      { h: "Continuity", say: "A function is continuous at a if it is defined at a, the limit exists there, and they are equal. You could draw the graph there without lifting your pen.", html: chainRow(["f(a) defined", "The limit exists", "They are equal"]) }
    ],
    example: { q: "Find the limit of (x² − 9) ÷ (x − 3) as x → 3.", steps: ["Substituting gives 0 ÷ 0, so simplify.", "(x − 3)(x + 3) ÷ (x − 3) = x + 3.", "As x → 3, the limit is 6."] },
    questions: [
      { type: "sort", q: "Match limits as x approaches 2.", items: ["x + 5", "x²", "3x + 1"], bins: ["7", "4"], answer: [0, 1, 0], hints: ["Substitute into these polynomials."], explain: "x + 5 → 7. x² → 4. 3x + 1 → 7." },
      { type: "order", q: "Find the limit of (x² − 4) ÷ (x − 2) as x approaches 2.", items: ["Factor the numerator", "Cancel x − 2 for x ≠ 2", "Evaluate x + 2 at 2"], orderLabel: "first to last", hints: ["Simplify before substitution."], explain: "The limit is 4." },
      { type: "sort", q: "Classify direct substitution at x = 0.", items: ["x + 2", "1 ÷ x", "x² ÷ x"], bins: ["Defined", "Undefined"], answer: [0, 1, 1], hints: ["Check the denominator before cancelling."], explain: "x + 2 → Defined. 1 ÷ x → Undefined. x² ÷ x → Undefined." },
      { type: "mcq", q: "Which is needed for f to be continuous at x = a?", options: ["f(a) is defined, the limit exists, and they are equal", "Only that f(a) is defined", "Only that the limit exists", "That f is a straight line"], answer: 0, hints: ["Three conditions.", "All must hold.", "The first."], explain: "All three conditions are needed." },
      { type: "mcq", q: "f(x) = 1 ÷ x. Is f continuous at x = 0?", options: ["No, f(0) is undefined", "Yes", "Only for positive x", "It is a straight line"], answer: 0, hints: ["Can you divide by 0?", "No.", "f(0) is undefined."], explain: "f(0) is undefined, so f isn't continuous there." }
    ],
    reflect: R("Substituting first", "Factorising when I get 0 ÷ 0", "The three continuity conditions"),
    parent: "Your child found limits and tested whether functions are continuous.",
    teacher: "Shows evaluating limits, resolving indeterminate forms algebraically and applying the definition of continuity.",
    done: "Substitute; if you get 0 ÷ 0, simplify first. Continuous means defined, limit exists, and equal." },

  { ...AP, id: "apm12-integration", grade: 12, title: "Integration and area", topic: "Calculus: integration", category: "Problem Solving",
    caps: apm("Module 1, Calculus (antiderivatives and definite integrals; area under a curve)"),
    intention: "Today I am integrating to find the area under a curve.", prompt: "How could you find the area of a shape with a curved edge?",
    lesson: [
      { h: "Reversing differentiation", say: "Integration reverses differentiation. The integral of x to the n is x to the n plus 1, over n plus 1, plus a constant c.", html: P("∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + c, for n ≠ −1") },
      { h: "Definite integrals", say: "A definite integral from a to b gives a number. First find the antiderivative. Then subtract its value at a from its value at b.", html: P("∫ from a to b of f(x) dx = F(b) − F(a)") },
      { h: "Area under a curve", say: "For a curve above the x-axis, the definite integral gives the area between the curve and the axis. The area under y equals x squared from 0 to 3 is 9.", html: P("∫ from 0 to 3 of x² dx = [x³ ÷ 3] from 0 to 3 = <b>9</b>") }
    ],
    example: { q: "Find ∫ from 1 to 2 of 2x dx.", steps: ["The antiderivative of 2x is x².", "F(2) − F(1) = 4 − 1.", "= 3."] },
    questions: [
      { type: "sort", q: "Match integrands to antiderivatives with constant zero.", items: ["x³", "x", "x²"], bins: ["x⁴ ÷ 4", "x³ ÷ 3", "x² ÷ 2"], answer: [0, 2, 1], hints: ["Increase the exponent and divide by it."], explain: "x³ → x⁴ ÷ 4. x → x² ÷ 2. x² → x³ ÷ 3." },
      { type: "sort", q: "Match functions to derivatives.", items: ["x² + 5", "x² − 3", "x³ + 5"], bins: ["2x", "3x²"], answer: [0, 0, 1], hints: ["Constants disappear."], explain: "x² + 5 → 2x. x² − 3 → 2x. x³ + 5 → 3x²." },
      { type: "order", q: "Integrate 3x² from 0 to 2.", items: ["Find the antiderivative x³", "Evaluate 2³ and 0³", "Subtract 0 from 8"], orderLabel: "first to last", hints: ["Use upper value minus lower value."], explain: "The integral is 8." },
      { type: "num", q: "Find the area under y = 4 from x = 0 to x = 5.", answer: "20", options: ["20", "9", "4", "25"], hints: ["It is a rectangle.", "4 × 5.", "20."], explain: "∫ from 0 to 5 of 4 dx = 20." },
      { type: "mcq", q: "Integration is the reverse of…", options: ["differentiation", "multiplication", "factorisation", "substitution"], answer: 0, hints: ["Antiderivative.", "Undo the derivative.", "Differentiation."], explain: "Integration reverses differentiation." }
    ],
    reflect: R("Raising the power and dividing", "F(b) − F(a)", "Linking integrals to area"),
    parent: "Your child integrated functions and used integration to find areas.",
    teacher: "Shows finding antiderivatives of power functions, evaluating definite integrals and interpreting them as area.",
    done: "Raise the power, divide by it, then evaluate F(b) − F(a)." },

  { ...AP, id: "apm12-normal", grade: 12, title: "The normal distribution", topic: "Statistics module: normal distribution", category: "Inquiry and Exploration",
    caps: apm("Module 2, Statistics (the normal distribution and z-scores)"),
    intention: "Today I am using the normal distribution and z-scores.", prompt: "Why are most people close to average height?",
    lesson: [
      { h: "The bell curve", say: "Many measurements, like heights, follow a normal distribution: a symmetrical bell-shaped curve centred on the mean.", html: P("Symmetrical about the <b>mean</b>.") },
      { h: "The 68, 95, 99.7 rule", say: "About 68 percent of values lie within 1 standard deviation of the mean, about 95 percent within 2, and about 99.7 percent within 3.", html: chainRow(["±1σ: 68%", "±2σ: 95%", "±3σ: 99.7%"]) },
      { h: "z-scores", say: "A z-score tells you how many standard deviations a value is from the mean. The formula is: z equals x minus the mean, divided by the standard deviation.", html: P("z = (x − μ) ÷ σ") }
    ],
    example: { q: "Test marks have a mean of 60 and a standard deviation of 10. Find the z-score of a mark of 75.", steps: ["z = (75 − 60) ÷ 10.", "= 15 ÷ 10.", "= 1.5: the mark is 1.5 standard deviations above the mean."] },
    questions: [
      { type: "sort", q: "Match scores to z for mean 60 and standard deviation 10.", items: ["60", "50", "80"], bins: ["2", "0", "−1"], answer: [1, 2, 0], hints: ["Subtract 60 and divide by 10."], explain: "60 → 0. 50 → −1. 80 → 2." },
      { type: "sort", q: "Match normal intervals around the mean to approximate coverage.", items: ["Three standard deviations", "Two standard deviations", "One standard deviation"], bins: ["68%", "95%", "99.7%"], answer: [2, 1, 0], hints: ["Wider intervals contain more observations."], explain: "Three standard deviations → 99.7%. Two standard deviations → 95%. One standard deviation → 68%." },
      { type: "order", q: "Order z-scores from lowest to highest.", items: ["Two standard deviations below the mean", "One standard deviation below the mean", "At the mean", "One standard deviation above the mean"], orderLabel: "first to last", hints: ["Below the mean gives negative values."], explain: "The z-scores are −2, −1, 0 and 1." },
      { type: "num", q: "Heights: mean 160 cm, σ = 8 cm. About 95% of heights lie between 144 cm and what height, in cm?", answer: "176", options: ["176", "168", "184", "160"], hints: ["95% is within ±2σ.", "160 + 2 × 8.", "176."], explain: "160 + 16 = 176 cm." },
      { type: "mcq", q: "What shape is a normal distribution?", options: ["A symmetrical bell curve", "A straight line", "A U-shape", "A rectangle"], answer: 0, hints: ["Most values are near the middle.", "Fewer at the edges.", "A bell."], explain: "It is a symmetrical bell-shaped curve." }
    ],
    reflect: R("The 68, 95, 99.7 rule", "Calculating z-scores", "Picturing the bell curve"),
    parent: "Your child used the normal distribution and z-scores to describe data.",
    teacher: "Shows applying the empirical rule, calculating and interpreting z-scores in context.",
    done: "Bell-shaped and symmetrical: 68, 95, 99.7, and z = (x − μ) ÷ σ." }
  );
}
