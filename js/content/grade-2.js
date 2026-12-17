"use strict";

// ---------- Learn units: Grade 2 (CAPS Foundation Phase). Original content. ----------
const POEM_SEASONS = `<div class="passage-text"><p><b>The Year Goes Round</b> <span class="muted">(a 2to.iQ poem)</span></p>
<p>In summer, the sun is hot and high,<br>We swim and play below the sky.</p>
<p>In autumn, leaves turn brown and fall,<br>The wind blows cool across the wall.</p>
<p>In winter, nights are long and cold,<br>We wear warm jerseys, new and old.</p>
<p>In spring, the flowers start to grow,<br>And baby birds sing soft and low.</p></div>`;
const clockFace = (h, m) => {
  const ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
  const tick = Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<text x="${50 + 38 * Math.sin(a)}" y="${54 + -38 * Math.cos(a)}" font-size="10" text-anchor="middle" fill="var(--ink)">${i || 12}</text>`; }).join("");
  return `<svg width="140" height="140" viewBox="0 0 100 100" role="img" aria-label="A clock showing ${m === 0 ? h + " o'clock" : m === 30 ? "half past " + h : m === 15 ? "quarter past " + h : m === 45 ? "quarter to " + (h % 12 + 1) : h + ":" + String(m).padStart(2, "0")}"><circle cx="50" cy="50" r="46" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>${tick}<line x1="50" y1="50" x2="${50 + 22 * Math.sin(ha)}" y2="${50 - 22 * Math.cos(ha)}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="50" x2="${50 + 33 * Math.sin(ma)}" y2="${50 - 33 * Math.cos(ma)}" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="var(--ink)"/></svg>`;
};
const UNITS_G2 = [
  // ===================== GRADE 2 MATHEMATICS =====================
  { id: "g2-addsub", grade: 2, subject: "Mathematics", title: "Tens and ones, adding and subtracting", topic: "Place value and calculations to 99", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 2 Mathematics: Numbers, Operations and Relationships (place value of 2-digit numbers; add and subtract to 99; word problems)",
    intention: "Today I am using tens and ones to add and subtract bigger numbers.", prompt: "Did you work with the tens first or the ones first?",
    lesson: [
      { h: "Tens and ones", say: "The number 47 has 4 tens and 7 ones. Four tens is forty, and seven ones is seven.", html: PICS(REP("🔟", 4) + " " + REP("🔹", 7), "4 tens and 7 ones") + P("47 = <b>40</b> + <b>7</b>. The 4 is worth 40.") },
      { h: "Adding tens and ones", say: "To add 32 and 25, add the tens: 30 and 20 make 50. Add the ones: 2 and 5 make 7. Together that is 57.", html: chainRow(["30 + 20 = 50", "2 + 5 = 7", "50 + 7 = 57"]) + P("Break the numbers into <b>tens</b> and <b>ones</b>, then put them back together.") },
      { h: "Subtracting", say: "To work out 68 take away 23, take away the tens: 60 take away 20 is 40. Take away the ones: 8 take away 3 is 5. The answer is 45.", html: chainRow(["60 − 20 = 40", "8 − 3 = 5", "40 + 5 = 45"]) + P("Subtract the tens, then the ones.") }
    ],
    example: { q: "There are 14 children on one bus and 23 children on another bus. How many children altogether?", steps: ["Altogether means add.", "Tens: 10 + 20 = 30. Ones: 4 + 3 = 7.", "30 + 7 = 37 children."] },
    questions: [
      { type: "sort", q: "Group the numbers by how many tens they have.", items: ["63", "36", "39", "61"], bins: ["3 tens", "6 tens"], answer: [1, 0, 0, 1], hints: ["Look at the digit on the left."], explain: "63 and 61 have six tens. 36 and 39 have three tens." },
      { type: "num", q: "What is 41 plus 26?", answer: "67", options: ["67", "15", "57", "66"], hints: ["Add the tens: 40 + 20.", "Add the ones: 1 + 6.", "60 + 7."], explain: "41 + 26 = 67." },
      { type: "num", q: "What is 79 take away 35?", answer: "44", options: ["44", "114", "34", "45"], hints: ["Tens: 70 − 30.", "Ones: 9 − 5.", "40 + 4."], explain: "79 − 35 = 44." },
      { type: "num", q: "A farmer has 58 sheep. He sells 20. How many are left?", answer: "38", options: ["38", "78", "28", "40"], hints: ["Selling means fewer.", "Take away 2 tens.", "58 − 20 = 38."], explain: "58 − 20 = 38 sheep." },
      { type: "sort", q: "Match each number to its tens and ones.", items: ["82", "28", "80"], bins: ["8 tens and 0 ones", "8 tens and 2 ones", "2 tens and 8 ones"], answer: [1, 2, 0], hints: ["Check the ones digit after you count the tens."], explain: "82 has eight tens and two ones. Swapping the digits gives 28. Eight tens alone make 80." },
      { type: "order", q: "Put the numbers in order, smallest first.", items: ["39", "54", "61", "95"], orderLabel: "smallest to biggest", hints: ["Compare the tens.", "3 tens is the least.", "9 tens is the most."], explain: "39, 54, 61, 95." }
    ],
    reflect: { q: "What helped you most?", options: ["Splitting into tens and ones", "Counting on", "Thinking about the story", "Not sure"] },
    parent: "Your child used tens and ones to add and subtract numbers up to 99.",
    teacher: "Shows place value of 2-digit numbers and addition and subtraction to 99 by breaking down numbers.",
    done: "Split numbers into tens and ones to add and subtract." },

  { id: "g2-times", grade: 2, subject: "Mathematics", title: "Equal groups and times", topic: "Multiplication by 2, 5 and 10", domain: "Logical and Analytical Thinking", category: "Pattern Thinking",
    caps: "CAPS Grade 2 Mathematics: Numbers, Operations and Relationships (repeated addition leading to multiplication; skip counting in 2s, 5s and 10s; grouping and sharing)",
    intention: "Today I am learning that times means equal groups.", prompt: "How did counting in groups help you?",
    lesson: [
      { h: "Equal groups", say: "Three plates with four cupcakes on each. That is three groups of four, which is twelve.", html: PICS("🧁🧁🧁🧁 &nbsp; 🧁🧁🧁🧁 &nbsp; 🧁🧁🧁🧁", "Three groups of four cupcakes") + P("3 groups of 4: 4 + 4 + 4 = <b>12</b>.") },
      { h: "Times is a short way", say: "Three groups of four can be written as three times four. Three times four equals twelve.", html: chainRow(["4 + 4 + 4", "=", "3 × 4", "=", "12"]) + P("The <b>×</b> sign means <b>groups of</b>.") },
      { h: "Counting in 2s, 5s and 10s", say: "Counting in twos, fives and tens helps us find answers fast. Five times two is ten. Five times five is twenty-five.", html: chainRow(["2", "4", "6", "8", "10"]) + chainRow(["5", "10", "15", "20", "25"]) + P("Skip count to <b>multiply</b>.") }
    ],
    example: { q: "A spider has 8 legs. How many legs do 2 spiders have?", steps: ["2 groups of 8.", "8 + 8.", "2 × 8 = 16 legs."] },
    questions: [
      { type: "order", q: "Count the socks as you add one pair at a time. Start with one pair.", items: ["2", "4", "6", "8"], orderLabel: "first to last", hints: ["Each pair adds two socks."], explain: "Four pairs make eight socks. You counted in twos." },
      { type: "sort", q: "Match each group of fives to its total.", items: ["5 + 5 + 5", "2 groups of 5", "5 + 5", "3 groups of 5"], bins: ["10", "15"], answer: [1, 0, 0, 1], hints: ["Count the fives in each group."], explain: "Two fives make ten and three fives make fifteen." },
      { type: "sort", q: "Match the groups of ten to their totals.", items: ["10 + 10", "3 groups of 10", "10 + 10 + 10", "2 groups of 10"], bins: ["30", "20"], answer: [1, 0, 0, 1], hints: ["Say ten for each group and count on."], explain: "Two tens make twenty. Three tens make thirty." },
      { type: "num", q: "Each hand has 5 fingers. How many fingers on 6 hands?", answer: "30", options: ["30", "11", "25", "35"], hints: ["6 groups of 5.", "Count in 5s six times.", "5, 10, 15, 20, 25, 30."], explain: "6 × 5 = 30 fingers." },
      { type: "num", q: "Share 20 sweets equally into groups of 5. How many groups?", answer: "4", options: ["4", "5", "15", "25"], hints: ["How many 5s make 20?", "Count in 5s until 20.", "5, 10, 15, 20 is four 5s."], explain: "20 shared into groups of 5 makes 4 groups." }
    ],
    reflect: { q: "What helped you most?", options: ["Drawing groups", "Skip counting", "Adding the same number", "Not sure"] },
    parent: "Your child learned that multiplying means equal groups and practised counting in 2s, 5s and 10s.",
    teacher: "Shows repeated addition as multiplication, skip counting in 2s, 5s and 10s, and grouping.",
    done: "Times means equal groups. Skip counting helps you multiply." },

  { id: "g2-fractions", grade: 2, subject: "Mathematics", title: "Halves, quarters and thirds", topic: "Fractions of shapes and groups", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 2 Mathematics: Numbers, Operations and Relationships (fractions: halves, quarters, thirds and fifths; sharing leading to fractions)",
    intention: "Today I am learning to share a whole into equal parts.", prompt: "How did you check the parts were equal?",
    lesson: [
      { h: "A half", say: "When we cut something into two equal parts, each part is one half.", html: fracBar(2, 1, "One of two equal parts shaded") + P("2 equal parts. Each part is <b>one half</b>.") },
      { h: "A quarter", say: "When we cut something into four equal parts, each part is one quarter.", html: fracBar(4, 1, "One of four equal parts shaded") + P("4 equal parts. Each part is <b>one quarter</b>.") },
      { h: "A third", say: "When we cut something into three equal parts, each part is one third. The parts must be equal.", html: fracBar(3, 1, "One of three equal parts shaded") + P("3 equal parts. Each part is <b>one third</b>.") }
    ],
    example: { q: "Mum cuts a pizza into 4 equal slices. You eat 1 slice. What fraction did you eat?", steps: ["The pizza has 4 equal parts.", "You ate 1 part.", "You ate one quarter."] },
    questions: [
      { type: "mcq", q: "What fraction is shaded?", html: fracBar(2, 1), options: ["One half", "One quarter", "One third"], answer: 0, hints: ["Count the equal parts.", "There are 2 parts.", "1 out of 2 is one half."], explain: "1 of 2 equal parts is one half." },
      { type: "mcq", q: "What fraction is shaded?", html: fracBar(3, 1), options: ["One third", "One half", "One quarter"], answer: 0, hints: ["Count the parts.", "There are 3 parts.", "1 out of 3 is one third."], explain: "1 of 3 equal parts is one third." },
      { type: "sort", q: "Match each amount to half of it.", items: ["10 sweets", "6 sweets", "8 sweets"], bins: ["4 sweets", "5 sweets", "3 sweets"], answer: [1, 2, 0], hints: ["Share each amount equally between two children."], explain: "Two lots of five make ten. Half of six is three and half of eight is four." },
      { type: "order", q: "Order the pieces of the same cake. Start with the smallest piece.", items: ["One quarter", "One third", "One half"], orderLabel: "first to last", hints: ["More equal pieces means each piece is smaller."], explain: "One of four equal pieces is smaller than one of three. One of two is the biggest here." },
      { type: "sort", q: "Match each amount to one quarter of it.", items: ["8 apples", "4 apples", "12 apples"], bins: ["3 apples", "1 apple", "2 apples"], answer: [2, 1, 0], hints: ["Make four equal groups. Count just one group."], explain: "A quarter of eight is two. A quarter of four is one. A quarter of twelve is three." }
    ],
    reflect: { q: "What helped you with fractions?", options: ["The coloured bars", "Thinking about food", "Sharing into groups", "Not sure"] },
    parent: "Your child learned halves, quarters and thirds, and found half and a quarter of a group.",
    teacher: "Shows recognition of unit fractions as equal parts of a whole and of a group.",
    done: "Fractions are equal parts of a whole." },

  { id: "g2-time", grade: 2, subject: "Mathematics", title: "Telling the time", topic: "O'clock and half past", domain: "Logical and Analytical Thinking", category: "Planning and Organisation",
    caps: "CAPS Grade 2 Mathematics: Measurement (read 12-hour time in hours and half hours on analogue clocks; calendars and lengths of time)",
    intention: "Today I am learning to read o'clock and half past on a clock.", prompt: "How did the hands help you tell the time?",
    lesson: [
      { h: "The clock hands", say: "A clock has a short hand and a long hand. The short hand shows the hour. The long hand shows the minutes.", html: clockFace(3, 0) + P("The <b>short</b> hand shows the <b>hour</b>. The <b>long</b> hand shows the <b>minutes</b>.") },
      { h: "O'clock", say: "When the long hand points to 12, it is o'clock. This clock shows three o'clock.", html: clockFace(3, 0) + P("Long hand on <b>12</b> means <b>o'clock</b>. This is <b>3 o'clock</b>.") },
      { h: "Half past", say: "When the long hand points to 6, it is half past. The short hand is halfway between two numbers. This clock shows half past four.", html: clockFace(4, 30) + P("Long hand on <b>6</b> means <b>half past</b>. This is <b>half past 4</b>.") }
    ],
    example: { q: "School starts at 8 o'clock. Where does the long hand point?", steps: ["O'clock means the long hand is on 12.", "The short hand points to 8.", "The long hand points to 12."] },
    questions: [
      { type: "mcq", q: "What time does this clock show?", html: clockFace(7, 0), options: ["7 o'clock", "12 o'clock", "Half past 7"], answer: 0, hints: ["Where is the long hand?", "It is on 12, so it is o'clock.", "The short hand is on 7."], explain: "It is 7 o'clock." },
      { type: "mcq", q: "What time does this clock show?", html: clockFace(2, 30), options: ["Half past 2", "2 o'clock", "6 o'clock"], answer: 0, hints: ["The long hand is on 6.", "That means half past.", "The short hand is just past 2."], explain: "It is half past 2." },
      { type: "sort", q: "Match each length of time to its minutes.", items: ["One hour", "Half an hour", "Two half hours"], bins: ["30 minutes", "60 minutes"], answer: [1, 0, 1], hints: ["Two half hours make one whole hour."], explain: "Half an hour is 30 minutes. Two halves make 60 minutes or one hour." },
      { type: "order", q: "Put the afternoon times in order. Start at one o’clock.", items: ["One o’clock", "Half past one", "Two o’clock", "Half past two"], orderLabel: "first to last", hints: ["Half past is halfway to the next hour."], explain: "Half past one comes between one and two. Half past two comes next." },
      { type: "order", q: "Put the day in order.", items: ["Wake up at 6 o'clock", "School at 8 o'clock", "Supper at 6 in the evening"], orderLabel: "earliest to latest", hints: ["What happens first in the morning?", "Then school.", "Supper is in the evening."], explain: "Wake up, school, then supper." }
    ],
    reflect: { q: "What helped you read the clock?", options: ["Looking at the long hand first", "Counting in 5s", "Thinking about my day", "Not sure"] },
    parent: "Your child learned to read o'clock and half past on a clock. Ask them to read your kitchen clock.",
    teacher: "Shows reading analogue time to the hour and half hour and simple elapsed time.",
    done: "Long hand on 12 is o'clock. Long hand on 6 is half past." },

  // ===================== GRADE 2 ENGLISH HOME LANGUAGE =====================
  { id: "g2-digraphs", grade: 2, subject: "English Home Language", title: "Two letters, one sound", topic: "Vowel digraphs ee, oo, ai, oa", domain: "Communication and Expression", category: "Pattern Thinking",
    caps: "CAPS Grade 2 English Home Language: Phonics (vowel digraphs such as ee, oo, ai, oa, ea; consonant digraphs sh, ch, th, wh)",
    intention: "Today I am reading words where two letters make one sound.", prompt: "Which two letters worked together?",
    lesson: [
      { h: "Two letters, one sound", say: "Sometimes two letters make one sound. E and e together say ee, like in tree and see.", html: chainRow(["tr-ee", "s-ee", "f-ee-t"]) + PICS("🌳 👀 🦶", "Tree, see, feet") + P("<b>ee</b> says one long sound.") },
      { h: "oo and ai", say: "O and o say oo, like in moon. A and i say ai, like in rain.", html: chainRow(["m-oo-n", "sp-oo-n"]) + chainRow(["r-ai-n", "s-ai-l"]) + PICS("🌙 🥄 🌧️ ⛵", "Moon, spoon, rain, sail") },
      { h: "oa and sh", say: "O and a say oa, like in boat. S and h say sh, like in ship.", html: chainRow(["b-oa-t", "g-oa-t"]) + chainRow(["sh-i-p", "f-i-sh"]) + PICS("🚤 🐐 🚢 🐟", "Boat, goat, ship, fish") }
    ],
    example: { q: "Read the word: s, oa, p. What is it?", steps: ["s says s.", "oa says the long o sound.", "s, oa, p makes soap."] },
    questions: [
      { type: "sort", q: "Sort the words by the sound in the middle.", items: ["feet", "moon", "food", "tree"], bins: ["oo as in moon", "ee as in see"], answer: [1, 0, 0, 1], hints: ["Say each word slowly. Listen for the long vowel."], explain: "Feet and tree have the ee sound. Moon and food have the oo sound." },
      { type: "mcq", q: "Which word has the oo sound like moon?", pics: ["🥄", "🚤", "🐟"], options: ["spoon", "boat", "fish"], answer: 0, hints: ["Look for two o letters.", "Sp, oo, n.", "Spoon."], explain: "Spoon has the oo sound." },
      { type: "mcq", q: "Which letters make the sound in rain?", options: ["ai", "ee", "oa"], answer: 0, hints: ["Say rain slowly.", "r, ai, n.", "ai."], explain: "Rain has the ai sound." },
      { type: "order", q: "Build the word shop. Start with the two letters that make one sound.", items: ["sh", "o", "p"], orderLabel: "first to last", hints: ["Say shop slowly. Keep the first two letters together."], explain: "The letters s and h make the first sound in shop." },
      { type: "sort", q: "Sort by sound.", items: ["green", "coat", "sheep", "road"], bins: ["ee words", "oa words"], answer: [0, 1, 0, 1], hints: ["Look for ee or oa.", "Green and sheep have ee.", "Coat and road have oa."], explain: "Green and sheep have ee. Coat and road have oa." }
    ],
    reflect: { q: "What helped you read the words?", options: ["Finding the letter pairs", "Saying each sound", "Using the picture", "Not sure"] },
    parent: "Your child read words where two letters make one sound, such as ee, oo, ai, oa and sh.",
    teacher: "Shows decoding of vowel digraphs ee, oo, ai, oa and the consonant digraph sh.",
    done: "Sometimes two letters work together to make one sound." },

  { id: "g2-punct", grade: 2, subject: "English Home Language", title: "Question marks and exclamation marks", topic: "Punctuation", domain: "Communication and Expression", category: "Communication",
    caps: "CAPS Grade 2 English Home Language: Language Structure and Use (full stop, question mark, exclamation mark, comma in a list)",
    intention: "Today I am choosing the right mark to end a sentence.", prompt: "How did you know which mark to use?",
    lesson: [
      { h: "Telling sentences", say: "A telling sentence gives information. It ends with a full stop. The dog is brown.", html: `<div class="passage-text"><p>The dog is brown<b>.</b></p></div>` + P("A <b>telling</b> sentence ends with a <b>full stop</b>.") },
      { h: "Asking sentences", say: "An asking sentence asks a question. It ends with a question mark. Where is my bag?", html: `<div class="passage-text"><p>Where is my bag<b>?</b></p></div>` + P("Asking words: who, what, where, when, why, how. Use a <b>question mark</b>.") },
      { h: "Strong feelings", say: "When we feel something strongly, we use an exclamation mark. Watch out! What a big fish!", html: `<div class="passage-text"><p>Watch out<b>!</b></p><p>What a big fish<b>!</b></p></div>` + P("An <b>exclamation mark</b> shows surprise, excitement or danger.") }
    ],
    example: { q: "Which mark ends this sentence? What is your name", steps: ["It starts with what.", "It is asking something.", "It needs a question mark."] },
    questions: [
      { type: "sort", q: "Match each sentence to its end mark.", items: ["How old are you", "I am eight", "We live here", "Where do you live"], bins: ["Full stop", "Question mark"], answer: [1, 0, 0, 1], hints: ["Which sentences ask someone to answer?"], explain: "How old are you? and Where do you live? ask questions. The other two tell us something." },
      { type: "mcq", q: "Which mark ends this sentence? I have a red bike", options: ["Full stop", "Question mark", "Exclamation mark"], answer: 0, hints: ["Is it asking or telling?", "It tells us something.", "Telling sentences end with a full stop."], explain: "I have a red bike. It is a telling sentence." },
      { type: "mcq", q: "Which mark ends this sentence? Help, the house is on fire", options: ["Exclamation mark", "Question mark", "Full stop"], answer: 0, hints: ["This is very urgent.", "It shows strong feeling.", "An exclamation mark."], explain: "Help, the house is on fire! It shows danger." },
      { type: "order", q: "Build the list sentence. Put apples first and bananas last.", items: ["I like", "apples", ",", "pears", "and bananas."], orderLabel: "first to last", hints: ["A comma separates the first two foods."], explain: "I like apples, pears and bananas. The comma comes after apples." },
      { type: "sort", q: "Sort the sentences.", items: ["Can you swim", "The sky is blue", "Where do you live", "We eat at six"], bins: ["Needs ?", "Needs ."], answer: [0, 1, 0, 1], hints: ["Which ones ask something?", "Can and where are asking words.", "The others tell."], explain: "Can you swim? Where do you live? The sky is blue. We eat at six." }
    ],
    reflect: { q: "What helped you choose?", options: ["Looking for asking words", "Reading it in a voice", "Thinking about feelings", "Not sure"] },
    parent: "Your child chose between full stops, question marks and exclamation marks, and used commas in a list.",
    teacher: "Shows use of end punctuation by sentence type and commas in a list.",
    done: "Telling sentences end with a full stop, questions with a question mark." },

  { id: "g2-tense", grade: 2, subject: "English Home Language", title: "Yesterday, today and tomorrow", topic: "Past, present and future tense", domain: "Communication and Expression", category: "Planning and Organisation",
    caps: "CAPS Grade 2 English Home Language: Language Structure and Use (present, past and future tense)",
    intention: "Today I am learning how verbs change for yesterday, today and tomorrow.", prompt: "Which words told you when it happened?",
    lesson: [
      { h: "Today: present", say: "Things happening now are in the present tense. Today I play.", html: chainRow(["Today", "I play"]) + P("<b>Present</b> tense: it is happening <b>now</b>.") },
      { h: "Yesterday: past", say: "Things that already happened are in the past tense. We often add e d. Yesterday I played.", html: chainRow(["Yesterday", "I played"]) + P("<b>Past</b> tense: it already happened. Many verbs add <b>-ed</b>.") },
      { h: "Tomorrow: future", say: "Things that will happen are in the future tense. We use will. Tomorrow I will play.", html: chainRow(["Tomorrow", "I will play"]) + P("<b>Future</b> tense: it <b>will</b> happen.") }
    ],
    example: { q: "Change to the past: Today I jump.", steps: ["Past means it already happened.", "Add e d to jump.", "Yesterday I jumped."] },
    questions: [
      { type: "sort", q: "Sort the actions by when they happen.", items: ["I walked", "I am walking", "We are playing", "We played"], bins: ["Happening now", "Already happened"], answer: [1, 0, 0, 1], hints: ["Look for am or are before an action ending in ing."], explain: "Walked and played tell about the past. Am walking and are playing mean now." },
      { type: "order", q: "Build a sentence about tomorrow. Start with the time word.", items: ["Tomorrow", "I", "will visit", "my granny."], orderLabel: "first to last", hints: ["Put the person who is going to visit before the action."], explain: "Tomorrow I will visit my granny. Will visit tells us it is still to come." },
      { type: "mcq", q: "Which sentence is happening now?", options: ["She is reading.", "She read.", "She will read."], answer: 0, hints: ["Now means present.", "Is reading is happening now.", "She is reading."], explain: "She is reading. It is happening now." },
      { type: "mcq", q: "Which word shows the future?", options: ["will", "yesterday", "jumped"], answer: 0, hints: ["Future means later.", "Will tells us it has not happened yet.", "Will."], explain: "Will shows the future." },
      { type: "sort", q: "Sort into past and future.", items: ["I cooked", "I will cook", "We danced", "We will dance"], bins: ["Past", "Future"], answer: [0, 1, 0, 1], hints: ["Look for e d or will.", "Cooked and danced already happened.", "Will cook and will dance are later."], explain: "Cooked and danced are past. Will cook and will dance are future." }
    ],
    reflect: { q: "What helped you?", options: ["Looking for e d", "Looking for will", "Thinking yesterday, today, tomorrow", "Not sure"] },
    parent: "Your child learned how verbs change for past, present and future.",
    teacher: "Shows regular past tense with -ed, present tense and future with will.",
    done: "Verbs change to show yesterday, today and tomorrow." },

  { id: "g2-poem", grade: 2, subject: "English Home Language", title: "Poem: The Year Goes Round", topic: "Reading a poem and rhyme", domain: "Communication and Expression", category: "Creativity",
    caps: "CAPS Grade 2 English Home Language: Reading and Viewing (read a poem; answer questions; identify rhyming words; make up own rhymes)",
    intention: "Today I am reading a poem and finding the rhyming words.", prompt: "Which season in the poem do you like best?",
    passage: POEM_SEASONS,
    lesson: [
      { h: "Read the poem", say: "Read the poem, or press Read aloud to hear it.", html: POEM_SEASONS },
      { h: "Verses", say: "A poem is written in short lines. A group of lines is called a verse. This poem has four verses, one for each season.", html: chainRow(["Summer", "Autumn", "Winter", "Spring"]) + P("Each <b>verse</b> is about one <b>season</b>.") },
      { h: "Rhyme", say: "Poems often rhyme. High rhymes with sky. Fall rhymes with wall.", html: chainRow(["high, sky", "fall, wall", "cold, old", "grow, low"]) + P("Rhyming words <b>sound the same at the end</b>.") }
    ],
    example: { q: "Which word rhymes with high?", steps: ["Say high.", "Look at the end of the next line.", "Sky rhymes with high."] },
    questions: [
      { type: "sort", q: "Match the clues in the poem to summer or autumn.", items: ["Brown leaves", "Swimming", "Hot sun", "Cool wind"], bins: ["Summer", "Autumn"], answer: [1, 0, 0, 1], hints: ["Read the first two verses again."], explain: "The summer verse has swimming and hot sun. The autumn verse has brown leaves and cool wind." },
      { type: "mcq", q: "What do we wear in winter?", options: ["Warm jerseys", "Swimming costumes", "Sunglasses"], answer: 0, hints: ["Winter is cold.", "Look at verse three.", "Warm jerseys."], explain: "In winter we wear warm jerseys." },
      { type: "sort", q: "Match the rhyming words from the poem.", items: ["grow", "fall", "high", "cold"], bins: ["sky", "low", "old", "wall"], answer: [1, 3, 0, 2], hints: ["Listen to the end of each line."], explain: "Grow rhymes with low, fall with wall, high with sky and cold with old." },
      { type: "mcq", q: "How many verses does the poem have?", options: ["4", "2", "8"], answer: 0, hints: ["One verse for each season.", "How many seasons are there?", "4."], explain: "The poem has 4 verses, one per season." },
      { type: "order", q: "Put the seasons in the order of the poem.", items: ["Summer", "Autumn", "Winter", "Spring"], orderLabel: "first verse to last verse", hints: ["The poem starts with the hot season.", "Then leaves fall.", "Spring is last."], explain: "Summer, autumn, winter, spring." }
    ],
    reflect: { q: "How did you enjoy the poem best?", options: ["Reading it myself", "Listening to it", "Finding the rhymes", "Not sure"] },
    parent: "Your child read a poem about the seasons and found rhyming words.",
    teacher: "Shows comprehension of a poem, the concept of a verse, and identification of rhyming pairs.",
    done: "Poems have verses, and many poems rhyme." },

  // ===================== GRADE 2 LIFE SKILLS =====================
  { id: "g2-bully", grade: 2, subject: "Life Skills", title: "Friends and bullying", topic: "Myself and others", domain: "Creativity and Metacognition", category: "Emotional Readiness",
    caps: "CAPS Grade 2 Life Skills, Personal and Social Well-being, Term 1: Myself and others (qualities of friends; sharing, helping, respect; dealing with conflict and bullying)",
    intention: "Today I am learning what makes a good friend and what to do about bullying.", prompt: "What makes you a good friend?",
    lesson: [
      { h: "A good friend", say: "A good friend is kind, shares, listens and helps you.", html: PICS("🤝 💛 👂", "Kind, caring, listening") + P("Good friends are <b>kind</b>, <b>fair</b> and <b>helpful</b>.") },
      { h: "What bullying is", say: "Bullying is when someone hurts or frightens another person again and again, on purpose.", html: PICS("😟", "A worried child") + P("<b>Bullying</b> happens on purpose and keeps happening. It is never okay.") },
      { h: "What to do", say: "If you are bullied or see bullying, tell a grown-up you trust. Telling is not tattling. It keeps people safe.", html: chainRow(["Say stop", "Walk away", "Tell a grown-up"]) + P("<b>Tell a trusted grown-up</b>, like a teacher or parent.") }
    ],
    example: { q: "Every day, a boy takes Zola's lunch and laughs at her. What should Zola do?", steps: ["This keeps happening and it is on purpose.", "It is bullying.", "Zola should tell a grown-up she trusts."] },
    questions: [
      { type: "sort", q: "Sort the words people say. Which include someone and which leave someone out?", items: ["Join our game", "Go away", "You cannot play with us", "There is space for you"], bins: ["Includes", "Leaves out"], answer: [0, 1, 1, 0], hints: ["Imagine hearing the words when you want to join a game."], explain: "An invitation lets someone know there is room for them." },
      { type: "mcq", q: "Someone is pushing a child at break every day. What is this?", options: ["Bullying", "A game", "Helping"], answer: 0, hints: ["It happens again and again.", "It hurts someone.", "Bullying."], explain: "Hurting someone again and again on purpose is bullying." },
      { type: "mcq", q: "Who can you tell about bullying?", options: ["A trusted grown-up", "Nobody", "Only the bully"], answer: 0, hints: ["Grown-ups can help stop it.", "Who keeps you safe?", "A trusted grown-up."], explain: "Tell a teacher, parent or another grown-up you trust." },
      { type: "order", q: "Put the conversation in order. A new child is sitting alone.", items: ["Would you like to join us?", "Yes please. What are you playing?", "We are playing a guessing game."], orderLabel: "first to last", hints: ["Look for the invitation first. Then find the reply."], explain: "The invitation comes first. The new child asks about the game and a friend explains it." },
      { type: "sort", q: "Sort into kind and unkind.", items: ["Helping someone up", "Calling names", "Sharing a snack", "Taking someone's things"], bins: ["Kind", "Unkind"], answer: [0, 1, 0, 1], hints: ["How would the other person feel?", "Helping and sharing feel good.", "Calling names and taking things hurt."], explain: "Helping and sharing are kind." }
    ],
    reflect: { q: "How do you show you are a good friend?", options: ["I share", "I listen", "I help", "I include others"] },
    parent: "Your child talked about friendship and learned to tell a trusted adult about bullying.",
    teacher: "Shows understanding of friendship qualities, recognising bullying and seeking adult help.",
    done: "Good friends are kind. Tell a trusted grown-up about bullying." },

  { id: "g2-seasons", grade: 2, subject: "Life Skills", title: "The four seasons", topic: "Seasons and how they change things", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    caps: "CAPS Grade 2 Life Skills, Beginning Knowledge, Term 2: Seasons (the four seasons; effects on people, plants and animals)",
    intention: "Today I am learning about the four seasons and how they change our lives.", prompt: "Which season is it now where you live?",
    lesson: [
      { h: "Four seasons", say: "There are four seasons in a year: summer, autumn, winter and spring.", html: PICS("☀️ 🍂 ❄️ 🌸", "Summer, autumn, winter, spring") + chainRow(["Summer", "Autumn", "Winter", "Spring"]) },
      { h: "In South Africa", say: "In South Africa, summer is in December and winter is in June and July. In parts of the country, most rain falls in summer. In the Western Cape, most rain falls in winter.", html: chainRow(["December: summer", "July: winter"]) + P("Our seasons are the opposite of countries in the north.") },
      { h: "Plants and animals", say: "In autumn many trees lose their leaves. In spring, plants grow new leaves and flowers, and many animals have babies.", html: PICS("🍂 🌳 → 🌸 🐣", "Leaves fall, then flowers and chicks") + P("Seasons change what <b>plants</b> and <b>animals</b> do.") }
    ],
    example: { q: "It is cold and the days are short. Which season is it?", steps: ["Cold weather.", "Short days and long nights.", "It is winter."] },
    questions: [
      { type: "sort", q: "Sort the months into summer and winter in South Africa.", items: ["January", "June", "July", "December"], bins: ["Winter", "Summer"], answer: [1, 0, 0, 1], hints: ["Think about the weather around the end of the school year."], explain: "December and January are in summer. June and July are in winter." },
      { type: "mcq", q: "When do many trees lose their leaves?", options: ["Autumn", "Spring", "Summer"], answer: 0, hints: ["Leaves turn brown first.", "It is the season before winter.", "Autumn."], explain: "Many trees lose their leaves in autumn." },
      { type: "mcq", q: "When do flowers start to bloom?", pics: ["🌸", "❄️"], options: ["Spring", "Winter"], fixed: true, answer: 0, hints: ["After the cold.", "New life starts.", "Spring."], explain: "Flowers bloom in spring." },
      { type: "order", q: "Put the seasons in order, starting with summer.", items: ["Summer", "Autumn", "Winter", "Spring"], orderLabel: "first to last", hints: ["After summer it gets cooler.", "Then cold.", "Then flowers."], explain: "Summer, autumn, winter, spring." },
      { type: "sort", q: "What do we wear?", items: ["Shorts", "Scarf", "Sun hat", "Gloves"], bins: ["Summer", "Winter"], answer: [0, 1, 0, 1], hints: ["Summer is hot, winter is cold.", "Scarves and gloves keep us warm.", "Shorts and sun hats are for hot days."], explain: "Shorts and sun hats for summer. Scarf and gloves for winter." }
    ],
    reflect: { q: "Which season do you like best?", options: ["Summer", "Autumn", "Winter", "Spring"] },
    parent: "Your child learned the four seasons and how they change weather, plants, animals and clothes.",
    teacher: "Shows naming and sequencing the seasons and describing their effects on people, plants and animals.",
    done: "The four seasons change our weather, plants and animals." },

  { id: "g2-animalhomes", grade: 2, subject: "Life Skills", title: "Animal homes", topic: "Where animals live", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    caps: "CAPS Grade 2 Life Skills, Beginning Knowledge, Term 2: Animal homes (creatures that build, find or carry their homes); Animals that live in water",
    intention: "Today I am learning how animals build, find or carry their homes.", prompt: "Which animal home surprised you?",
    lesson: [
      { h: "Animals that build", say: "Some animals build their homes. Birds build nests. Weaver birds weave nests from grass. Bees build a hive.", html: PICS("🪺 🐝", "Nest and bee") + P("Birds build <b>nests</b>. Bees build <b>hives</b>.") },
      { h: "Animals that find", say: "Some animals find a home. A bat finds a cave. A meerkat lives in a burrow under the ground.", html: PICS("🦇 🕳️", "Bat and hole") + P("Animals can find <b>caves</b>, <b>holes</b> and <b>trees</b> to live in.") },
      { h: "Animals that carry", say: "Some animals carry their homes on their backs. A snail and a tortoise carry their shells.", html: PICS("🐌 🐢", "Snail and tortoise") + P("A <b>shell</b> is a home you can carry.") }
    ],
    example: { q: "A hermit crab lives in an empty shell and moves to a bigger one when it grows. Does it build, find or carry its home?", steps: ["It does not make the shell.", "It finds an empty shell, and takes it with it.", "It finds and carries its home."] },
    questions: [
      { type: "sort", q: "Match each animal to its home.", items: ["Weaver bird", "Bee", "Bat"], bins: ["Hive", "Cave", "Nest"], answer: [2, 0, 1], hints: ["One animal weaves grass. Another makes honey."], explain: "A weaver bird builds a nest. Bees live in a hive and a bat can shelter in a cave." },
      { type: "mcq", q: "Which animal carries its home?", pics: ["🐢", "🐝", "🦇"], options: ["Tortoise", "Bee", "Bat"], answer: 0, hints: ["Its home is on its back.", "It has a hard shell.", "Tortoise."], explain: "A tortoise carries its shell." },
      { type: "sort", q: "Sort the homes by where they are found.", items: ["Meerkat burrow", "Nest in a tree", "Burrow in soil", "Hive on a branch"], bins: ["Above ground", "Underground"], answer: [1, 0, 0, 1], hints: ["Which homes are dug into soil?"], explain: "Meerkats live in burrows below ground. A branch holds the hive or nest above ground." },
      { type: "sort", q: "Sort the animals.", items: ["Weaver bird", "Snail", "Bee", "Tortoise"], bins: ["Builds a home", "Carries a home"], answer: [0, 1, 0, 1], hints: ["Which ones make their homes?", "Weaver birds and bees build.", "Snails and tortoises carry shells."], explain: "Weaver birds and bees build. Snails and tortoises carry." },
      { type: "mcq", q: "Which animal lives in the sea?", pics: ["🐙", "🐒", "🐄"], options: ["Octopus", "Monkey", "Cow"], answer: 0, hints: ["It has eight arms.", "It swims.", "Octopus."], explain: "An octopus lives in the sea." }
    ],
    reflect: { q: "Which animal home would you like to see?", options: ["A weaver nest", "A beehive", "A burrow", "A shell"] },
    parent: "Your child learned how animals build, find or carry their homes.",
    teacher: "Shows classification of animal homes as built, found or carried, and identifying a water creature.",
    done: "Animals build, find or carry their homes." },

  { id: "g2-road", grade: 2, subject: "Life Skills", title: "Road safety", topic: "Crossing the road and road signs", domain: "Inquiry and Systems Thinking", category: "Problem Solving",
    caps: "CAPS Grade 2 Life Skills, Personal and Social Well-being, Term 3: Road safety (rules for pedestrians and passengers; road signs; scholar patrols)",
    intention: "Today I am learning how to stay safe on the road.", prompt: "What will you do the next time you cross a road?",
    lesson: [
      { h: "Stop, look and listen", say: "Before you cross, stop at the side of the road. Look right, look left and look right again. Listen for cars.", html: chainRow(["Stop", "Look right", "Look left", "Look right", "Listen"]) + P("Cross only when the road is <b>clear</b>. Walk, do not run.") },
      { h: "Safe places to cross", say: "Cross the road at a pedestrian crossing. Or cross at a traffic light when the green man shows. Or cross where a scholar patrol helps you.", html: PICS("🚸 🚦 🧍", "Crossing, traffic light, walking") + P("<b>Green man</b> means you may cross. <b>Red man</b> means wait.") },
      { h: "In a car or taxi", say: "In a car, always wear your seatbelt. Get in and out on the side of the pavement, not the road.", html: PICS("🚗 🔒", "Car and seatbelt") + P("Buckle your <b>seatbelt</b> every time.") }
    ],
    example: { q: "Neo wants to cross the road to the shop. There is a pedestrian crossing a little further on. What should he do?", steps: ["Crossings are safer.", "Walk to the crossing.", "Stop, look right, left and right again, then cross."] },
    questions: [
      { type: "mcq", q: "What should you do first before crossing?", options: ["Stop at the side of the road", "Run across", "Close your eyes"], answer: 0, hints: ["Do not rush.", "First you stop.", "Stop at the side of the road."], explain: "Always stop at the side of the road first." },
      { type: "mcq", q: "The traffic light shows the red man. What do you do?", options: ["Wait", "Cross quickly", "Dance"], answer: 0, hints: ["Red means stop.", "Do not cross.", "Wait."], explain: "Red man means wait." },
      { type: "order", q: "Put the parts of a car journey in order.", items: ["Sit in your seat", "Fasten your seat belt", "The car sets off", "Arrive at the destination"], orderLabel: "first to last", hints: ["Think about what happens before the car starts moving."], explain: "The seat belt is fastened before the trip begins." },
      { type: "order", q: "Put the steps in order.", items: ["Stop at the side", "Look right, left and right again", "Cross when it is clear"], orderLabel: "first to last", hints: ["What do you do first?", "Then you look.", "Then you cross."], explain: "Stop, look, then cross." },
      { type: "sort", q: "Sort into safe and not safe.", items: ["Crossing at the green man", "Playing ball in the road", "Wearing a seatbelt", "Crossing between parked cars"], bins: ["Safe", "Not safe"], answer: [0, 1, 0, 1], hints: ["Which could get you hurt?", "Playing in the road and crossing between cars are dangerous.", "The green man and seatbelts are safe."], explain: "Crossing at the green man and wearing a seatbelt are safe." }
    ],
    reflect: { q: "What will you remember?", options: ["Stop, look and listen", "Wait for the green man", "Wear my seatbelt", "Not sure"] },
    parent: "Your child learned how to cross the road safely and to wear a seatbelt. Practise on your next walk together.",
    teacher: "Shows knowledge of pedestrian rules, traffic light signals and passenger safety.",
    done: "Stop, look and listen before you cross the road." }
];
const WORDS_G2 = {
  "g2-addsub": { words: [["🔟", "Tens", "groups of ten"], ["🔹", "Ones", "single units"]] },
  "g2-times": { words: [["✖️", "Times", "groups of"], ["⏭️", "Skip count", "count in jumps, like 2, 4, 6"]] },
  "g2-fractions": { words: [["🍕", "Half", "one of two equal parts"], ["🍰", "Quarter", "one of four equal parts"], ["🥧", "Third", "one of three equal parts"]] },
  "g2-time": { words: [["🕐", "O'clock", "the long hand points to 12"], ["🕧", "Half past", "the long hand points to 6"]] },
  "g2-digraphs": { words: [["🔤", "Digraph", "two letters that make one sound"]] },
  "g2-punct": { words: [["❓", "Question mark", "ends an asking sentence"], ["❗", "Exclamation mark", "shows strong feeling"], ["🔸", "Comma", "separates things in a list"]] },
  "g2-tense": { words: [["⏪", "Past", "already happened"], ["▶️", "Present", "happening now"], ["⏩", "Future", "will happen"]] },
  "g2-poem": { words: [["📜", "Verse", "a group of lines in a poem"], ["🧶", "Jersey", "a warm top, also called a jumper"]] },
  "g2-bully": { words: [["😟", "Bullying", "hurting or frightening someone again and again on purpose"], ["🧑‍🏫", "Trusted grown-up", "a grown-up who keeps you safe and listens"]] },
  "g2-seasons": { words: [["🗓️", "Season", "a part of the year with its own weather"]] },
  "g2-animalhomes": { words: [["🕳️", "Burrow", "a hole in the ground where an animal lives"], ["🐝", "Hive", "a home that bees build"]] },
  "g2-road": { words: [["🚶", "Pedestrian", "a person walking"], ["🚸", "Scholar patrol", "people who help children cross the road"]] }
};
Object.assign(WORDS, WORDS_G2);
