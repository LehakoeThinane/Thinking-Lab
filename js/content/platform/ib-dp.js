"use strict";

// ---------- IB Diploma Programme (Grades 11 and 12), for the new app only. Original content. ----------
// Subject lessons end with a Theory of Knowledge link; the core (TOK and the Extended Essay) has lessons of its own.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const IB = { curriculum: "IB" };
  const AA = { ...IB, subject: "Mathematics: Analysis and Approaches", domain: "Logical and Analytical Thinking" };
  const AI = { ...IB, subject: "Mathematics: Applications and Interpretation", domain: "Logical and Analytical Thinking" };
  const LL = { ...IB, subject: "Language A: Language and Literature", domain: "Communication and Expression" };
  const SC = s => ({ ...IB, subject: s, domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration" });
  const CORE = s => ({ ...IB, subject: s, domain: "Creativity and Metacognition", category: "Reflection" });
  const TOK = q => ({ h: "TOK link", say: `Theory of Knowledge link: ${q}`, html: P(`<b>TOK link:</b> ${q}`) });
  const dp = (subject, focus) => `IB Diploma Programme ${subject}: ${focus}`;
  const ADVERT = `<div class="passage-text"><p><b>Source: a public-service poster</b> <span class="muted">(described; a 2to.iQ text)</span></p>
<p>A black-and-white photograph shows an empty school desk in a classroom. On the desk lies a single cellphone, screen cracked. Across the top, in small white letters: <i>"She was only replying to 'ok'."</i> At the bottom, in bold red: <b>"DON'T TEXT AND DRIVE."</b></p></div>`;

  PLATFORM_UNITS.push(
  // ===================== DP YEAR 1 (GRADE 11) =====================
  { ...AA, id: "dp11-aa-sequences", grade: 11, title: "Arithmetic and geometric sequences", topic: "Number and algebra", category: "Pattern Thinking",
    caps: dp("Mathematics: Analysis and Approaches (SL/HL)", "Topic 1, number and algebra (arithmetic and geometric sequences and series; sum to infinity)"),
    intention: "Today I am working with arithmetic and geometric sequences and series.", prompt: "Which grows faster: adding 10 each time, or doubling each time?",
    lesson: [
      { h: "Arithmetic sequences", say: "An arithmetic sequence adds the same common difference d each time. The nth term is u1 plus n minus 1 times d.", html: P("uₙ = u₁ + (n − 1)d · Sₙ = n/2 (2u₁ + (n − 1)d)") },
      { h: "Geometric sequences", say: "A geometric sequence multiplies by the same common ratio r each time. The nth term is u1 times r to the power n minus 1.", html: P("uₙ = u₁ rⁿ⁻¹ · Sₙ = u₁(1 − rⁿ) ÷ (1 − r)") },
      { h: "Sum to infinity", say: "Sometimes the absolute value of r is less than 1. Then the terms shrink, and the series has a finite sum. The sum is u1 over 1 minus r.", html: P("S∞ = u₁ ÷ (1 − r), when |r| < 1") },
      TOK("Is a sum of infinitely many terms that is finite discovered or invented?")
    ],
    example: { q: "Find the sum to infinity of 8 + 4 + 2 + 1 + …", steps: ["u₁ = 8 and r = 1/2.", "|r| < 1, so the sum exists.", "S∞ = 8 ÷ (1 − 1/2) = 16."] },
    questions: [
      { type: "order", q: "Continue a geometric sequence from 6 with ratio 2.", items: ["6", "12", "24", "48"], orderLabel: "first to last", hints: ["Double each term."], explain: "6 → 12 → 24 → 48." },
      { type: "order", q: "Order partial sums of 1 + 2 + 4 + … from earliest to latest.", items: ["1", "3", "7", "15", "31"], orderLabel: "first to last", hints: ["Add the next power of two."], explain: "1 → 3 → 7 → 15 → 31." },
      { type: "sort", q: "Match geometric terms for first term 2 and ratio 3.", items: ["Fourth", "Third", "Second"], bins: ["6", "18", "54"], answer: [2, 1, 0], hints: ["Multiply by three at every step."], explain: "Fourth → 54. Third → 18. Second → 6." },
      { type: "num", q: "Find the sum to infinity of 9 + 3 + 1 + …", answer: "13.5", options: ["13.5", "13", "27", "12"], hints: ["r = 1/3.", "9 ÷ (2/3).", "13.5."], explain: "9 ÷ (1 − 1/3) = 13.5." },
      { type: "mcq", q: "When does a geometric series have a sum to infinity?", options: ["When |r| < 1", "When r > 1", "Always", "When r = 1"], answer: 0, hints: ["The terms must shrink.", "The ratio must be small.", "|r| < 1."], explain: "Only shrinking terms (|r| < 1) give a finite sum." }
    ],
    reflect: R("Spotting d or r", "Choosing the right formula", "The TOK link"),
    parent: "Your child worked with sequences that grow by adding and by multiplying, and with infinite sums.",
    teacher: "Shows applying formulae for arithmetic and geometric sequences and series and the condition for a sum to infinity.",
    done: "Arithmetic adds d; geometric multiplies by r; S∞ needs |r| < 1." },

  { ...AI, id: "dp11-ai-regression", grade: 11, title: "Correlation and regression", topic: "Statistics and probability", category: "Inquiry and Exploration",
    caps: dp("Mathematics: Applications and Interpretation (SL/HL)", "Topic 4, statistics (scatter diagrams; Pearson's correlation coefficient; regression lines; interpolation and extrapolation)"),
    intention: "Today I am modelling relationships between two variables.", prompt: "Do taller people always have bigger feet?",
    lesson: [
      { h: "Scatter diagrams and r", say: "A scatter diagram shows two variables together. Pearson's r measures linear correlation, from minus 1 to 1. Close to 1 is strong positive; close to 0 is weak.", html: chainRow(["r ≈ 1: strong positive", "r ≈ 0: little linear correlation", "r ≈ −1: strong negative"]) },
      { h: "The regression line", say: "The regression line of y on x, y equals a x plus b, is used to predict y from x. Your calculator finds a and b.", html: P("ŷ = ax + b") },
      { h: "Use with care", say: "Predicting inside the data range is interpolation and is usually reliable. Predicting outside it is extrapolation and may be unreliable. Correlation does not prove causation.", html: P("Correlation ≠ <b>causation</b>") },
      TOK("Two variables are strongly correlated. What more do we need to know to claim that one causes the other?")
    ],
    example: { q: "The regression line for revision hours (x) and test score (y) is y = 4x + 40, for 2 to 10 hours. Predict the score for 6 hours.", steps: ["6 is inside the data range, so this is interpolation.", "y = 4(6) + 40.", "y = 64."] },
    questions: [
      { type: "order", q: "Order correlations from weakest to strongest linear association.", items: ["0.1", "0.7", "−0.95"], orderLabel: "first to last", hints: ["Compare absolute values."], explain: "0.1 → 0.7 → −0.95." },
      { type: "sort", q: "Match predictions for y = 5x + 10.", items: ["x = 10", "x = 5", "x = 2"], bins: ["60", "35", "20"], answer: [0, 1, 2], hints: ["Multiply then add."], explain: "x = 10 → 60. x = 5 → 35. x = 2 → 20." },
      { type: "sort", q: "Classify predictions for observed x from 2 to 10.", items: ["x = 5", "x = 12", "x = 0"], bins: ["Interpolation", "Extrapolation"], answer: [0, 1, 1], hints: ["Is x inside the observed range?"], explain: "x = 5 → Interpolation. x = 12 → Extrapolation. x = 0 → Extrapolation." },
      { type: "mcq", q: "Ice-cream sales and drownings are strongly correlated. Why doesn't ice cream cause drowning?", options: ["A third factor, hot weather, increases both", "The data is wrong", "Correlation always proves causation", "Ice cream is safe to swim with"], answer: 0, hints: ["What happens in summer?", "More swimming and more ice cream.", "A hidden variable."], explain: "Hot weather drives both; correlation isn't causation." },
      { type: "mcq", q: "What does a value of r close to 0 suggest?", options: ["Little or no linear relationship", "A perfect relationship", "A strong negative relationship", "The line is vertical"], answer: 0, hints: ["r measures linear correlation.", "Near 0…", "…weak."], explain: "r near 0 means little linear correlation." }
    ],
    reflect: R("Reading r", "Interpolation versus extrapolation", "Correlation versus causation"),
    parent: "Your child modelled relationships between two sets of data and learnt the limits of predictions.",
    teacher: "Shows interpreting Pearson's r, using a regression line to predict, and distinguishing interpolation, extrapolation and causation.",
    done: "Use r for strength, the line to predict inside the data, and never confuse correlation with causation." },

  { ...LL, id: "dp11-ll-paper1", grade: 11, title: "Guided analysis of a non-literary text", topic: "Paper 1 skills", category: "Reflection",
    caps: dp("Language A: Language and Literature (SL/HL)", "Paper 1 (guided textual analysis of an unseen non-literary text)"),
    intention: "Today I am analysing how a non-literary text creates meaning.", prompt: "Which poster or advert has stayed in your mind?",
    passage: ADVERT,
    lesson: [
      { h: "Read the source", say: "Read the source, or press Read aloud to hear it part by part.", html: ADVERT },
      { h: "Text type, audience, purpose", say: "Start with the text type, its audience and its purpose. This is a public-service poster aimed at young drivers, warning against texting while driving.", html: chainRow(["Text type", "Audience", "Purpose"]) },
      { h: "Analysing techniques", say: "Look at visual and verbal choices and their effects. The empty desk implies a young person has died. The small quote is quiet and devastating; the bold red command is urgent.", html: chainRow(["Empty desk: absence", "Cracked phone: cause", "Red command: urgency"]) },
      TOK("How do images make knowledge claims differently from words?")
    ],
    example: { q: "Analyse the effect of 'She was only replying to ‘ok’.'", steps: ["'Only' and the tiny reply 'ok' stress how trivial the message was.", "Set against the empty desk, the contrast is shocking.", "The reader realises a life was lost for nothing, which makes the warning powerful."] },
    questions: [
      { type: "sort", q: "Match clues to likely audiences.", items: ["School enrolment notice", "First driving lesson offer", "Learner driver message"], bins: ["New drivers", "Families"], answer: [1, 0, 0], hints: ["Who can act on the message?"], explain: "School enrolment notice → Families. First driving lesson offer → New drivers. Learner driver message → New drivers." },
      { type: "sort", q: "Separate observation from inference.", items: ["A student is missing", "Black-and-white photo", "Empty desk"], bins: ["Observation", "Inference"], answer: [1, 0, 0], hints: ["What is directly visible?"], explain: "A student is missing → Inference. Black-and-white photo → Observation. Empty desk → Observation." },
      { type: "sort", q: "Match features to possible effects in a warning poster.", items: ["Large warning text", "Monochrome scene", "Bold red"], bins: ["Urgency", "Somber mood"], answer: [0, 1, 0], hints: ["Compare the message with the photograph."], explain: "Large warning text → Urgency. Monochrome scene → Somber mood. Bold red → Urgency." },
      { type: "mcq", q: "What is the effect of the black-and-white photograph?", options: ["A sombre, mournful mood", "A cheerful mood", "It makes the poster cheaper", "It shows it is old"], answer: 0, hints: ["Think of mourning.", "Colour drains away.", "Sombre."], explain: "Black and white creates a sad, serious mood." },
      { type: "mcq", q: "Which is the strongest analytical sentence?", options: ["The contrast between the trivial 'ok' and the empty desk shocks readers into seeing how small choices have fatal consequences.", "The poster is about phones.", "There is a desk and a phone.", "I think it is a good poster."], answer: 0, hints: ["Analysis names a technique.", "And explains its effect.", "The first."], explain: "It identifies a technique and explains its effect on the audience." }
    ],
    reflect: R("Audience and purpose first", "Linking techniques to effects", "The TOK link"),
    parent: "Your child analysed how a poster uses images and words to persuade.",
    teacher: "Paper 1: shows identifying text type, audience and purpose and analysing visual and verbal techniques and their effects.",
    done: "Text type, audience, purpose, then technique and effect." },

  { ...SC("Biology"), id: "dp11-bio-membranes", grade: 11, title: "Membrane transport", topic: "Cell biology",
    caps: dp("Biology (SL/HL)", "membranes and membrane transport (diffusion, facilitated diffusion, osmosis, active transport)"),
    intention: "Today I am comparing the ways substances cross cell membranes.", prompt: "How does a cell let in what it needs and keep out what it doesn't?",
    lesson: [
      { h: "The membrane", say: "The cell membrane is a phospholipid bilayer with proteins embedded in it. It is partially permeable: small non-polar molecules pass easily; ions and large molecules need help.", html: P("Phospholipid bilayer + proteins = <b>partially permeable</b>") },
      { h: "Passive transport", say: "Three processes move substances down a concentration gradient: simple diffusion, facilitated diffusion through channel proteins, and osmosis. None of them uses energy from ATP.", html: chainRow(["Simple diffusion", "Facilitated diffusion", "Osmosis"]) + P("Down the gradient · <b>no ATP</b>") },
      { h: "Active transport", say: "Active transport uses ATP and pump proteins to move substances against their concentration gradient. An example is the sodium–potassium pump in nerve cells.", html: P("Against the gradient · <b>uses ATP</b>") },
      TOK("The fluid mosaic model replaced earlier models. What makes scientists accept a new model?")
    ],
    example: { q: "Root hair cells absorb mineral ions from soil where the ions are less concentrated. Which process is needed?", steps: ["The ions move from low to high concentration.", "That is against the gradient.", "So active transport, using ATP, is needed."] },
    questions: [
      { type: "sort", q: "Classify transport processes.", items: ["Energy-driven pump", "Osmosis", "Simple diffusion"], bins: ["Passive", "Active"], answer: [1, 0, 0], hints: ["Which uses energy directly?"], explain: "Energy-driven pump → Active. Osmosis → Passive. Simple diffusion → Passive." },
      { type: "sort", q: "Match structures to functions.", items: ["Carrier", "Phospholipid bilayer", "Channel"], bins: ["Selective passage", "Barrier", "Binds and changes shape"], answer: [2, 1, 0], hints: ["Think about the route across the membrane."], explain: "Carrier → Binds and changes shape. Phospholipid bilayer → Barrier. Channel → Selective passage." },
      { type: "order", q: "Trace water by osmosis towards lower water potential.", items: ["Higher water potential side", "Partially permeable membrane", "Lower water potential side"], orderLabel: "first to last", hints: ["Follow net movement."], explain: "Higher water potential side → Partially permeable membrane → Lower water potential side." },
      { type: "mcq", q: "Why can oxygen diffuse straight through the bilayer?", options: ["It is small and non-polar", "It is large and charged", "It uses a pump", "It is a protein"], answer: 0, hints: ["The bilayer's core is non-polar.", "Small molecules slip through.", "Small and non-polar."], explain: "Small non-polar molecules pass through the lipid bilayer." },
      { type: "mcq", q: "Which describes the sodium–potassium pump?", options: ["Active transport against concentration gradients", "Simple diffusion", "Osmosis", "Passive movement down a gradient"], answer: 0, hints: ["A pump.", "Uses ATP.", "Active transport."], explain: "It actively pumps ions against their gradients." }
    ],
    reflect: R("Passive versus active", "Down or against the gradient", "The TOK link"),
    parent: "Your child compared the ways substances move into and out of cells.",
    teacher: "Shows describing membrane structure and distinguishing diffusion, facilitated diffusion, osmosis and active transport.",
    done: "Passive: down the gradient, no ATP. Active: against it, using ATP." },

  { ...CORE("Theory of Knowledge"), id: "dp11-tok-questions", grade: 11, title: "Knowledge questions", topic: "TOK: thinking about knowledge",
    caps: dp("Theory of Knowledge", "knowledge questions; the knower; areas of knowledge"),
    intention: "Today I am asking questions about knowledge itself.", prompt: "How do you know that what you learnt in history is true?",
    lesson: [
      { h: "Questions about knowledge", say: "TOK asks how we know what we claim to know. A knowledge question is about knowledge itself, and it is open to debate. It uses TOK concepts such as evidence, certainty, truth and interpretation.", html: chainRow(["About knowledge", "Contestable", "Uses TOK concepts"]) },
      { h: "Subject question or knowledge question?", say: "When did apartheid end is a history question. How can historians decide which sources to trust is a knowledge question.", html: P("<b>Subject:</b> When did apartheid end?") + P("<b>Knowledge:</b> How do historians decide which sources to trust?") },
      { h: "Areas of knowledge", say: "TOK compares how knowledge is made in different areas: mathematics, the natural sciences, the human sciences, history and the arts.", html: chainRow(["Mathematics", "Natural sciences", "Human sciences", "History", "The arts"]) }
    ],
    example: { q: "Turn 'Is climate change real?' into a knowledge question.", steps: ["Move from the topic to how we know.", "Use TOK concepts: evidence, certainty, consensus.", "'How much certainty is needed before scientific knowledge should guide action?'"] },
    questions: [
      { type: "sort", q: "Classify research questions.", items: ["Who wrote it?", "When was it published?", "What counts as evidence?"], bins: ["Factual", "Knowledge"], answer: [0, 0, 1], hints: ["Which question asks how we know?"], explain: "Who wrote it? → Factual. When was it published? → Factual. What counts as evidence? → Knowledge." },
      { type: "sort", q: "Group contributions to a debate.", items: ["I agree because of the data.", "That is obvious.", "The sample misses a group."], bins: ["Reasoned", "Unsupported"], answer: [0, 1, 0], hints: ["Look for justification."], explain: "I agree because of the data. → Reasoned. That is obvious. → Unsupported. The sample misses a group. → Reasoned." },
      { type: "sort", q: "Match sources to areas of knowledge.", items: ["Controlled experiment", "Proof by induction", "Archive of letters"], bins: ["History", "Natural sciences", "Mathematics"], answer: [1, 2, 0], hints: ["Consider the method."], explain: "Controlled experiment → Natural sciences. Proof by induction → Mathematics. Archive of letters → History." },
      { type: "mcq", q: "Which is an area of knowledge in TOK?", options: ["The arts", "Sport", "Cooking", "Social media"], answer: 0, hints: ["Five areas.", "Maths, sciences, history…", "The arts."], explain: "The arts are one of the TOK areas of knowledge." },
      { type: "mcq", q: "Why compare areas of knowledge?", options: ["Different areas produce and test knowledge in different ways", "To decide which subject is best", "To memorise more facts", "It isn't useful"], answer: 0, hints: ["Maths uses proof.", "Science uses experiments.", "Different methods."], explain: "Comparing methods helps us understand the nature of knowledge." }
    ],
    reflect: R("Moving from topic to 'how do we know?'", "Using TOK concepts", "Comparing areas of knowledge"),
    parent: "Your child explored questions about how we know what we know.",
    teacher: "TOK: shows distinguishing subject-specific from knowledge questions and using TOK concepts across areas of knowledge.",
    done: "Ask how we know, not just what we know." },

  { ...CORE("Extended Essay"), id: "dp11-ee-question", grade: 11, title: "A strong research question", topic: "Extended Essay: getting started", category: "Planning and Organisation",
    caps: dp("Extended Essay", "choosing a topic and writing a focused, researchable research question (4 000 words)"),
    intention: "Today I am shaping a focused research question for the Extended Essay.", prompt: "What topic could you happily research for months?",
    lesson: [
      { h: "What the EE is", say: "The Extended Essay is an independent research paper of up to 4 000 words, in one subject, guided by a supervisor.", html: P("Up to <b>4 000 words</b> · one subject · a supervisor") },
      { h: "Narrow the topic", say: "Start broad, then narrow. Water becomes water in South Africa, then the effect of the 2018 Cape Town drought restrictions on household water use.", html: chainRow(["Water", "Water in South Africa", "Cape Town 2018 restrictions and household use"]) },
      { h: "A good research question", say: "A good research question is focused and arguable. You can research it with the time and sources you have. It is clearly linked to one subject.", html: chainRow(["Focused", "Researchable", "Arguable", "Subject-specific"]) }
    ],
    example: { q: "Improve: 'Is pollution bad?'", steps: ["It is too broad and has an obvious answer.", "Narrow it: a place, a pollutant, a measurable effect.", "'To what extent did the 2020 lockdown reduce nitrogen dioxide levels in Johannesburg?'"] },
    questions: [
      { type: "order", q: "Narrow a research topic from broadest to most focused.", items: ["Education", "School attendance in Limpopo", "Attendance at one school in 2025"], orderLabel: "first to last", hints: ["Limit place and time."], explain: "Education → School attendance in Limpopo → Attendance at one school in 2025." },
      { type: "sort", q: "Group research scopes.", items: ["One treaty in 1919", "All human migration", "All wars in history"], bins: ["Broad", "Focused"], answer: [1, 0, 0], hints: ["Could a short essay cover it?"], explain: "One treaty in 1919 → Focused. All human migration → Broad. All wars in history → Broad." },
      { type: "order", q: "Plan an extended essay.", items: ["Check source availability", "Refine the question using those sources", "Draft an answer", "Revise the draft"], orderLabel: "first to last", hints: ["Check feasibility before drafting."], explain: "Check source availability → Refine the question using those sources → Draft an answer → Revise the draft." },
      { type: "mcq", q: "What does 'researchable' mean?", options: ["You can find enough evidence in the time you have", "It has never been studied", "It needs a laboratory", "It is easy"], answer: 0, hints: ["Can you actually answer it?", "With available sources.", "Enough evidence."], explain: "A researchable question can be answered with accessible evidence." },
      { type: "mcq", q: "Who guides you during the Extended Essay?", options: ["A supervisor", "Nobody", "Your classmates", "The IB examiner directly"], answer: 0, hints: ["A teacher at your school.", "They meet with you.", "Supervisor."], explain: "A supervisor at school guides the EE." }
    ],
    reflect: R("Narrowing the topic", "Checking the four qualities", "Rewriting a weak question"),
    parent: "Your child learnt how to shape a focused research question for the Extended Essay.",
    teacher: "Extended Essay: shows narrowing a topic and evaluating research questions for focus, feasibility, arguability and subject fit.",
    done: "Narrow the topic until the question is focused, researchable and arguable." },

  // ===================== DP YEAR 2 (GRADE 12) =====================
  { ...AA, id: "dp12-aa-binomial", grade: 12, title: "The binomial theorem", topic: "Number and algebra", category: "Pattern Thinking",
    caps: dp("Mathematics: Analysis and Approaches (SL/HL)", "Topic 1, number and algebra (binomial theorem; Pascal's triangle; ⁿCᵣ)"),
    intention: "Today I am expanding powers of brackets with the binomial theorem.", prompt: "What patterns can you see in Pascal's triangle?",
    lesson: [
      { h: "Pascal's triangle", say: "Each number in Pascal's triangle is the sum of the two above it. The rows give the coefficients for expanding a plus b to a power.", html: P("1<br>1 1<br>1 2 1<br>1 3 3 1<br>1 4 6 4 1") },
      { h: "The theorem", say: "The binomial theorem expands a plus b to the n. It is the sum of n choose r, times a to the n minus r, times b to the r.", html: P("(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ") },
      { h: "Finding one term", say: "The general term is n choose r, a to the n minus r, b to the r. For example, find the x squared term in x plus 2 to the 5. Use r equals 3. That gives 10 times x squared times 8, which is 80 x squared.", html: P("ⁿCᵣ aⁿ⁻ʳ bʳ → ⁵C₃ x² 2³ = <b>80x²</b>") },
      TOK("Pascal's triangle was known in China, Persia and India centuries before Pascal. What does this suggest about who gets credit for knowledge?")
    ],
    example: { q: "Expand (x + 1)³.", steps: ["Row 3 of Pascal's triangle: 1, 3, 3, 1.", "x³ + 3x²(1) + 3x(1)² + 1³.", "x³ + 3x² + 3x + 1."] },
    questions: [
      { type: "sort", q: "Match binomial coefficients.", items: ["5 choose 3", "5 choose 1", "5 choose 2"], bins: ["10", "5"], answer: [0, 1, 0], hints: ["Use symmetry in Pascal’s triangle."], explain: "5 choose 3 → 10. 5 choose 1 → 5. 5 choose 2 → 10." },
      { type: "order", q: "Order Pascal rows from lowest to highest power.", items: ["1 1", "1 2 1", "1 3 3 1", "1 4 6 4 1"], orderLabel: "first to last", hints: ["Each new row has one more entry."], explain: "1 1 → 1 2 1 → 1 3 3 1 → 1 4 6 4 1." },
      { type: "sort", q: "Match the x coefficient in each expansion.", items: ["(1 + 6x)⁴", "(1 + 3x)³", "(1 + 2x)⁴"], bins: ["24", "8", "9"], answer: [0, 2, 1], hints: ["Multiply the exponent by the coefficient inside."], explain: "(1 + 6x)⁴ → 24. (1 + 3x)³ → 9. (1 + 2x)⁴ → 8." },
      { type: "num", q: "How many terms are in the expansion of (a + b)⁷?", answer: "8", options: ["8", "7", "14", "6"], hints: ["Always one more than the power.", "7 + 1.", "8."], explain: "(a + b)ⁿ has n + 1 terms." },
      { type: "mcq", q: "What is the constant term in (x + 3)²?", options: ["9", "6", "3", "1"], answer: 0, hints: ["Expand: x² + 6x + 9.", "The term with no x.", "9."], explain: "x² + 6x + 9; the constant term is 9." }
    ],
    reflect: R("Using Pascal's triangle", "The general term", "The TOK link"),
    parent: "Your child used the binomial theorem to expand powers of brackets.",
    teacher: "Shows using Pascal's triangle and ⁿCᵣ, applying the binomial theorem and finding specific terms.",
    done: "Use ⁿCᵣ aⁿ⁻ʳ bʳ; the coefficients come from Pascal's triangle." },

  { ...AI, id: "dp12-ai-chi-squared", grade: 12, title: "The chi-squared test", topic: "Statistics: hypothesis testing", category: "Inquiry and Exploration",
    caps: dp("Mathematics: Applications and Interpretation (SL/HL)", "Topic 4, statistics (χ² test for independence; hypotheses; p-values; degrees of freedom)"),
    intention: "Today I am testing whether two variables are independent.", prompt: "Does gender affect which sport people prefer? How could you test it?",
    lesson: [
      { h: "Hypotheses", say: "The null hypothesis says the variables are independent. The alternative says they are not. We test at a significance level, often 5 percent.", html: P("H₀: independent · H₁: not independent · level 5%") },
      { h: "Observed and expected", say: "For each cell, the expected frequency is row total times column total, divided by the grand total. The chi-squared statistic measures how far observed values are from expected.", html: P("Expected = (row total × column total) ÷ grand total") },
      { h: "The decision", say: "If the p-value is less than the significance level, reject the null hypothesis. Degrees of freedom are rows minus 1, times columns minus 1.", html: P("p < 0.05 → reject H₀ · df = (r − 1)(c − 1)") },
      TOK("A 5% significance level means we will sometimes be wrong. How much uncertainty is acceptable in knowledge claims?")
    ],
    example: { q: "A 2 × 3 table gives p = 0.02 at the 5% level. What do you conclude?", steps: ["Compare: 0.02 < 0.05.", "Reject H₀.", "There is evidence that the variables are not independent."] },
    questions: [
      { type: "sort", q: "Match test terms.", items: ["Association", "Observed count", "No association"], bins: ["Null hypothesis", "Alternative", "Data"], answer: [1, 2, 0], hints: ["Which statement assumes independence?"], explain: "Association → Alternative. Observed count → Data. No association → Null hypothesis." },
      { type: "sort", q: "Match expected counts when the row total is 20 and table total is 100.", items: ["Column total 20", "Column total 50", "Column total 30"], bins: ["10", "6", "4"], answer: [2, 0, 1], hints: ["Multiply the two margins and divide by the grand total."], explain: "Column total 20 → 4. Column total 50 → 10. Column total 30 → 6." },
      { type: "sort", q: "Match table sizes to degrees of freedom.", items: ["4 by 4", "2 by 3", "3 by 4"], bins: ["6", "2", "9"], answer: [2, 1, 0], hints: ["Subtract one from each dimension before multiplying."], explain: "4 by 4 → 9. 2 by 3 → 2. 3 by 4 → 6." },
      { type: "mcq", q: "At the 5% level, p = 0.12. What do you do?", options: ["Do not reject H₀", "Reject H₀", "Change the data", "Use a 15% level instead"], answer: 0, hints: ["Compare 0.12 with 0.05.", "It is bigger.", "Don't reject."], explain: "0.12 > 0.05, so there isn't enough evidence to reject H₀." },
      { type: "mcq", q: "Why should expected frequencies not be too small?", options: ["The χ² test becomes unreliable", "Small numbers are illegal", "It makes p bigger", "It doesn't matter"], answer: 0, hints: ["The test has conditions.", "Expected values should usually be at least 5.", "Unreliable."], explain: "Small expected frequencies make the test unreliable." }
    ],
    reflect: R("Writing H₀ and H₁", "Expected frequencies", "Comparing p with the level"),
    parent: "Your child learnt to test whether two things are linked, using a statistical test.",
    teacher: "Shows stating hypotheses, calculating expected frequencies and degrees of freedom, and drawing conclusions from p-values.",
    done: "State H₀, compare p with the level, and conclude in context." },

  { ...LL, id: "dp12-ll-global-issue", grade: 12, title: "Exploring a global issue", topic: "Individual oral", category: "Communication",
    caps: dp("Language A: Language and Literature (SL/HL)", "individual oral (exploring a global issue through a literary and a non-literary text)"),
    intention: "Today I am planning how two texts explore a global issue.", prompt: "Which global issue matters most to you?",
    lesson: [
      { h: "The individual oral", say: "In the individual oral, you explore one global issue. You look at how it is presented in one literary text and one non-literary text. You discuss their content and their form.", html: chainRow(["Global issue", "Literary text", "Non-literary text"]) },
      { h: "Choosing the issue", say: "A global issue is significant and transnational, which means it crosses borders. It is felt in everyday life. Examples are access to education, gender roles and the impact of technology.", html: chainRow(["Significant", "Transnational", "Everyday impact"]) },
      { h: "Focusing on extracts", say: "Choose a short extract from each text. Analyse how the authors' choices present the issue, and compare the two texts, rather than just retelling them.", html: P("Content <b>and</b> form · compare, don't retell") },
      TOK("Can a work of fiction give us knowledge about real global issues?")
    ],
    example: { q: "How might a poem and the texting-and-driving poster explore 'the impact of technology'?", steps: ["Issue: technology's effect on attention and safety.", "The poster uses an empty desk to show the cost of distraction.", "A poem might use imagery of screens and absence; comparing their methods shows two angles on one issue."] },
    questions: [
      { type: "sort", q: "Group texts for comparison.", items: ["Poem", "Advertisement", "Novel"], bins: ["Literary", "Non-literary"], answer: [0, 1, 0], hints: ["Consider genre."], explain: "Poem → Literary. Advertisement → Non-literary. Novel → Literary." },
      { type: "order", q: "Narrow a global issue from broadest to most specific.", items: ["Inequality", "Unequal access to education", "Transport barriers to rural schooling"], orderLabel: "first to last", hints: ["Specify a sector and a barrier."], explain: "Inequality → Unequal access to education → Transport barriers to rural schooling." },
      { type: "sort", q: "Match author choices to media.", items: ["Camera angle", "Stanza pattern", "Line break"], bins: ["Poem", "Photograph"], answer: [1, 0, 0], hints: ["Identify the form."], explain: "Camera angle → Photograph. Stanza pattern → Poem. Line break → Poem." },
      { type: "mcq", q: "Why choose short extracts?", options: ["They allow close, detailed analysis", "They are faster to memorise", "Long texts are banned", "To avoid analysis"], answer: 0, hints: ["Time is limited.", "Look closely.", "Detailed analysis."], explain: "Short extracts allow close analysis within the time." },
      { type: "mcq", q: "Which sentence compares the texts?", options: ["While the poster shocks with a single image, the poem builds unease slowly through repetition.", "The poster is red.", "The poem has stanzas.", "Both texts are good."], answer: 0, hints: ["It links both texts.", "Through their methods.", "The first."], explain: "It compares how each text presents the issue." }
    ],
    reflect: R("Choosing a global issue", "Picking extracts", "Comparing content and form"),
    parent: "Your child planned how to explore a global issue through two different texts.",
    teacher: "Individual oral: shows selecting a global issue and planning comparative analysis of content and form across text types.",
    done: "One global issue, two texts: compare how each presents it." },

  { ...SC("Chemistry"), id: "dp12-chem-equilibrium", grade: 12, title: "Equilibrium and Le Chatelier's principle", topic: "Equilibrium",
    caps: dp("Chemistry (SL/HL)", "dynamic equilibrium; Le Chatelier's principle; effect of conditions on equilibrium position"),
    intention: "Today I am predicting how equilibria respond to change.", prompt: "Why does a fizzy drink go flat when you open it?",
    lesson: [
      { h: "Dynamic equilibrium", say: "In a closed system, a reversible reaction reaches dynamic equilibrium. The forward and reverse reactions keep going at equal rates. So the concentrations stay constant.", html: P("Rate forward = rate reverse · concentrations <b>constant</b>") },
      { h: "Le Chatelier's principle", say: "If conditions change, the equilibrium shifts to oppose the change. Adding a reactant shifts it to the right. Increasing pressure shifts it towards fewer gas molecules.", html: chainRow(["Add reactant: shift right", "More pressure: fewer gas moles", "Catalyst: no shift"]) },
      { h: "Temperature", say: "Raising the temperature favours the endothermic direction. A catalyst speeds up both directions equally, so it doesn't change the position of equilibrium.", html: P("Heat → favours <b>endothermic</b> direction") },
      TOK("Le Chatelier's principle predicts but doesn't explain. Is a useful rule the same as understanding?")
    ],
    example: { q: "N₂ + 3H₂ ⇌ 2NH₃ (exothermic). What happens to the yield of ammonia if pressure increases?", steps: ["Left side: 4 gas moles; right side: 2.", "Higher pressure favours fewer gas moles.", "The equilibrium shifts right, increasing the yield of ammonia."] },
    questions: [
      { type: "sort", q: "Group properties at dynamic equilibrium in a closed system.", items: ["Forward and reverse rates", "Reactant and product concentrations", "Concentrations over time"], bins: ["Equal", "Constant", "May differ"], answer: [0, 2, 1], hints: ["Rates balance while both reactions continue."], explain: "Forward and reverse rates → Equal. Reactant and product concentrations → May differ. Concentrations over time → Constant." },
      { type: "sort", q: "Match disturbances to the favoured response.", items: ["Add reactant", "Add product", "Remove product"], bins: ["Forward", "Reverse"], answer: [0, 1, 0], hints: ["Consider how the system opposes the change."], explain: "Add reactant → Forward. Add product → Reverse. Remove product → Forward." },
      { type: "sort", q: "Group effects of a catalyst at fixed temperature.", items: ["Reverse rate at given concentrations", "Forward rate at given concentrations", "Equilibrium constant"], bins: ["Increases", "Unchanged"], answer: [0, 0, 1], hints: ["Both directions are accelerated."], explain: "Reverse rate at given concentrations → Increases. Forward rate at given concentrations → Increases. Equilibrium constant → Unchanged." },
      { type: "mcq", q: "More H₂ is added to N₂ + 3H₂ ⇌ 2NH₃. What happens?", options: ["The equilibrium shifts right", "It shifts left", "Nothing", "The catalyst is used up"], answer: 0, hints: ["The system opposes the change.", "It uses up the extra H₂.", "Right."], explain: "The system shifts right to use up the added reactant." },
      { type: "mcq", q: "Why does a fizzy drink go flat when opened?", options: ["Lower pressure shifts CO₂ out of solution", "The drink gets heavier", "The sugar reacts", "Light destroys the bubbles"], answer: 0, hints: ["Opening releases pressure.", "Dissolved CO₂ comes out.", "Pressure."], explain: "Releasing pressure shifts the equilibrium so CO₂ leaves the solution." }
    ],
    reflect: R("Opposing the change", "Counting gas moles", "The TOK link"),
    parent: "Your child predicted how chemical equilibria respond to changes in conditions.",
    teacher: "Shows describing dynamic equilibrium and applying Le Chatelier's principle to concentration, pressure, temperature and catalysts.",
    done: "The equilibrium shifts to oppose any change; a catalyst doesn't shift it." },

  { ...SC("Physics"), id: "dp12-phys-momentum", grade: 12, title: "Momentum and impulse", topic: "Mechanics",
    caps: dp("Physics (SL/HL)", "momentum and impulse; conservation of linear momentum; collisions"),
    intention: "Today I am using conservation of momentum in collisions.", prompt: "Why do airbags reduce injuries?",
    lesson: [
      { h: "Momentum", say: "Momentum is mass times velocity, measured in kilogram metres per second. It is a vector, so direction matters.", html: P("p = mv") },
      { h: "Conservation", say: "In an isolated system, total momentum before a collision equals total momentum after.", html: P("Σp before = <b>Σp after</b>") },
      { h: "Impulse", say: "Impulse is force times time, and it equals the change in momentum. Airbags increase the time of impact, so the force on the passenger is smaller.", html: P("FΔt = Δp · longer Δt → smaller <b>F</b>") },
      TOK("Conservation laws are assumed to hold everywhere in the universe. On what basis can we make such a universal claim?")
    ],
    example: { q: "A 2 kg trolley at 3 m/s hits a stationary 1 kg trolley, and they stick together. Find their velocity.", steps: ["Momentum before: 2 × 3 + 1 × 0 = 6 kg m/s.", "After: (2 + 1)v = 6.", "v = 2 m/s."] },
    questions: [
      { type: "sort", q: "Match momentum in kg·m·s⁻¹ for a 4 kg mass.", items: ["−5 m·s⁻¹", "5 m·s⁻¹", "0 m·s⁻¹"], bins: ["20", "−20", "0"], answer: [1, 0, 2], hints: ["Keep the velocity sign."], explain: "−5 m·s⁻¹ → −20. 5 m·s⁻¹ → 20. 0 m·s⁻¹ → 0." },
      { type: "order", q: "Find the speed when momentum is 12 kg·m·s⁻¹ and mass is 4 kg.", items: ["Write p = mv", "Divide both sides by m", "Evaluate 12 ÷ 4"], orderLabel: "first to last", hints: ["Rearrange for velocity."], explain: "The speed is 3 m·s⁻¹." },
      { type: "sort", q: "Match momentum changes in kg·m·s⁻¹.", items: ["10 to 40", "40 to 10", "20 to 20"], bins: ["30", "−30", "0"], answer: [0, 1, 2], hints: ["Subtract initial momentum from final momentum."], explain: "10 to 40 → 30. 40 to 10 → −30. 20 to 20 → 0." },
      { type: "mcq", q: "Why do airbags reduce injury?", options: ["They increase the impact time, reducing the force", "They reduce the passenger's mass", "They stop the car faster", "They add momentum"], answer: 0, hints: ["FΔt = Δp.", "Δp is fixed.", "Longer time, smaller force."], explain: "A longer stopping time means a smaller force for the same change in momentum." },
      { type: "mcq", q: "Why is momentum a vector?", options: ["It depends on velocity, which has direction", "Mass has direction", "It is always positive", "It isn't a vector"], answer: 0, hints: ["p = mv.", "Velocity has direction.", "So does p."], explain: "Momentum has the direction of the velocity." }
    ],
    reflect: R("p = mv", "Before = after", "Linking impulse to safety"),
    parent: "Your child used momentum to analyse collisions and explain car safety features.",
    teacher: "Shows calculating momentum and impulse and applying conservation of momentum to collisions.",
    done: "Total momentum is conserved; impulse = FΔt = change in momentum." },

  { ...CORE("Theory of Knowledge"), id: "dp12-tok-essay", grade: 12, title: "Building a TOK essay argument", topic: "TOK: the essay",
    caps: dp("Theory of Knowledge", "the TOK essay (claims, counterclaims and real-life examples across two areas of knowledge)"),
    intention: "Today I am building claims and counterclaims for a TOK essay.", prompt: "Can you think of something experts were once certain about that turned out to be wrong?",
    lesson: [
      { h: "The prescribed title", say: "The TOK essay answers one of six prescribed titles, in up to 1 600 words, usually exploring two areas of knowledge.", html: P("Up to <b>1 600 words</b> · a prescribed title · two areas of knowledge") },
      { h: "Claims and counterclaims", say: "Each claim is supported by a specific real-life example and then tested with a counterclaim. This shows you see more than one side.", html: chainRow(["Claim", "Example", "Counterclaim", "Example", "Evaluation"]) },
      { h: "Good examples", say: "Use specific, real examples, not hypothetical ones. For instance, the shift from Newton's to Einstein's physics shows that even very successful scientific knowledge can be revised.", html: P("Specific and real: <b>Newton → Einstein</b>") }
    ],
    example: { q: "Title idea: 'Is certainty possible in the natural sciences?' Give a claim and a counterclaim.", steps: ["Claim: scientific knowledge is provisional; Newton's laws were revised by Einstein.", "Counterclaim: some findings, such as the Earth orbiting the Sun, are so well supported they are effectively certain.", "Evaluation: science aims at reliability rather than absolute certainty."] },
    questions: [
      { type: "order", q: "Order essay planning milestones.", items: ["Interpret the title", "Select examples for the title", "Draft the argument", "Edit for length"], orderLabel: "first to last", hints: ["Understand the question first."], explain: "Interpret the title → Select examples for the title → Draft the argument → Edit for length." },
      { type: "sort", q: "Match argument roles.", items: ["Initial position", "Weighing both views", "Challenge to the position"], bins: ["Claim", "Counterclaim", "Evaluation"], answer: [0, 2, 1], hints: ["Look for challenge and judgement."], explain: "Initial position → Claim. Weighing both views → Evaluation. Challenge to the position → Counterclaim." },
      { type: "sort", q: "Group examples by field.", items: ["Revising a theory of gravity", "Reinterpreting an archive", "Testing a motion model"], bins: ["Natural sciences", "History"], answer: [0, 1, 0], hints: ["Consider the method used."], explain: "Revising a theory of gravity → Natural sciences. Reinterpreting an archive → History. Testing a motion model → Natural sciences." },
      { type: "mcq", q: "What should follow a claim and counterclaim?", options: ["An evaluation that weighs them", "A new topic", "The bibliography", "Nothing"], answer: 0, hints: ["Don't just list.", "Weigh them up.", "Evaluate."], explain: "Evaluation shows your judgement." },
      { type: "mcq", q: "Why explore two areas of knowledge?", options: ["To compare how knowledge works in different areas", "To make the essay longer", "Because one is not allowed", "To avoid examples"], answer: 0, hints: ["TOK compares.", "Different methods.", "Comparison."], explain: "Comparing areas reveals differences in how knowledge is made." }
    ],
    reflect: R("Claim and counterclaim", "Finding real examples", "Evaluating"),
    parent: "Your child built claims and counterclaims for a Theory of Knowledge essay.",
    teacher: "TOK essay: shows constructing claims and counterclaims supported by specific real-life examples and evaluating them across areas of knowledge.",
    done: "Claim, example, counterclaim, example, then evaluate." }
  );
}
