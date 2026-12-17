"use strict";

// ---------- Learn units: Grade 9 (CAPS Senior Phase). Original content. ----------
const ARTICLE_PHONES = `<div class="passage-text"><p><b>Should Cellphones Be Allowed in Class?</b> <span class="muted">(a 2to.iQ article)</span></p>
<p>Across South Africa, schools are debating whether learners should be allowed to use cellphones in class. Some schools ban them completely, while others allow them for learning.</p>
<p>Supporters say phones give learners access to dictionaries, calculators and videos that explain hard topics. For learners without books at home, a phone may be their main way to research.</p>
<p>However, many teachers say phones distract learners. Notifications interrupt concentration, and some learners use social media during lessons. Studies in several countries have found that test results improved after phones were banned.</p>
<p>There are also safety concerns. Phones can be stolen, and cyberbullying can continue during school hours.</p>
<p>Some schools have found a middle path: phones stay in bags unless the teacher asks learners to use them for a task. This keeps the benefits while reducing distraction.</p></div>`;
const UNITS_G9 = [
  // ===================== GRADE 9 MATHEMATICS =====================
  { id: "g9-factorise", grade: 9, subject: "Mathematics", title: "Factorising expressions", topic: "Common factors and difference of squares", domain: "Logical and Analytical Thinking", category: "Pattern Thinking",
    caps: "CAPS Grade 9 Mathematics, Term 1: Algebraic expressions (products of binomials; factorise by taking out a common factor; difference of two squares; trinomials)",
    intention: "Today I am factorising expressions, which is expanding in reverse.", prompt: "How do you check that you factorised correctly?",
    lesson: [
      { h: "Factorising undoes expanding", say: "Expanding three times x plus two gives three x plus six. Factorising goes backwards: three x plus six becomes three times x plus two.", html: chainRow(["3(x + 2)", "⇄", "3x + 6"]) + P("<b>Factorise</b> means write as a <b>product</b>.") },
      { h: "Common factor", say: "Find the highest common factor of all the terms. In four x squared plus eight x, the common factor is four x. So it is four x times x plus two.", html: chainRow(["4x² + 8x", "= 4x(x + 2)"]) + P("Take out the <b>highest common factor</b>.") },
      { h: "Difference of two squares", say: "A squared minus b squared always factorises to a minus b times a plus b. So x squared minus nine is x minus three times x plus three.", html: chainRow(["a² − b² = (a − b)(a + b)", "x² − 9 = (x − 3)(x + 3)"]) + P("Look for two <b>perfect squares</b> with a <b>minus</b> between them.") }
    ],
    example: { q: "Factorise 5a² − 15a.", steps: ["Both terms contain 5 and a.", "The highest common factor is 5a.", "5a(a − 3). Check: 5a × a = 5a², 5a × (−3) = −15a."] },
    questions: [
      { type: "sort", q: "Match each expression to a factorisation.", items: ["12x + 6", "6 + 12x", "6x + 12"], bins: ["6(x + 2)", "6(2x + 1)"], answer: [1, 1, 0], hints: ["Expand to check both terms."], explain: "12x + 6 → 6(2x + 1). 6 + 12x → 6(2x + 1). 6x + 12 → 6(x + 2)." },
      { type: "sort", q: "Match differences of squares.", items: ["y² − 25", "y² − 4", "y² − 9"], bins: ["(y − 5)(y + 5)", "(y − 3)(y + 3)", "(y − 2)(y + 2)"], answer: [0, 2, 1], hints: ["Take the square root of each constant."], explain: "y² − 25 → (y − 5)(y + 5). y² − 4 → (y − 2)(y + 2). y² − 9 → (y − 3)(y + 3)." },
      { type: "order", q: "Factorise 3m² + 9m by taking out 3m.", items: ["Identify the common factor", "Divide each term by 3m", "Write 3m outside (m + 3)"], orderLabel: "first to last", hints: ["Check by multiplying back."], explain: "Identify the common factor → Divide each term by 3m → Write 3m outside (m + 3)." },
      { type: "mcq", q: "Which can be factorised as a difference of two squares?", options: ["x² − 49", "x² + 49", "x² − 7", "x² − 2x"], answer: 0, hints: ["You need two perfect squares.", "And a minus sign.", "49 = 7²."], explain: "x² − 49 = (x − 7)(x + 7)." },
      { type: "mcq", q: "Expand to check: (x − 4)(x + 4) = ?", options: ["x² − 16", "x² + 16", "x² − 8x − 16", "2x"], answer: 0, hints: ["Multiply every term.", "x² + 4x − 4x − 16.", "The middle terms cancel."], explain: "The middle terms cancel, leaving x² − 16." }
    ],
    reflect: { q: "What helped you most?", options: ["Finding the HCF", "Spotting perfect squares", "Expanding to check", "Not sure"] },
    parent: "Your child factorised algebraic expressions using common factors and the difference of two squares.",
    teacher: "Shows factorising by highest common factor and difference of two squares, and checking by expansion.",
    done: "Factorising writes an expression as a product. Always check by expanding." },

  { id: "g9-graphs", grade: 9, subject: "Mathematics", title: "Straight-line graphs", topic: "Linear graphs: gradient and y-intercept", domain: "Logical and Analytical Thinking", category: "Pattern Thinking",
    caps: "CAPS Grade 9 Mathematics, Term 3: Graphs (draw and interpret linear graphs; gradient and y-intercept; y = mx + c)",
    intention: "Today I am reading the gradient and y-intercept of a straight line.", prompt: "What does a steeper line tell you?",
    lesson: [
      { h: "y = mx + c", say: "Every straight line can be written as y equals m x plus c. The number m is the gradient, the steepness. The number c is where the line crosses the y-axis.", html: chainRow(["y = mx + c", "m: gradient", "c: y-intercept"]) + P("For y = 2x + 1, the gradient is <b>2</b> and the line crosses the y-axis at <b>1</b>.") },
      { h: "Table of values", say: "For y equals two x plus one: when x is zero, y is one. When x is one, y is three. When x is two, y is five. Each step right, y goes up by two.", html: chainRow(["x: 0, 1, 2", "y: 1, 3, 5"]) + P("y goes up by the <b>gradient</b> each time x goes up by 1.") },
      { h: "Positive and negative gradients", say: "A positive gradient slopes up from left to right. A negative gradient slopes down. A gradient of zero is flat.", html: chainRow(["m > 0: up ↗", "m < 0: down ↘", "m = 0: flat →"]) + P("A bigger number means a <b>steeper</b> line.") }
    ],
    example: { q: "A taxi charges R10 plus R5 per kilometre. Write it as y = mx + c.", steps: ["The fixed amount is R10. That is where the line starts: c = 10.", "Each kilometre adds R5: m = 5.", "y = 5x + 10."] },
    questions: [
      { type: "sort", q: "Group lines by gradient.", items: ["y = x + 3", "y = 3x + 1", "y = 3x − 2"], bins: ["3", "1"], answer: [1, 0, 0], hints: ["Find the coefficient of x."], explain: "y = x + 3 → 1. y = 3x + 1 → 3. y = 3x − 2 → 3." },
      { type: "sort", q: "Match the y-intercept.", items: ["y = x + 7", "y = 7 − x", "y = 7x"], bins: ["7", "0"], answer: [0, 0, 1], hints: ["Set x to zero."], explain: "y = x + 7 → 7. y = 7 − x → 7. y = 7x → 0." },
      { type: "order", q: "Order the points on y = 3x + 1 by increasing y.", items: ["x = −2", "x = 0", "x = 4"], orderLabel: "first to last", hints: ["Calculate each output."], explain: "The outputs are −5, 1 and 13." },
      { type: "mcq", q: "Which line slopes down from left to right?", options: ["y = −2x + 5", "y = 2x + 5", "y = 5", "y = x"], answer: 0, hints: ["Look for a negative gradient.", "m < 0.", "y = −2x + 5."], explain: "A negative gradient slopes down." },
      { type: "mcq", q: "A phone contract costs R99 a month plus R1 per minute. Which equation fits?", options: ["y = x + 99", "y = 99x + 1", "y = 100x", "y = 99"], answer: 0, hints: ["The fixed amount is c.", "R1 per minute is the gradient.", "y = 1x + 99."], explain: "y = x + 99." }
    ],
    reflect: { q: "What helped you most?", options: ["The table of values", "Remembering y = mx + c", "Real-life examples", "Not sure"] },
    parent: "Your child read the gradient and y-intercept of straight-line graphs and used them in real situations.",
    teacher: "Shows identifying gradient and y-intercept from y = mx + c, substitution, sign of gradient, and modelling a context.",
    done: "In y = mx + c, m is the steepness and c is where the line starts." },

  { id: "g9-probability", grade: 9, subject: "Mathematics", title: "Probability", topic: "Chance and outcomes", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 9 Mathematics, Term 4: Probability (sample space; relative frequency; probability of simple events; compare predicted and actual results)",
    intention: "Today I am calculating the chance that something will happen.", prompt: "Why don't experiments always match the predicted probability?",
    lesson: [
      { h: "What is probability?", say: "Probability is how likely something is, from zero, impossible, to one, certain. A half means it is equally likely to happen or not.", html: chainRow(["0 impossible", "½ even chance", "1 certain"]) + P("Probability can be a <b>fraction</b>, <b>decimal</b> or <b>percentage</b>.") },
      { h: "Calculating it", say: "Probability equals the number of favourable outcomes divided by the total number of possible outcomes. The chance of rolling a six on a die is one out of six.", html: chainRow(["P = favourable ÷ total", "P(6) = 1/6"]) + P("The list of all outcomes is the <b>sample space</b>.") },
      { h: "Predicted and actual", say: "If you flip a coin 20 times, you expect about 10 heads, but you might get 12. The more times you try, the closer the result gets to the prediction.", html: chainRow(["Predicted: 10 heads", "Actual: 12 heads"]) + P("<b>Relative frequency</b> = how often it happened ÷ number of trials.") }
    ],
    example: { q: "A bag has 3 red and 5 blue sweets. What is the probability of picking red?", steps: ["Favourable outcomes: 3 red.", "Total: 3 + 5 = 8.", "P(red) = 3/8."] },
    questions: [
      { type: "sort", q: "Match chances on a fair six-sided die.", items: ["Exactly 3", "Even number", "Odd number"], bins: ["½", "⅙"], answer: [1, 0, 0], hints: ["Count favourable faces."], explain: "Exactly 3 → ⅙. Even number → ½. Odd number → ½." },
      { type: "order", q: "Order by chance on a fair die, least likely first.", items: ["Roll a 1", "Roll below 4", "Roll below 6"], orderLabel: "first to last", hints: ["Count matching faces."], explain: "The events cover one, three and five faces." },
      { type: "sort", q: "Classify events on a standard die.", items: ["Roll 0", "Roll 7", "Roll below 7"], bins: ["Impossible", "Certain"], answer: [0, 0, 1], hints: ["Check the smallest and largest faces."], explain: "Roll 0 → Impossible. Roll 7 → Impossible. Roll below 7 → Certain." },
      { type: "mcq", q: "A spinner has 4 equal parts: 2 green, 1 red, 1 yellow. What is P(green)?", options: ["1/2", "1/4", "2/3", "1"], answer: 0, hints: ["2 green out of 4.", "2/4.", "Simplify."], explain: "2/4 = 1/2." },
      { type: "mcq", q: "Lungi flips a coin 50 times and gets 29 heads. What is the relative frequency of heads?", options: ["29/50", "1/2", "21/50", "29/100"], answer: 0, hints: ["How often it happened.", "Divided by trials.", "29 ÷ 50."], explain: "Relative frequency = 29/50 = 0,58." }
    ],
    reflect: { q: "What helped you most?", options: ["Listing all outcomes", "The formula", "Thinking of real dice and coins", "Not sure"] },
    parent: "Your child calculated probabilities and compared predicted results with actual results.",
    teacher: "Shows determining sample spaces, calculating theoretical probability and relative frequency.",
    done: "Probability = favourable outcomes ÷ total outcomes." },

  // ===================== GRADE 9 ENGLISH HOME LANGUAGE =====================
  { id: "g9-argument", grade: 9, subject: "English Home Language", title: "Reading an argument", topic: "Argumentative texts", domain: "Communication and Expression", category: "Reflection",
    caps: "CAPS Grade 9 English Home Language: Reading and Viewing; Writing and Presenting (argumentative and discursive texts: claims, evidence, counter-arguments, conclusion)",
    intention: "Today I am analysing how an argument is built.", prompt: "Which side of the argument convinces you more, and why?",
    passage: ARTICLE_PHONES,
    lesson: [
      { h: "Read the article", say: "Read the article, or press Read aloud to hear it part by part.", html: ARTICLE_PHONES },
      { h: "Claims and evidence", say: "A claim is a point someone argues. Evidence supports it: facts, examples, statistics or expert views. A claim without evidence is weak.", html: chainRow(["Claim", "→", "Evidence", "→", "Explanation"]) + P("Ask: <b>what is the proof?</b>") },
      { h: "Discursive or argumentative?", say: "This article is discursive. It presents both sides fairly. An argumentative text takes one side and argues for it, but should still answer the other side.", html: chainRow(["Discursive: both sides", "Argumentative: one side"]) + P("A strong argument deals with the <b>counter-argument</b>.") }
    ],
    example: { q: "Which sentence gives evidence for banning phones?", steps: ["Look for facts, not just opinions.", "Studies found test results improved after bans.", "That is evidence from research."] },
    questions: [
      { type: "sort", q: "Match a text to its purpose.", items: ["Explore pros and cons", "Defend a position", "Weigh both sides"], bins: ["Discuss", "Persuade"], answer: [0, 1, 0], hints: ["Is the writer pushing one view?"], explain: "Explore pros and cons → Discuss. Defend a position → Persuade. Weigh both sides → Discuss." },
      { type: "sort", q: "Group arguments about phones in class.", items: ["Dictionary access", "Messages distract", "Calculator access"], bins: ["For", "Against"], answer: [0, 1, 0], hints: ["Look for benefits and drawbacks."], explain: "Dictionary access → For. Messages distract → Against. Calculator access → For." },
      { type: "sort", q: "Sort links between arguments.", items: ["On the other hand", "However", "Also"], bins: ["Contrast", "Addition"], answer: [0, 0, 1], hints: ["Look for a change of direction."], explain: "On the other hand → Contrast. However → Contrast. Also → Addition." },
      { type: "mcq", q: "What is the middle path the article suggests?", options: ["Phones stay in bags unless needed for a task", "Ban all phones", "Allow phones all the time", "Give everyone a tablet"], answer: 0, hints: ["Look at the last paragraph.", "A compromise.", "Phones in bags."], explain: "Phones stay away unless the teacher asks for them." },
      { type: "mcq", q: "Which would make the argument stronger?", options: ["Naming the studies and their results", "Using more capital letters", "Adding a joke", "Removing the evidence"], answer: 0, hints: ["Specific evidence is stronger.", "Readers can check it.", "Name the studies."], explain: "Specific, checkable evidence strengthens an argument." }
    ],
    reflect: { q: "How did you analyse the argument?", options: ["Finding claims", "Checking evidence", "Looking at both sides", "Not sure"] },
    parent: "Your child analysed how an argument is built with claims, evidence and counter-arguments.",
    teacher: "Shows distinguishing discursive from argumentative text, identifying claims, evidence, discourse markers and evaluating strength.",
    done: "Strong arguments use evidence and answer the other side." },

  { id: "g9-summary", grade: 9, subject: "English Home Language", title: "Writing a summary", topic: "Summary skills", domain: "Communication and Expression", category: "Planning and Organisation",
    caps: "CAPS Grade 9 English Home Language: Reading and Viewing (summarise a text: select main points, use own words, keep to a word limit)",
    intention: "Today I am learning to pick out main points and summarise in my own words.", prompt: "How did you decide what to leave out?",
    passage: ARTICLE_PHONES,
    lesson: [
      { h: "What a summary is", say: "A summary gives only the main points of a text, in your own words, much shorter than the original.", html: chainRow(["Main points", "Own words", "Short"]) + P("No examples, no repetition, no opinions of your own.") },
      { h: "How to do it", say: "Read the text. Underline one main point in each paragraph. Leave out examples and details. Rewrite the points in your own words. Check the word count.", html: chainRow(["Read", "Underline", "Cut details", "Rewrite", "Count"]) + P("Usually <b>one point per paragraph</b>.") },
      { h: "Example", say: "Instead of: For learners without books at home, a phone may be their main way to research. Write: Phones help learners who have few books.", html: `<div class="passage-text"><p><b>Original:</b> For learners without books at home, a phone may be their main way to research.</p><p><b>Summary point:</b> Phones help learners with few books.</p></div>` }
    ],
    example: { q: "Summarise paragraph 4 in one point.", steps: ["Paragraph 4 is about safety.", "Main idea: phones can be stolen and bullying continues.", "Phones create safety risks."] },
    questions: [
      { type: "order", q: "Plan a summary from reading to review.", items: ["Read the article", "Mark the main points", "Paraphrase those points", "Check the word limit"], orderLabel: "first to last", hints: ["Understand the text before writing."], explain: "Read the article → Mark the main points → Paraphrase those points → Check the word limit." },
      { type: "mcq", q: "Which is the best summary of paragraph 3?", options: ["Phones distract learners and may lower results.", "Teachers say many things.", "Studies in several countries exist.", "Notifications are sounds that phones make."], answer: 0, hints: ["What is the main point?", "Distraction and results.", "The first one."], explain: "It captures distraction and lower results." },
      { type: "sort", q: "Separate main points from examples.", items: ["Phones support learning", "Dictionary app", "Calculator app", "Phones distract learners"], bins: ["Main point", "Example"], answer: [0, 1, 1, 0], hints: ["Which ideas cover several details?"], explain: "Phones support learning → Main point. Dictionary app → Example. Calculator app → Example. Phones distract learners → Main point." },
      { type: "mcq", q: "Why use your own words?", options: ["It shows you understood the text", "It makes it longer", "It is easier to copy", "It is not needed"], answer: 0, hints: ["Copying does not show understanding.", "Rewording does.", "It shows understanding."], explain: "Rewording shows you understood it." },
      { type: "order", q: "Put the summary steps in order.", items: ["Read the whole text", "Underline the main points", "Rewrite in your own words", "Check the word count"], orderLabel: "first to last", hints: ["Start by reading.", "Then find the points.", "Then write and check."], explain: "Read, underline, rewrite, check." }
    ],
    reflect: { q: "What was hardest?", options: ["Choosing main points", "Using my own words", "Keeping it short", "Not sure"] },
    parent: "Your child practised writing summaries by choosing main points and using their own words.",
    teacher: "Shows selecting main ideas, excluding examples and rewording within a word limit.",
    done: "A summary is short, in your own words, with only the main points." },

  { id: "g9-concord", grade: 9, subject: "English Home Language", title: "Subject-verb agreement", topic: "Concord", domain: "Communication and Expression", category: "Flexible Thinking",
    caps: "CAPS Grade 9 English Home Language: Language Structures and Conventions (concord: subject-verb agreement, including collective nouns and indefinite pronouns)",
    intention: "Today I am making sure the verb agrees with its subject.", prompt: "Which concord rule was new to you?",
    lesson: [
      { h: "Singular and plural", say: "A singular subject takes a singular verb. A plural subject takes a plural verb. The dog barks. The dogs bark.", html: chainRow(["The dog barks.", "The dogs bark."]) + P("This is called <b>concord</b>.") },
      { h: "Tricky subjects", say: "Each, everyone, nobody and either are singular. Everyone is here. Each of the learners has a book.", html: chainRow(["Everyone is", "Each of them has", "Nobody knows"]) + P("Ignore the words between the subject and the verb: <b>Each</b> of the learners <b>has</b>.") },
      { h: "Collective nouns", say: "A collective noun names a group, like team, class or family. When the group acts as one, use a singular verb. The team is winning.", html: chainRow(["The team is", "The class has", "The committee decides"]) + P("Neither … nor: the verb agrees with the <b>nearer</b> subject.") }
    ],
    example: { q: "Choose the correct verb: The box of pencils (is / are) on the desk.", steps: ["What is the subject? The box, not the pencils.", "Box is singular.", "The box of pencils is on the desk."] },
    questions: [
      { type: "sort", q: "Match each subject to a verb.", items: ["The runners", "The team captain", "Both players"], bins: ["are", "is"], answer: [0, 1, 0], hints: ["Find the main noun."], explain: "The runners → are. The team captain → is. Both players → are." },
      { type: "sort", q: "Complete each phrase before “a ticket”.", items: ["Each child", "Several children", "One of the fans"], bins: ["has", "have"], answer: [0, 1, 0], hints: ["Each takes a singular verb."], explain: "Each child → has. Several children → have. One of the fans → has." },
      { type: "sort", q: "Complete each phrase before “moving”.", items: ["The driver", "The wheels", "The bus"], bins: ["is", "are"], answer: [0, 1, 0], hints: ["Count the things doing the action."], explain: "The driver → is. The wheels → are. The bus → is." },
      { type: "mcq", q: "The choir … practising for the festival.", options: ["is", "are", "were", "have"], answer: 0, hints: ["Choir is a collective noun acting as one.", "Use singular.", "Is."], explain: "The choir is practising." },
      { type: "mcq", q: "Neither the teacher nor the learners … ready.", options: ["were", "was", "is", "has"], answer: 0, hints: ["Agree with the nearer subject.", "Learners is nearer, and plural.", "Were."], explain: "The verb agrees with learners: were." }
    ],
    reflect: { q: "What helped you most?", options: ["Finding the real subject", "The list of singular words", "Saying it aloud", "Not sure"] },
    parent: "Your child practised making verbs agree with their subjects.",
    teacher: "Shows subject-verb concord with intervening phrases, indefinite pronouns, collective nouns and neither/nor.",
    done: "Find the real subject, then match the verb to it." },

  // ===================== GRADE 9 NATURAL SCIENCES =====================
  { id: "g9-cells", grade: 9, subject: "Natural Sciences", title: "Cells, tissues and systems", topic: "Cells as the basic units of life", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    caps: "CAPS Grade 9 Natural Sciences, Term 1 Life and Living: Cells as the basic units of life (plant and animal cells; cells, tissues, organs and systems)",
    intention: "Today I am comparing plant and animal cells, and how cells build body systems.", prompt: "Why do plant cells need a cell wall?",
    lesson: [
      { h: "Cells", say: "All living things are made of cells. Most cells have a cell membrane, cytoplasm and a nucleus. The nucleus controls the cell.", html: chainRow(["Membrane", "Cytoplasm", "Nucleus"]) + P("A <b>cell</b> is the smallest unit of life.") },
      { h: "Plant and animal cells", say: "Plant cells also have a cell wall for support, chloroplasts for photosynthesis, and a large vacuole. Animal cells do not have these.", html: chainRow(["Plant only: cell wall", "chloroplasts", "large vacuole"]) + P("That is why plants stand upright and are green.") },
      { h: "From cells to systems", say: "Similar cells form tissues. Tissues form organs. Organs work together in systems. For example, muscle cells make muscle tissue, which forms the heart, part of the circulatory system.", html: chainRow(["Cell", "Tissue", "Organ", "System", "Organism"]) + P("Each level is built from the one before.") }
    ],
    example: { q: "A cell has a cell wall and chloroplasts. Is it a plant or animal cell?", steps: ["Animal cells do not have cell walls or chloroplasts.", "Plant cells have both.", "It is a plant cell."] },
    questions: [
      { type: "sort", q: "Match cell parts to functions.", items: ["Cell membrane", "Nucleus", "Ribosome"], bins: ["Contains DNA", "Controls entry", "Makes protein"], answer: [1, 0, 2], hints: ["Think of genetic instructions."], explain: "Cell membrane → Controls entry. Nucleus → Contains DNA. Ribosome → Makes protein." },
      { type: "sort", q: "Compare typical plant leaf and animal cheek cells.", items: ["Cell wall", "Chloroplast", "Cell membrane", "Nucleus"], bins: ["Leaf only", "Both"], answer: [0, 0, 1, 1], hints: ["Which structures help a leaf support itself and make food?"], explain: "Cell wall → Leaf only. Chloroplast → Leaf only. Cell membrane → Both. Nucleus → Both." },
      { type: "order", q: "Put the levels in order, smallest first.", items: ["Cell", "Tissue", "Organ", "System"], orderLabel: "smallest to biggest", hints: ["Start with the smallest unit.", "Cells make tissues.", "Organs make systems."], explain: "Cell, tissue, organ, system." },
      { type: "mcq", q: "Which organ belongs to the respiratory system?", options: ["Lungs", "Stomach", "Kidney", "Brain"], answer: 0, hints: ["Respiratory means breathing.", "Where air goes.", "Lungs."], explain: "The lungs are part of the respiratory system." },
      { type: "mcq", q: "What do chloroplasts do?", options: ["Carry out photosynthesis", "Store water", "Control the cell", "Protect the cell"], answer: 0, hints: ["They are green.", "They trap light.", "Photosynthesis."], explain: "Chloroplasts carry out photosynthesis." }
    ],
    reflect: { q: "What helped you most?", options: ["Comparing the two cells", "The levels ladder", "Real body examples", "Not sure"] },
    parent: "Your child compared plant and animal cells and learned how cells build tissues, organs and systems.",
    teacher: "Shows identifying cell organelles, comparing plant and animal cells, and the levels of organisation.",
    done: "Cells build tissues, organs and systems." },

  { id: "g9-acids", grade: 9, subject: "Natural Sciences", title: "Acids, bases and pH", topic: "Acids and bases", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    caps: "CAPS Grade 9 Natural Sciences, Term 2 Matter and Materials: Reactions of acids with bases (pH scale; indicators; neutralisation)",
    intention: "Today I am using the pH scale to classify acids and bases.", prompt: "Where do you find acids and bases at home?",
    lesson: [
      { h: "The pH scale", say: "The pH scale runs from zero to fourteen. Below seven is acidic. Seven is neutral, like pure water. Above seven is basic, also called alkaline.", html: chainRow(["0–6 acid", "7 neutral", "8–14 base"]) + P("Lemon juice is about pH 2. Soap is about pH 10.") },
      { h: "Indicators", say: "An indicator changes colour to show whether something is acidic or basic. Litmus paper turns red in acid and blue in a base. Red cabbage juice also works.", html: PICS("🟥 🟦", "Red and blue litmus") + P("<b>Acid</b>: blue litmus turns red. <b>Base</b>: red litmus turns blue.") },
      { h: "Neutralisation", say: "When an acid and a base react, they neutralise each other, making a salt and water. Antacid tablets neutralise extra stomach acid.", html: chainRow(["acid + base", "→", "salt + water"]) + P("This is called <b>neutralisation</b>.") }
    ],
    example: { q: "A liquid turns blue litmus red. What is it?", steps: ["Blue litmus turns red in acid.", "So the liquid is acidic.", "Its pH is below 7."] },
    questions: [
      { type: "order", q: "Order from most acidic to most alkaline.", items: ["pH 2", "pH 7", "pH 11"], orderLabel: "first to last", hints: ["Low pH means acidic."], explain: "pH 2 → pH 7 → pH 11." },
      { type: "sort", q: "Group solutions at room temperature.", items: ["pH 9", "pH 6", "pH 12", "pH 3"], bins: ["Acidic", "Alkaline"], answer: [1, 0, 1, 0], hints: ["Compare with pH 7."], explain: "pH 9 → Alkaline. pH 6 → Acidic. pH 12 → Alkaline. pH 3 → Acidic." },
      { type: "mcq", q: "What does red litmus do in a base?", options: ["Turns blue", "Stays red", "Turns green", "Disappears"], answer: 0, hints: ["Bases turn litmus one colour.", "Not red.", "Blue."], explain: "Bases turn red litmus blue." },
      { type: "mcq", q: "What do an acid and a base make when they react?", options: ["A salt and water", "Only gas", "Another acid", "Metal"], answer: 0, hints: ["Neutralisation.", "Two products.", "Salt and water."], explain: "Acid + base → salt + water." },
      { type: "sort", q: "Acid or base?", items: ["Lemon juice", "Soap", "Vinegar", "Bicarbonate of soda"], bins: ["Acid", "Base"], answer: [0, 1, 0, 1], hints: ["Sour things are often acids.", "Soap and bicarb feel slippery or bitter.", "Lemon and vinegar are acidic."], explain: "Lemon juice and vinegar are acids. Soap and bicarbonate are bases." }
    ],
    reflect: { q: "What helped you most?", options: ["The pH scale", "The litmus colours", "Kitchen examples", "Not sure"] },
    parent: "Your child learned the pH scale, indicators and neutralisation.",
    teacher: "Shows classifying substances by pH, interpreting indicator colours and describing neutralisation.",
    done: "Acids are below pH 7, bases above. Together they neutralise." },

  { id: "g9-rocks", grade: 9, subject: "Natural Sciences", title: "The rock cycle and mining", topic: "The lithosphere", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    caps: "CAPS Grade 9 Natural Sciences, Term 4 Planet Earth and Beyond: Lithosphere (Earth's layers; the rock cycle; mining and refining minerals; environmental impacts of mining)",
    intention: "Today I am learning how rocks form and change, and how mining affects the environment.", prompt: "How could mining be made less harmful?",
    lesson: [
      { h: "Three kinds of rock", say: "Igneous rock forms when hot magma or lava cools, like granite. Sedimentary rock forms when layers of sand and mud are pressed together, like sandstone. Metamorphic rock forms when heat and pressure change rock, like marble.", html: chainRow(["Igneous: cooled magma", "Sedimentary: layers", "Metamorphic: changed"]) + P("Table Mountain's top is mostly <b>sandstone</b>.") },
      { h: "The rock cycle", say: "Rocks change from one type to another over millions of years. Weathering breaks rock into sediment. Heat and pressure change it. Melting turns it into magma again.", html: chainRow(["Weathering", "Sediment", "Pressure", "Heat", "Melting", "Cooling"]) + P("The <b>rock cycle</b> never stops.") },
      { h: "Mining in South Africa", say: "South Africa mines gold, platinum, coal, iron ore and diamonds. Mining creates jobs, but it can damage land, pollute water and harm workers' health. Mines must rehabilitate land when they close.", html: PICS("⛏️ 💎 🏭", "Mining") + P("Weigh <b>economic benefits</b> against <b>environmental costs</b>.") }
    ],
    example: { q: "Lava from a volcano cools into black rock. What type of rock is it?", steps: ["It formed from cooling molten rock.", "Cooled magma or lava makes igneous rock.", "It is igneous rock."] },
    questions: [
      { type: "order", q: "Trace sedimentary rock formation.", items: ["Sediments settle in layers", "Pressure compacts the layers", "Minerals cement grains together"], orderLabel: "first to last", hints: ["Begin with loose grains."], explain: "Sediments settle in layers → Pressure compacts the layers → Minerals cement grains together." },
      { type: "sort", q: "Match each rock to its group.", items: ["Marble", "Slate", "Granite"], bins: ["Metamorphic", "Igneous"], answer: [0, 0, 1], hints: ["Look for rocks changed by heat and pressure."], explain: "Marble → Metamorphic. Slate → Metamorphic. Granite → Igneous." },
      { type: "sort", q: "Group the processes.", items: ["River carries sand", "Cracking in place", "Wind carries dust"], bins: ["Weathering", "Erosion"], answer: [1, 0, 1], hints: ["Is material transported?"], explain: "River carries sand → Erosion. Cracking in place → Weathering. Wind carries dust → Erosion." },
      { type: "mcq", q: "Which is an environmental impact of mining?", options: ["Water pollution", "More rainfall", "Cooler weather", "New volcanoes"], answer: 0, hints: ["Mines produce waste.", "Waste can reach rivers.", "Water pollution."], explain: "Acid mine drainage can pollute water." },
      { type: "mcq", q: "What does rehabilitating a mine mean?", options: ["Restoring the land after mining ends", "Digging deeper", "Opening a new shaft", "Selling the minerals"], answer: 0, hints: ["Rehabilitate means restore.", "After the mine closes.", "Restoring the land."], explain: "Mines must restore the land when they close." }
    ],
    reflect: { q: "What helped you most?", options: ["The three rock types", "The cycle diagram", "South African examples", "Not sure"] },
    parent: "Your child learned about igneous, sedimentary and metamorphic rocks, the rock cycle and mining's impact.",
    teacher: "Shows classifying rock types, describing the rock cycle and evaluating the impacts of mining.",
    done: "Rocks change through the rock cycle. Mining has benefits and costs." },

  // ===================== GRADE 9 LIFE ORIENTATION =====================
  { id: "g9-subjects", grade: 9, subject: "Life Orientation", title: "Choosing Grade 10 subjects", topic: "World of work: subject choice", domain: "Inquiry and Systems Thinking", category: "Planning and Organisation",
    caps: "CAPS Grade 9 Life Orientation: World of work (subject choice for Grade 10 to 12; career and study pathways; requirements for further study)",
    intention: "Today I am learning how to choose subjects for Grade 10 to 12.", prompt: "Which subjects are you thinking of, and why?",
    lesson: [
      { h: "What you take", say: "In Grades 10 to 12 you take seven subjects. Four are compulsory: a home language, a first additional language, Mathematics or Mathematical Literacy, and Life Orientation. You choose the other three.", html: chainRow(["2 languages", "Maths or Maths Lit", "Life Orientation", "3 choices"]) + P("The three choices can be academic, technical or occupational, depending on your school.") },
      { h: "Maths or Maths Literacy?", say: "Many university courses in science, engineering, medicine and commerce require Mathematics, not Mathematical Literacy. Check before you choose.", html: chainRow(["Engineering: Maths", "Medicine: Maths + Physical Sciences", "Many arts courses: either"]) + P("This choice <b>opens or closes</b> some doors.") },
      { h: "How to decide", say: "Think about what you enjoy, what you are good at, and what careers you are curious about. Look up entry requirements, and talk to your teachers and family.", html: chainRow(["Interests", "Strengths", "Career requirements", "Advice"]) + P("Universities and TVET colleges list <b>admission requirements</b> online.") }
    ],
    example: { q: "Lerato wants to study engineering. Which subjects should she take?", steps: ["Engineering usually requires Mathematics.", "It also usually requires Physical Sciences.", "She should take Mathematics and Physical Sciences, and check the university's requirements."] },
    questions: [
      { type: "mcq", q: "How many subjects do learners take in Grades 10 to 12?", options: ["7", "5", "9", "4"], answer: 0, hints: ["Two languages, maths, LO and three more.", "2 + 1 + 1 + 3.", "7."], explain: "Seven subjects." },
      { type: "sort", q: "Group subjects in the standard NSC programme.", items: ["Life Orientation", "History", "Geography"], bins: ["Compulsory", "Elective"], answer: [0, 1, 1], hints: ["Which subject does everyone take?"], explain: "Life Orientation → Compulsory. History → Elective. Geography → Elective." },
      { type: "sort", q: "Match interests to a related subject.", items: ["Studying forces", "Analysing novels", "Exploring circuits"], bins: ["Physical Sciences", "English"], answer: [0, 1, 0], hints: ["Think of the topics studied."], explain: "Studying forces → Physical Sciences. Analysing novels → English. Exploring circuits → Physical Sciences." },
      { type: "mcq", q: "Where can you find a course's admission requirements?", options: ["The university or college website", "A random social media post", "Nowhere", "Only from friends"], answer: 0, hints: ["Go to the source.", "Official information.", "Their website."], explain: "Check the institution's official website." },
      { type: "order", q: "Plan a subject decision.", items: ["List interests", "Check entry requirements for related courses", "Discuss the shortlist", "Confirm choices"], orderLabel: "first to last", hints: ["Gather evidence before deciding."], explain: "List interests → Check entry requirements for related courses → Discuss the shortlist → Confirm choices." }
    ],
    reflect: { q: "What will you do next?", options: ["Look up careers I like", "Check requirements", "Talk to my family", "Talk to a teacher"] },
    parent: "Your child learned how Grade 10 to 12 subject choices link to careers and study. A good time to talk together about options.",
    teacher: "Shows knowledge of FET subject packages, the Maths or Maths Literacy decision and researching admission requirements.",
    done: "Choose subjects that match your interests, strengths and goals, and check the requirements." },

  { id: "g9-goals", grade: 9, subject: "Life Orientation", title: "Setting SMART goals", topic: "Development of the self: goal setting", domain: "Creativity and Metacognition", category: "Planning and Organisation",
    caps: "CAPS Grade 9 Life Orientation: Development of the self in society (goal-setting skills; personal lifestyle plan; time management)",
    intention: "Today I am turning a wish into a SMART goal.", prompt: "What is one goal you want to set this term?",
    lesson: [
      { h: "A wish is not a goal", say: "I want to do better at maths is a wish. A goal is clear and has a plan. SMART goals are Specific, Measurable, Achievable, Relevant and Time-bound.", html: chainRow(["Specific", "Measurable", "Achievable", "Relevant", "Time-bound"]) + P("SMART turns a wish into a <b>plan</b>.") },
      { h: "Making it SMART", say: "Wish: get better at maths. SMART goal: I will improve my maths mark from 55 to 65 percent by the end of term. I will do 20 minutes of practice every weekday.", html: `<div class="passage-text"><p>I will improve my maths mark <b>from 55% to 65%</b> by <b>the end of term</b>, by doing <b>20 minutes</b> of practice <b>every weekday</b>.</p></div>` },
      { h: "Steps and setbacks", say: "Break the goal into small steps. Track your progress. If you have a setback, adjust the plan, not the dream.", html: chainRow(["Small steps", "Track", "Adjust"]) + P("Setbacks are <b>information</b>, not failure.") }
    ],
    example: { q: "Make this SMART: I want to get fit.", steps: ["Specific: run.", "Measurable and time-bound: run 3 kilometres without stopping in 8 weeks.", "Plan: run three times a week, adding a little each week."] },
    questions: [
      { type: "sort", q: "Match each goal detail to its SMART feature.", items: ["Two books", "Ten pages", "By Friday"], bins: ["Measurable", "Time-bound"], answer: [0, 0, 1], hints: ["Look for quantities and deadlines."], explain: "Two books → Measurable. Ten pages → Measurable. By Friday → Time-bound." },
      { type: "order", q: "Build a reading goal starting with the action and ending with the deadline.", items: ["Read", "two books", "by month end."], orderLabel: "first to last", hints: ["Put the quantity in the middle."], explain: "Read → two books → by month end.." },
      { type: "mcq", q: "Why break a goal into small steps?", options: ["It makes the goal manageable", "It makes it harder", "It wastes time", "It is not useful"], answer: 0, hints: ["Big goals can feel overwhelming.", "Small steps feel doable.", "Manageable."], explain: "Small steps make big goals manageable." },
      { type: "sort", q: "Sort planning questions.", items: ["When is it due?", "Can I fit it in?", "Do I have the materials?"], bins: ["Achievable", "Time-bound"], answer: [1, 0, 0], hints: ["Consider resources and time limits."], explain: "When is it due? → Time-bound. Can I fit it in? → Achievable. Do I have the materials? → Achievable." },
      { type: "mcq", q: "You miss your weekly target. What is a helpful response?", options: ["Adjust the plan and keep going", "Give up", "Blame others", "Hide it"], answer: 0, hints: ["Setbacks happen.", "Learn from it.", "Adjust and continue."], explain: "Adjust the plan and keep going." }
    ],
    reflect: { q: "Which part of SMART is hardest for you?", options: ["Specific", "Measurable", "Achievable", "Time-bound"] },
    parent: "Your child learned to set SMART goals and plan steps towards them.",
    teacher: "Shows applying the SMART framework, breaking goals into steps and responding constructively to setbacks.",
    done: "SMART goals are specific, measurable, achievable, relevant and time-bound." },

  { id: "g9-community", grade: 9, subject: "Life Orientation", title: "Making a difference in your community", topic: "Social and environmental responsibility", domain: "Inquiry and Systems Thinking", category: "Problem Solving",
    caps: "CAPS Grade 9 Life Orientation: Social and environmental responsibility (community and environmental problems; volunteering; planning a community project)",
    intention: "Today I am planning a small project to help my community.", prompt: "What problem in your community would you like to help solve?",
    lesson: [
      { h: "Spot a need", say: "Look around your community. Is there litter, a lack of safe play spaces, learners who need help reading, or a water problem?", html: PICS("🗑️ 📚 💧 🌳", "Litter, books, water, trees") + P("Start with a problem you <b>care</b> about.") },
      { h: "Plan the project", say: "Decide the goal, who will help, what you need, what it will cost, and when it will happen. Ask permission where needed.", html: chainRow(["Goal", "Team", "Resources", "Timeline", "Permission"]) + P("A small, finished project beats a big, unfinished one.") },
      { h: "Do it and reflect", say: "Carry out the project. Afterwards, ask: what worked, what did not, and what changed in the community?", html: chainRow(["Act", "Measure", "Reflect"]) + P("Count the impact: bags collected, children helped, trees planted.") }
    ],
    example: { q: "Learners notice litter near the school gate. What could a project look like?", steps: ["Goal: clean the area and keep it clean.", "Plan: a Saturday clean-up with gloves and bags, permission from the principal, and bins from the municipality.", "Reflect: count the bags, take before and after photos, and check a month later."] },
    questions: [
      { type: "order", q: "Organise a community project.", items: ["Ask about local needs", "Agree a plan with volunteers", "Carry out the plan", "Review the outcome"], orderLabel: "first to last", hints: ["Find a need before offering a solution."], explain: "Ask about local needs → Agree a plan with volunteers → Carry out the plan → Review the outcome." },
      { type: "mcq", q: "Why ask permission before a project?", options: ["To work safely and with support", "It is never needed", "To slow things down", "To get famous"], answer: 0, hints: ["Some places belong to others.", "Support makes it safer.", "Safely and with support."], explain: "Permission keeps the project safe and supported." },
      { type: "sort", q: "Sort project notes.", items: ["A wonderful day", "12 volunteers present", "35 bags collected"], bins: ["Measurement", "Opinion"], answer: [1, 0, 0], hints: ["Look for countable evidence."], explain: "A wonderful day → Opinion. 12 volunteers present → Measurement. 35 bags collected → Measurement." },
      { type: "mcq", q: "What does volunteering mean?", options: ["Giving your time to help without being paid", "A paid job", "A school test", "Being forced to work"], answer: 0, hints: ["You choose to help.", "No pay.", "Giving your time freely."], explain: "Volunteering is helping by choice, without pay." },
      { type: "order", q: "Put the project steps in order.", items: ["Identify a need", "Plan and get permission", "Carry it out", "Reflect on the impact"], orderLabel: "first to last", hints: ["What comes first?", "Plan before doing.", "Reflect last."], explain: "Need, plan, act, reflect." }
    ],
    reflect: { q: "Which kind of project interests you?", options: ["Environment", "Helping younger learners", "Helping older people", "Sport and play"] },
    parent: "Your child planned a community project, from spotting a need to measuring the impact.",
    teacher: "Shows identifying community needs, planning a project with resources and permissions, and evaluating impact.",
    done: "Spot a need, plan carefully, act, and measure your impact." }
];
const WORDS_G9 = {
  "g9-factorise": { words: [["✖️", "Factorise", "write as a product of factors"], ["🔢", "HCF", "highest common factor"], ["²", "Perfect square", "a number made by squaring, like 9 or 25"]] },
  "g9-graphs": { words: [["📈", "Gradient", "how steep a line is"], ["📍", "y-intercept", "where the line crosses the y-axis"]] },
  "g9-probability": { words: [["🎲", "Probability", "how likely something is"], ["📋", "Sample space", "all possible outcomes"], ["🔁", "Relative frequency", "how often it happened ÷ number of trials"]] },
  "g9-argument": { words: [["📣", "Claim", "a point someone argues"], ["🔎", "Evidence", "facts that support a claim"], ["↩️", "Counter-argument", "a point from the other side"]] },
  "g9-summary": { words: [["✂️", "Summary", "a short version with only the main points"]] },
  "g9-concord": { words: [["🤝", "Concord", "the verb agreeing with its subject"], ["👥", "Collective noun", "a word for a group, like team or class"]] },
  "g9-cells": { words: [["🧫", "Cell", "the smallest unit of life"], ["🧬", "Nucleus", "the control centre of a cell"], ["🧱", "Tissue", "a group of similar cells"]] },
  "g9-acids": { words: [["🍋", "Acid", "a substance with pH below 7"], ["🧼", "Base", "a substance with pH above 7"], ["⚖️", "Neutralise", "an acid and base cancel each other out"]] },
  "g9-rocks": { words: [["🌋", "Igneous", "rock formed from cooled magma"], ["🪨", "Sedimentary", "rock formed from pressed layers"], ["💎", "Metamorphic", "rock changed by heat and pressure"]] },
  "g9-subjects": { words: [["🎓", "Admission requirements", "what you need to get into a course"]] },
  "g9-goals": { words: [["🎯", "SMART", "specific, measurable, achievable, relevant, time-bound"], ["🔄", "Setback", "something that slows your progress"]] },
  "g9-community": { words: [["🙋", "Volunteer", "someone who helps without pay"], ["📊", "Impact", "the difference something makes"]] }
};
Object.assign(WORDS, WORDS_G9);
