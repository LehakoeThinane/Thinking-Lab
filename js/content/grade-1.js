"use strict";

// ---------- Learn units: Grade 1 (CAPS Foundation Phase: Mathematics, English Home Language, Life Skills). Original content. ----------
const PASS_SIPHO = `<div class="passage-text"><p><b>Sipho and the Big Seed</b> <span class="muted">(a 2to.iQ story)</span></p>
<p>Sipho found a big seed in the garden. "What will you grow into?" he asked.</p>
<p>He dug a little hole. He put the seed in the hole and covered it with soil. Then he gave it some water.</p>
<p>Every day, Sipho watered the seed. Every day, he looked. Nothing happened.</p>
<p>Then one morning, he saw a tiny green shoot. "You are growing!" Sipho shouted.</p>
<p>By the end of summer, a tall yellow sunflower stood in the garden. It was even taller than Sipho!</p></div>`;
const UNITS_G1 = [
  // ===================== GRADE 1 MATHEMATICS =====================
  { id: "g1-count", grade: 1, subject: "Mathematics", title: "Counting to 100", topic: "Count, before and after", domain: "Logical and Analytical Thinking", category: "Pattern Thinking",
    caps: "CAPS Grade 1 Mathematics: Numbers, Operations and Relationships (count forwards and backwards in 1s from any number 0 to 100; skip count in 2s, 5s and 10s; number before and after)",
    intention: "Today I am practising counting on, counting back and counting in tens.", prompt: "How did you find the number that comes next?",
    lesson: [
      { h: "Counting on", say: "When we count on, we start at any number and keep going. Twenty-seven, twenty-eight, twenty-nine, thirty.", html: chainRow(["27", "28", "29", "30"]) + P("Start at any number and <b>count on</b>, one more each time.") },
      { h: "Before and after", say: "The number before 40 is 39. The number after 40 is 41.", html: chainRow(["39", "40", "41"]) + P("<b>Before</b> means one less. <b>After</b> means one more.") },
      { h: "Counting in tens", say: "We can count in tens. Ten, twenty, thirty, forty, fifty. It is faster than counting in ones.", html: PICS(REP("🔟", 5), "Five groups of ten") + chainRow(["10", "20", "30", "40", "50"]) + P("Counting in <b>tens</b> is quick: 10, 20, 30, 40, 50.") }
    ],
    example: { q: "What number comes after 59?", steps: ["Count on one more from 59.", "Fifty-nine, …", "After 59 comes 60."] },
    questions: [
      { type: "order", q: "Start at 34. Put the next four numbers in order.", items: ["35", "36", "37", "38"], orderLabel: "first to last", hints: ["Count one more each time."], explain: "One step after 34 is 35. Keep counting to 38." },
      { type: "mcq", q: "What number comes before 70?", html: chainRow(["?", "70", "71"]), options: ["69", "60", "71"], answer: 0, hints: ["Before means one less.", "Count back one from 70.", "Sixty-nine."], explain: "69 comes before 70." },
      { type: "mcq", q: "Count in tens: 10, 20, 30, what comes next?", options: ["40", "31", "35"], answer: 0, hints: ["Add ten each time.", "Thirty and ten more.", "Forty."], explain: "10, 20, 30, 40." },
      { type: "mcq", q: "Count in fives: 5, 10, 15, what comes next?", options: ["20", "16", "25"], answer: 0, hints: ["Add five each time.", "Fifteen and five more.", "Twenty."], explain: "5, 10, 15, 20." },
      { type: "order", q: "Count back from 18. Put the next four numbers in order.", items: ["17", "16", "15", "14"], orderLabel: "first to last", hints: ["Start one less than 18."], explain: "Counting back takes one away each time. After 18 come 17, 16, 15 and 14." },
      { type: "order", q: "Put the numbers in order, smallest first.", items: ["19", "46", "83"], orderLabel: "smallest to biggest", hints: ["Look at the tens first.", "1 ten is less than 4 tens.", "8 tens is the biggest."], explain: "19, 46, 83." }
    ],
    reflect: { q: "What helped you count?", options: ["Saying the numbers out loud", "Counting in tens", "Looking at the number row", "Not sure"] },
    parent: "Your child counted on and back, found numbers before and after, and counted in 5s and 10s.",
    teacher: "Shows counting forwards and backwards within 100, before and after, and skip counting in 5s and 10s.",
    done: "You can count on, count back and count in tens." },

  { id: "g1-addsub", grade: 1, subject: "Mathematics", title: "Adding and taking away to 20", topic: "Addition and subtraction", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 1 Mathematics: Numbers, Operations and Relationships (add and subtract to 20; number bonds to 10; solve word problems in context)",
    intention: "Today I am practising adding and taking away with numbers up to 20.", prompt: "Did you count on or count back?",
    lesson: [
      { h: "Adding means more", say: "Adding means putting groups together. Six marbles and three marbles make nine marbles.", html: PICS(REP("🔵", 6) + " ➕ " + REP("🔵", 3), "Six marbles plus three marbles") + P("6 + 3 = <b>9</b>. Start at 6 and <b>count on</b> 3: 7, 8, 9.") },
      { h: "Taking away means less", say: "Taking away means some go. Twelve birds sit on a fence and four fly away. Eight are left.", html: PICS(REP("🐦", 8) + " " + REP("🕊️", 4), "Eight birds stay and four fly away") + P("12 − 4 = <b>8</b>. Start at 12 and <b>count back</b> 4: 11, 10, 9, 8.") },
      { h: "Number bonds to 10", say: "Pairs that make ten are called number bonds. Seven and three make ten. Six and four make ten.", html: chainRow(["1 + 9", "2 + 8", "3 + 7", "4 + 6", "5 + 5"]) + P("These pairs all make <b>10</b>. Knowing them helps you add fast.") }
    ],
    example: { q: "Thandi has 9 sweets. Her gogo gives her 5 more. How many does she have now?", steps: ["More sweets means we add.", "Start at 9 and count on 5: 10, 11, 12, 13, 14.", "Thandi has 14 sweets."] },
    questions: [
      { type: "sort", q: "Match each sum to its total.", items: ["8 + 4", "7 + 3", "9 + 1", "6 + 6"], bins: ["10", "12"], answer: [1, 0, 0, 1], hints: ["Start with the bigger number and count on."], explain: "Eight and four make twelve, just like six and six. The other pairs make ten." },
      { type: "mcq", q: "What is 15 take away 3?", options: ["12", "18", "13"], answer: 0, hints: ["Start at 15.", "Count back 3.", "14, 13, 12."], explain: "15 − 3 = 12." },
      { type: "mcq", q: "Which number makes 10 with 7?", options: ["3", "4", "17"], answer: 0, hints: ["7 and what make 10?", "Count on from 7 to 10.", "8, 9, 10 is three more."], explain: "7 + 3 = 10." },
      { type: "order", q: "Children get off the bus. Put the story in order.", items: ["11 children ride the bus", "5 get off", "6 stay on the bus"], orderLabel: "first to last", hints: ["Find how many were riding before the stop."], explain: "Taking 5 away from 11 leaves 6 on the bus." },
      { type: "num", q: "Lebo has 10 crayons and finds 6 more. How many does she have now?", answer: "16", options: ["16", "4", "15", "17"], hints: ["Finding more means adding.", "Start at 10.", "10 and 6 make 16."], explain: "10 + 6 = 16 crayons." },
      { type: "sort", q: "Sort the sums. Which make 10 and which do not?", items: ["6 + 4", "5 + 4", "2 + 8", "3 + 6"], bins: ["Makes 10", "Not 10"], answer: [0, 1, 0, 1], hints: ["Work out each sum.", "5 + 4 = 9 and 3 + 6 = 9.", "6 + 4 and 2 + 8 make 10."], explain: "6 + 4 and 2 + 8 make 10. The others make 9." }
    ],
    reflect: { q: "What helped you most?", options: ["Counting on", "Counting back", "Number bonds to 10", "Not sure"] },
    parent: "Your child added and subtracted with numbers to 20 and practised pairs that make 10.",
    teacher: "Shows addition and subtraction to 20 using counting on and back, number bonds to 10 and word problems.",
    done: "You can add and take away with numbers up to 20." },

  { id: "g1-share", grade: 1, subject: "Mathematics", title: "Sharing and grouping", topic: "Equal sharing, grouping and repeated addition", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 1 Mathematics: Numbers, Operations and Relationships (repeated addition to 20; equal sharing and grouping to 20, including remainders)",
    intention: "Today I am practising sharing things fairly and making equal groups.", prompt: "How did you make the groups fair?",
    lesson: [
      { h: "Sharing fairly", say: "Sharing fairly means everyone gets the same. Six oranges shared between two children. Each child gets three.", html: PICS("🧒 🍊🍊🍊 &nbsp; 👧 🍊🍊🍊", "Two children with three oranges each") + P("6 shared between 2 is <b>3 each</b>. Everyone gets the <b>same</b>.") },
      { h: "Making groups", say: "We can put things into equal groups. Ten eggs in groups of two make five groups.", html: PICS("🥚🥚 🥚🥚 🥚🥚 🥚🥚 🥚🥚", "Five groups of two eggs") + P("10 in groups of 2 makes <b>5 groups</b>.") },
      { h: "Some left over", say: "Sometimes some are left over. Seven sweets shared between two children is three each, with one left over.", html: PICS("🧒 🍬🍬🍬 &nbsp; 👧 🍬🍬🍬 &nbsp; ➕ 🍬", "Three each with one left over") + P("7 shared between 2 is 3 each, and <b>1 left over</b>. The one left over is the <b>remainder</b>.") }
    ],
    example: { q: "Share 12 biscuits between 3 friends. How many does each friend get?", steps: ["Give one biscuit to each friend, again and again.", "Keep going until there are none left.", "Each friend gets 4 biscuits."] },
    questions: [
      { type: "order", q: "Share 8 apples fairly. Put the steps in order.", items: ["Start with 8 apples", "Give one to each child", "Keep taking turns until none are left", "Count 4 apples each"], orderLabel: "first to last", hints: ["Give both children the same number."], explain: "Four apples for each of two children makes eight in all." },
      { type: "mcq", q: "How many groups of 5 can you make with 15 marbles?", options: ["3", "5", "10"], answer: 0, hints: ["Count in fives.", "5, 10, 15.", "That is 3 groups."], explain: "15 makes 3 groups of 5." },
      { type: "order", q: "Count the marbles as you add three groups of four. Start with one group.", items: ["4", "8", "12"], orderLabel: "first to last", hints: ["Add four each time."], explain: "Four and four make eight. Four more make twelve." },
      { type: "mcq", q: "Share 9 pencils between 2 children. How many are left over?", options: ["1", "0", "2"], answer: 0, hints: ["Each child gets 4.", "4 and 4 make 8.", "9 take away 8 is 1."], explain: "Each child gets 4, and 1 pencil is left over." },
      { type: "sort", q: "Two friends share fruit. Sort the pairs of shares.", items: ["3 and 3", "4 and 2", "1 and 5", "2 and 2"], bins: ["Equal", "Unequal"], answer: [0, 1, 1, 0], hints: ["Compare the two numbers in each pair."], explain: "Equal shares give both friends the same number of pieces." }
    ],
    reflect: { q: "What helped you share?", options: ["Giving one at a time", "Counting in groups", "Drawing it", "Not sure"] },
    parent: "Your child shared things fairly, made equal groups and found what was left over.",
    teacher: "Shows equal sharing and grouping to 20, repeated addition and remainders.",
    done: "Fair sharing means everyone gets the same amount." },

  { id: "g1-money", grade: 1, subject: "Mathematics", title: "Rands and cents", topic: "South African coins and notes", domain: "Logical and Analytical Thinking", category: "Problem Solving",
    caps: "CAPS Grade 1 Mathematics: Measurement and Numbers (recognise South African coins and notes; solve money problems with totals and change to R20)",
    intention: "Today I am learning our coins and notes and adding up money.", prompt: "How did you work out the total?",
    lesson: [
      { h: "Our coins", say: "South Africa has coins for 10 cents, 20 cents, 50 cents, 1 rand, 2 rand and 5 rand.", html: chainRow(["10c", "20c", "50c", "R1", "R2", "R5"]) + P("<b>c</b> means cents. <b>R</b> means rand. 100 cents make R1.") },
      { h: "Our notes", say: "Notes are paper money. The smallest notes are 10 rand and 20 rand.", html: PICS("💵 💵", "Two bank notes") + chainRow(["R10", "R20"]) + P("Notes are worth more than most coins.") },
      { h: "Adding money", say: "A R5 coin and a R2 coin make R7. We add rands the same way we add numbers.", html: chainRow(["R5", "+", "R2", "=", "R7"]) + P("Add money just like numbers: 5 + 2 = 7, so <b>R7</b>.") }
    ],
    example: { q: "A juice costs R6. You pay with a R10 note. How much change do you get?", steps: ["Change is what is left after you pay.", "Count on from 6 to 10: 7, 8, 9, 10.", "That is R4 change."] },
    questions: [
      { type: "order", q: "Put the rand amounts in order. Start with the least money.", items: ["R1", "R2", "R5", "R10"], orderLabel: "first to last", hints: ["Read the number after the R."], explain: "One rand is the least here and ten rand is the most." },
      { type: "sort", q: "Match each group of coins to its total.", items: ["R2 + R2", "R2 + R2 + R1", "R2 + R1 + R1", "R2 + R1 + R2"], bins: ["R5", "R4"], answer: [1, 0, 1, 0], hints: ["Count the two-rand coins first. Add the ones."], explain: "Two twos make four rand. Another rand makes five." },
      { type: "mcq", q: "A pencil costs R3. You pay R5. How much change?", options: ["R2", "R8", "R3"], answer: 0, hints: ["Count on from 3 to 5.", "4, 5.", "That is 2."], explain: "R5 − R3 = R2 change." },
      { type: "num", q: "You buy an apple for R4 and a bun for R7. How much do you pay?", answer: "R11", options: ["R11", "R3", "R10", "R12"], hints: ["Add the two prices.", "Start at 7 and count on 4.", "8, 9, 10, 11."], explain: "R4 + R7 = R11." },
      { type: "sort", q: "Sort into coins and notes.", items: ["R20", "50c", "R10", "R5"], bins: ["Coin", "Note"], answer: [1, 0, 1, 0], hints: ["Notes are paper.", "R10 and R20 are notes.", "50c and R5 are coins."], explain: "50c and R5 are coins. R10 and R20 are notes." }
    ],
    reflect: { q: "What helped you with money?", options: ["Counting on", "Knowing the coins", "Thinking about shopping", "Not sure"] },
    parent: "Your child learned South African coins and notes and added up small amounts of money.",
    teacher: "Shows recognition of SA coins and notes and solving totals and change to R20.",
    done: "You know our coins and notes and can add up money." },

  // ===================== GRADE 1 ENGLISH HOME LANGUAGE =====================
  { id: "g1-phonics", grade: 1, subject: "English Home Language", title: "Word families", topic: "Letter sounds and word families", domain: "Communication and Expression", category: "Pattern Thinking",
    caps: "CAPS Grade 1 English Home Language: Phonics (letter-sound relationships of single letters; build word families such as -at, -ig, -op, -un)",
    intention: "Today I am building words that belong to the same family.", prompt: "Which part of the words stayed the same?",
    lesson: [
      { h: "Sounds make words", say: "Every letter has a sound. C, a, t. Put the sounds together and you get cat.", html: chainRow(["c", "a", "t"]) + PICS("🐱", "Cat") + P("Say each sound, then <b>blend</b> them together: c-a-t, <b>cat</b>.") },
      { h: "A word family", say: "Cat, hat, mat and sat all end with a t. They belong to the a t family.", html: chainRow(["c-at", "h-at", "m-at", "s-at"]) + P("Words in a <b>family</b> end the same way. Only the first sound changes.") },
      { h: "More families", say: "Pig, big and dig are in the i g family. Sun, run and fun are in the u n family.", html: chainRow(["p-ig", "b-ig", "d-ig"]) + chainRow(["s-un", "r-un", "f-un"]) + P("Change the first sound to make a new word.") }
    ],
    example: { q: "Change the first sound of hop to t. What word do you make?", steps: ["Hop is h, o, p.", "Take away h and put t: t, o, p.", "The new word is top."] },
    questions: [
      { type: "mcq", q: "Which word is in the same family as cat?", options: ["hat", "cup", "dog"], answer: 0, hints: ["Cat ends with a t.", "Which word ends with a t?", "Hat."], explain: "Cat and hat both end with -at." },
      { type: "sort", q: "Sort the words by their endings.", items: ["pig", "run", "fun", "big"], bins: ["Ends in un", "Ends in ig"], answer: [1, 0, 0, 1], hints: ["Say each word and listen to the last two sounds."], explain: "Pig and big end in ig. Run and fun end in un." },
      { type: "order", q: "Blend the sounds. Build the word sun.", items: ["s", "u", "n"], orderLabel: "first to last", hints: ["Stretch out the first sound in sun."], explain: "The sounds s, u and n blend to make sun." },
      { type: "mcq", q: "What is the first sound in mop?", options: ["m", "o", "p"], answer: 0, hints: ["Say mop slowly.", "Which sound comes first?", "m."], explain: "Mop starts with the m sound." },
      { type: "sort", q: "Sort the words into their families.", items: ["mat", "dig", "sat", "wig"], bins: ["-at family", "-ig family"], answer: [0, 1, 0, 1], hints: ["Look at how each word ends.", "Mat and sat end in a t.", "Dig and wig end in i g."], explain: "Mat and sat are -at words. Dig and wig are -ig words." }
    ],
    reflect: { q: "What helped you read the words?", options: ["Saying each sound", "Finding the family", "Looking at the picture", "Not sure"] },
    parent: "Your child blended sounds to read words and sorted words into word families.",
    teacher: "Shows letter-sound knowledge, blending CVC words and recognising -at, -ig and -un word families.",
    done: "Words in a family end the same way. Change the first sound to make new words." },

  { id: "g1-sentences", grade: 1, subject: "English Home Language", title: "Writing a sentence", topic: "Capital letters and full stops", domain: "Communication and Expression", category: "Planning and Organisation",
    caps: "CAPS Grade 1 English Home Language: Writing and Language Structure (write sentences using a capital letter and a full stop)",
    intention: "Today I am learning how to write a sentence properly.", prompt: "How do you know where a sentence starts and ends?",
    lesson: [
      { h: "What is a sentence?", say: "A sentence tells us one whole idea. The dog runs. That is a sentence.", html: `<div class="passage-text"><p><b>T</b>he dog runs<b>.</b></p></div>` + P("A <b>sentence</b> is a group of words that makes sense on its own.") },
      { h: "Start with a capital", say: "Every sentence starts with a capital letter. A capital letter is a big letter.", html: chainRow(["a → A", "t → T", "m → M"]) + P("<b>The</b> cat sleeps. The first letter is a <b>capital</b>.") },
      { h: "End with a full stop", say: "Most sentences end with a full stop. A full stop is a little dot that says stop.", html: `<div class="passage-text"><p>We play outside<b style="font-size:1.6rem">.</b></p></div>` + P("The <b>full stop</b> shows the sentence has ended.") }
    ],
    example: { q: "Fix this sentence: my mum cooks.", steps: ["A sentence starts with a capital letter.", "Change my to My.", "My mum cooks. It already ends with a full stop."] },
    questions: [
      { type: "order", q: "Build a sentence about a bird.", items: ["The", "bird", "can", "fly."], orderLabel: "first to last", hints: ["Start with the capital letter. Look for the full stop."], explain: "The bird can fly. The words tell us what the bird can do." },
      { type: "sort", q: "Sort the lines. Look for a capital letter and a full stop.", items: ["We run.", "dogs bark.", "I jump", "She sings."], bins: ["Ready", "Needs a fix"], answer: [0, 1, 1, 0], hints: ["Check the first letter and the last mark."], explain: "“We run.” and “She sings.” both start with capitals and end with full stops." },
      { type: "mcq", q: "What goes at the end of this sentence? We go to school", options: ["A full stop", "A capital letter", "Nothing"], answer: 0, hints: ["The sentence has ended.", "What shows a sentence has ended?", "A full stop."], explain: "We go to school. It needs a full stop." },
      { type: "order", q: "Put the words in order to make a sentence.", items: ["The", "sun", "is", "hot."], orderLabel: "first word to last word", hints: ["Which word has a capital letter?", "The comes first.", "Which word has the full stop?"], explain: "The sun is hot." },
      { type: "mcq", q: "Which word should start with a capital letter? the baby sleeps.", options: ["the", "baby", "sleeps"], answer: 0, hints: ["Which word is first?", "The first word needs a capital.", "The."], explain: "The baby sleeps. The first word needs a capital." }
    ],
    reflect: { q: "What will you remember when you write?", options: ["Start with a capital", "End with a full stop", "Make it make sense", "Not sure"] },
    parent: "Your child learned that a sentence starts with a capital letter and ends with a full stop.",
    teacher: "Shows understanding of sentence boundaries, capital letters and full stops, and word order.",
    done: "A sentence starts with a capital letter and ends with a full stop." },

  { id: "g1-story", grade: 1, subject: "English Home Language", title: "Story: Sipho and the Big Seed", topic: "Beginning, middle and end", domain: "Communication and Expression", category: "Communication",
    caps: "CAPS Grade 1 English Home Language: Listening and Speaking, Reading (listen to a story; answer questions; retell a story with a beginning, middle and end)",
    intention: "Today I am listening to a story and finding its beginning, middle and end.", prompt: "What happened in the middle of the story?",
    passage: PASS_SIPHO,
    lesson: [
      { h: "Listen to the story", say: "Listen to the story. You can press Read aloud to hear it.", html: PASS_SIPHO },
      { h: "Beginning, middle and end", say: "Every story has a beginning, a middle and an end. The beginning starts the story. The middle is what happens. The end tells how it finishes.", html: chainRow(["Beginning", "Middle", "End"]) + P("Stories go in <b>order</b>, like steps.") },
      { h: "Characters", say: "The people or animals in a story are the characters. Sipho is the main character.", html: PICS("👦🌻", "Sipho and a sunflower") + P("<b>Sipho</b> is the main <b>character</b>.") }
    ],
    example: { q: "What happened at the beginning of the story?", steps: ["Think about the first part.", "Sipho was in the garden.", "Sipho found a big seed."] },
    questions: [
      { type: "sort", q: "Match each clue to the seed or the sunflower in Sipho’s story.", items: ["Found in the garden", "Tall and yellow", "Taller than Sipho", "Put in a hole"], bins: ["Sunflower", "Seed"], answer: [1, 0, 0, 1], hints: ["Think about what Sipho had before he planted anything."], explain: "Sipho put the seed in a hole. The tall yellow sunflower grew later." },
      { type: "sort", q: "Sort Sipho’s actions and the plant’s changes.", items: ["Gave water", "Sent up a shoot", "Grew tall", "Dug a hole"], bins: ["Sipho", "Plant"], answer: [0, 1, 1, 0], hints: ["Who could hold a watering can?"], explain: "Sipho dug and watered. The plant sent up a shoot and grew tall." },
      { type: "mcq", q: "How did Sipho feel when he saw the green shoot?", options: ["Happy and excited", "Sad", "Angry"], answer: 0, hints: ["He shouted.", "What did he shout?", "You are growing!"], explain: "He shouted, so he was happy and excited." },
      { type: "mcq", q: "What did the seed grow into?", pics: ["🌻", "🌳", "🍎"], options: ["A sunflower", "A tree", "An apple"], answer: 0, hints: ["It was tall and yellow.", "Look at the end of the story.", "A sunflower."], explain: "The seed grew into a tall yellow sunflower." },
      { type: "order", q: "Put the story in order.", items: ["Sipho found a seed.", "He planted and watered it.", "A sunflower grew."], orderLabel: "beginning to end", hints: ["What happened first?", "Then what did he do?", "How did it end?"], explain: "He found the seed, planted and watered it, and a sunflower grew." }
    ],
    reflect: { q: "How did you understand the story best?", options: ["Listening to it", "Looking at the pictures", "Thinking about the order", "Not sure"] },
    parent: "Your child listened to a story and told its beginning, middle and end.",
    teacher: "Shows literal comprehension, inferring feelings, and sequencing a story into beginning, middle and end.",
    done: "Stories have a beginning, a middle and an end." },

  { id: "g1-words", grade: 1, subject: "English Home Language", title: "Naming words and doing words", topic: "Nouns and verbs", domain: "Communication and Expression", category: "Communication",
    caps: "CAPS Grade 1 English Home Language: Language Structure and Use (nouns, verbs, pronouns I, you, he, she, it; plurals with -s)",
    intention: "Today I am learning naming words and doing words.", prompt: "How did you tell a naming word from a doing word?",
    lesson: [
      { h: "Naming words", say: "A naming word is called a noun. It names a person, an animal, a place or a thing. Mum, dog, school and ball are nouns.", html: chainRow(["Mum", "dog", "school", "ball"]) + P("<b>Nouns</b> name people, animals, places and things.") },
      { h: "Doing words", say: "A doing word is called a verb. It tells us what someone does. Run, jump, eat and sing are verbs.", html: PICS("🏃 🤸 🍽️ 🎤", "Run, jump, eat, sing") + P("<b>Verbs</b> are action words.") },
      { h: "One or more", say: "When there is more than one, we often add s. One cup, two cups.", html: chainRow(["cup → cups", "hat → hats", "dog → dogs"]) + P("Add <b>s</b> for more than one.") }
    ],
    example: { q: "In the sentence The baby cries, which word is the doing word?", steps: ["Ask: what does the baby do?", "The baby cries.", "Cries is the doing word."] },
    questions: [
      { type: "mcq", q: "Which word is a naming word?", options: ["table", "jump", "run"], answer: 0, hints: ["A naming word is a thing.", "Can you touch it?", "Table."], explain: "Table is a noun. It names a thing." },
      { type: "mcq", q: "Which word is a doing word?", options: ["swim", "tree", "girl"], answer: 0, hints: ["A doing word is an action.", "Can you do it?", "Swim."], explain: "Swim is a verb. It is an action." },
      { type: "sort", q: "Sort the naming words. Do they name one or more than one?", items: ["books", "dog", "shoe", "trees"], bins: ["One", "More than one"], answer: [1, 0, 0, 1], hints: ["Look for the ending that tells you there are several."], explain: "Books and trees name more than one. Dog and shoe name one each." },
      { type: "order", q: "Build the sentence. Tell what Thabo does with the ball.", items: ["Thabo", "kicks", "the", "ball."], orderLabel: "first to last", hints: ["Put the action after Thabo’s name."], explain: "Thabo kicks the ball. Kicks tells what Thabo does." },
      { type: "sort", q: "Sort into naming words and doing words.", items: ["cat", "sing", "house", "eat"], bins: ["Naming word", "Doing word"], answer: [0, 1, 0, 1], hints: ["Can you do it, or is it a thing?", "Sing and eat are actions.", "Cat and house are things."], explain: "Cat and house are nouns. Sing and eat are verbs." }
    ],
    reflect: { q: "What helped you most?", options: ["Asking: can I do it?", "Thinking of pictures", "Using the word in a sentence", "Not sure"] },
    parent: "Your child learned naming words (nouns), doing words (verbs) and adding s for more than one.",
    teacher: "Shows identification of nouns and verbs and regular plurals with -s.",
    done: "Nouns name things. Verbs tell what we do." },

  // ===================== GRADE 1 LIFE SKILLS =====================
  { id: "g1-healthy", grade: 1, subject: "Life Skills", title: "Healthy habits", topic: "Sleep, food, washing and exercise", domain: "Inquiry and Systems Thinking", category: "Planning and Organisation",
    caps: "CAPS Grade 1 Life Skills, Beginning Knowledge and Personal and Social Well-being, Term 1: Healthy habits (sleep, healthy eating, washing hands, personal cleanliness, exercise)",
    intention: "Today I am learning habits that keep my body healthy.", prompt: "Which healthy habit will you do today?",
    lesson: [
      { h: "Wash your hands", say: "Wash your hands with soap after the toilet and before you eat. Soap washes germs away.", html: PICS("🧼 🙌 💧", "Soap, hands and water") + P("Wash with <b>soap</b> after the toilet and before eating.") },
      { h: "Eat well and drink water", say: "Fruit, vegetables and water help your body grow. Too many sweets are not good for your teeth.", html: PICS("🍎 🥕 🥛 💧", "Apple, carrot, milk and water") + P("Healthy food and <b>water</b> help you grow strong.") },
      { h: "Sleep and move", say: "Children need lots of sleep every night. Playing and running every day keeps your body strong.", html: PICS("😴 🛏️ &nbsp; ⚽ 🏃", "Sleeping and playing") + P("<b>Sleep</b> and <b>exercise</b> are healthy habits.") }
    ],
    example: { q: "Ayanda has just played in the sand. Now it is lunch time. What should she do first?", steps: ["Her hands may have germs.", "Germs can make her sick.", "She should wash her hands with soap first."] },
    questions: [
      { type: "order", q: "Put the steps for clean hands before a snack in order.", items: ["Wet hands", "Rub with soap", "Rinse", "Dry hands"], orderLabel: "first to last", hints: ["What washes the soap away?"], explain: "Rinse the soap off before drying your hands." },
      { type: "sort", q: "Pack the lunch box. Sort the fruit and vegetables.", items: ["Carrot", "Apple", "Banana", "Spinach"], bins: ["Fruit", "Vegetables"], answer: [1, 0, 0, 1], hints: ["Think of the fruits you can peel."], explain: "Apple and banana are fruits. Carrot and spinach are vegetables." },
      { type: "mcq", q: "What is the best drink when you are thirsty?", pics: ["💧", "🥤"], options: ["Water", "Fizzy cooldrink"], fixed: true, answer: 0, hints: ["Which one has no sugar?", "Your body needs it every day.", "Water."], explain: "Water is the best drink." },
      { type: "sort", q: "Sort into healthy and not healthy.", items: ["Brushing teeth", "Staying up very late", "Playing outside", "Eating lots of sweets"], bins: ["Healthy", "Not healthy"], answer: [0, 1, 0, 1], hints: ["Which ones help your body?", "Sleep and exercise help.", "Too many sweets and late nights do not."], explain: "Brushing teeth and playing outside are healthy." },
      { type: "mcq", q: "Why do we use soap?", options: ["It washes germs away", "It makes our hands dirty", "It is food"], answer: 0, hints: ["Germs can make us sick.", "Soap cleans.", "It washes germs away."], explain: "Soap washes germs away." }
    ],
    reflect: { q: "Which healthy habit is easiest for you?", options: ["Washing my hands", "Drinking water", "Sleeping well", "Playing outside"] },
    parent: "Your child learned about washing hands, healthy food, water, sleep and exercise.",
    teacher: "Shows knowledge of personal hygiene, healthy eating, sleep and exercise as healthy habits.",
    done: "Healthy habits keep your body strong every day." },

  { id: "g1-homesafe", grade: 1, subject: "Life Skills", title: "Safe at home", topic: "Dangers at home and emergency numbers", domain: "Inquiry and Systems Thinking", category: "Problem Solving",
    caps: "CAPS Grade 1 Life Skills, Personal and Social Well-being, Term 2: Safety in the home (dangers at home; medicines and poisons; emergency numbers)",
    intention: "Today I am learning how to stay safe at home and who to call for help.", prompt: "What would you do if you saw something dangerous?",
    lesson: [
      { h: "Dangers at home", say: "Some things at home can hurt us. Hot stoves, sharp knives, matches and plugs are not for playing with.", html: PICS("🔥 🔪 🔌 🧯", "Fire, knife, plug") + P("<b>Hot</b>, <b>sharp</b> and <b>electric</b> things can hurt you. Tell a grown-up.") },
      { h: "Medicine and poison", say: "Medicine is only taken from a grown-up. Never drink from a bottle if you do not know what is inside. Some bottles have poison.", html: PICS("💊 ☠️ 🧴", "Medicine and poison bottles") + P("Only take <b>medicine</b> from a grown-up you trust.") },
      { h: "Call for help", say: "In an emergency, tell a grown-up. You can call 10111 for the police and 10177 for an ambulance. From a cellphone, you can also call 112.", html: chainRow(["Police 10111", "Ambulance 10177", "Cellphone 112"]) + P("Learn your <b>address</b> so you can tell people where you are.") }
    ],
    example: { q: "Lwazi finds a bottle with a skull on it under the sink. What should he do?", steps: ["A skull means poison.", "Poison can make you very sick.", "He should not touch it and should tell a grown-up."] },
    questions: [
      { type: "sort", q: "Sort the things at home. Which are toys?", items: ["Ball", "Matches", "Plug", "Teddy"], bins: ["Toy", "Leave alone"], answer: [0, 1, 1, 0], hints: ["Find the things made for play."], explain: "Balls and teddies are toys. Matches and plugs are not for play." },
      { type: "mcq", q: "Who should give you medicine?", options: ["A grown-up you trust", "A friend", "Nobody, take it yourself"], answer: 0, hints: ["Medicine can be dangerous.", "Only a grown-up knows how much.", "A grown-up you trust."], explain: "Only take medicine from a grown-up you trust." },
      { type: "mcq", q: "What number do you call for the police?", options: ["10111", "10177", "123"], answer: 0, hints: ["Police has three ones.", "One, zero, one, one, one.", "10111."], explain: "10111 is the police number." },
      { type: "sort", q: "Sort into safe and not safe.", items: ["Playing with plugs", "Telling a grown-up about a danger", "Touching a hot pot", "Learning your address"], bins: ["Safe", "Not safe"], answer: [1, 0, 1, 0], hints: ["Which ones could hurt you?", "Plugs and hot pots can hurt.", "Telling a grown-up and knowing your address keep you safe."], explain: "Telling a grown-up and knowing your address are safe things to do." },
      { type: "sort", q: "Group the toys and the things that can burn you.", items: ["Hot pot", "Doll", "Toy car", "Hot stove"], bins: ["Toys", "Can burn"], answer: [1, 0, 0, 1], hints: ["Look for the things that are hot."], explain: "A hot stove and a hot pot can burn. Leave them alone." }
    ],
    reflect: { q: "What will you remember?", options: ["Stay away from hot things", "Ask before taking medicine", "The emergency numbers", "Not sure"] },
    parent: "Your child learned about dangers at home, medicine safety and South African emergency numbers. Please practise your home address together.",
    teacher: "Shows recognition of household dangers, medicine and poison safety, and emergency numbers (10111, 10177, 112).",
    done: "Stay away from danger, and tell a grown-up you trust." },

  { id: "g1-plants", grade: 1, subject: "Life Skills", title: "Plants and seeds", topic: "Plant parts and what plants need", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    caps: "CAPS Grade 1 Life Skills, Beginning Knowledge, Term 3: Plants and seeds (parts of a plant; seeds; what plants need; growing a seed)",
    intention: "Today I am learning the parts of a plant and what plants need to grow.", prompt: "What would happen if a plant got no water?",
    lesson: [
      { h: "Parts of a plant", say: "A plant has roots, a stem, leaves and flowers. The roots are under the ground.", html: PICS("🌸 🍃 🌱", "Flower, leaves, stem") + chainRow(["Roots", "Stem", "Leaves", "Flower"]) + P("<b>Roots</b> hold the plant and drink water. The <b>stem</b> holds it up.") },
      { h: "What plants need", say: "Plants need water, sunlight, air and soil to grow.", html: PICS("💧 ☀️ 💨 🟫", "Water, sun, air and soil") + P("Plants need <b>water</b>, <b>sunlight</b>, <b>air</b> and <b>soil</b>.") },
      { h: "From a seed", say: "Many plants grow from seeds. A bean seed grows roots, then a shoot, then leaves.", html: chainRow(["Seed", "Roots", "Shoot", "Leaves"]) + P("A <b>seed</b> grows into a new plant.") }
    ],
    example: { q: "A plant was kept in a dark cupboard. It turned yellow. Why?", steps: ["Think about what plants need.", "A cupboard has no sunlight.", "The plant needs sunlight to stay green and healthy."] },
    questions: [
      { type: "order", q: "Build a sunflower from the bottom up.", items: ["Roots", "Stem", "Flower"], orderLabel: "first to last", hints: ["Start with the part in the soil."], explain: "Roots grow in the soil. The stem holds the flower up." },
      { type: "mcq", q: "Which of these does a plant need?", pics: ["☀️", "🍫", "📺"], options: ["Sunlight", "Chocolate", "Television"], answer: 0, hints: ["Plants make food with light.", "It comes from the sky.", "Sunlight."], explain: "Plants need sunlight." },
      { type: "mcq", q: "What holds the plant up?", options: ["The stem", "The flower", "The seed"], answer: 0, hints: ["It is like a body.", "It is between the roots and the leaves.", "The stem."], explain: "The stem holds the plant up." },
      { type: "order", q: "Put the steps in order to grow a bean.", items: ["Plant the seed in soil", "Water it", "A shoot grows"], orderLabel: "first to last", hints: ["What do you do first?", "Then it needs water.", "Then it grows."], explain: "Plant it, water it, and a shoot grows." },
      { type: "sort", q: "What do plants need?", items: ["Water", "Sweets", "Soil", "Toys"], bins: ["Plants need it", "Plants do not need it"], answer: [0, 1, 0, 1], hints: ["Think about the garden.", "Plants need water and soil.", "Sweets and toys are not for plants."], explain: "Plants need water and soil." }
    ],
    reflect: { q: "Would you like to grow a seed?", options: ["Yes, a bean", "Yes, a flower", "Yes, a vegetable", "Not sure"] },
    parent: "Your child learned the parts of a plant and what plants need. You could plant a bean in a cup together.",
    teacher: "Shows naming of plant parts, plant needs and the sequence of a seed germinating.",
    done: "Plants need water, sunlight, air and soil to grow." },

  { id: "g1-manners", grade: 1, subject: "Life Skills", title: "Kindness and good manners", topic: "Manners and responsibilities", domain: "Creativity and Metacognition", category: "Emotional Readiness",
    caps: "CAPS Grade 1 Life Skills, Personal and Social Well-being, Term 3: Manners and responsibilities (greeting; taking turns; listening; sharing; kindness; honesty; respect)",
    intention: "Today I am learning kind ways to treat other people.", prompt: "How can you be kind to someone today?",
    lesson: [
      { h: "Kind words", say: "Please, thank you and sorry are kind words. They show respect.", html: chainRow(["Please", "Thank you", "Sorry", "Excuse me"]) + P("Kind words show <b>respect</b>.") },
      { h: "Taking turns and listening", say: "When someone is speaking, we listen and wait for our turn.", html: PICS("👂 ⏳ 🙋", "Listen, wait, then speak") + P("<b>Listen</b> first, then take your <b>turn</b>.") },
      { h: "Being honest", say: "Being honest means telling the truth, even when it is hard.", html: PICS("✅ 🗣️", "Telling the truth") + P("<b>Honest</b> people tell the truth.") }
    ],
    example: { q: "You bump into a friend and their juice spills. What can you say?", steps: ["It was an accident, but it upset your friend.", "Kind words help.", "Say sorry, and help clean up."] },
    questions: [
      { type: "order", q: "Put the conversation in order.", items: ["May I borrow a crayon?", "Here you are.", "Thank you.", "You are welcome."], orderLabel: "first to last", hints: ["Who needs to ask first?"], explain: "Ask politely, thank the person who helps and answer kindly." },
      { type: "mcq", q: "Your teacher is talking. What should you do?", options: ["Listen and wait", "Shout over her", "Walk away"], answer: 0, hints: ["Good manners mean taking turns.", "Wait for your turn.", "Listen and wait."], explain: "We listen and wait for our turn to speak." },
      { type: "mcq", q: "You broke a cup by mistake. What is the honest thing to do?", options: ["Tell a grown-up", "Hide it", "Blame your brother"], answer: 0, hints: ["Honest means telling the truth.", "Hiding it is not honest.", "Tell a grown-up."], explain: "Telling the truth is honest." },
      { type: "sort", q: "Sort into kind and unkind.", items: ["Sharing your ball", "Pushing in the line", "Saying please", "Laughing at someone who fell"], bins: ["Kind", "Unkind"], answer: [0, 1, 0, 1], hints: ["How would the other person feel?", "Sharing and saying please feel good.", "Pushing and laughing hurt others."], explain: "Sharing and saying please are kind." },
      { type: "sort", q: "Sort the words you use when you meet or leave someone.", items: ["Good morning", "See you later", "Goodbye", "Hello"], bins: ["Leaving", "Meeting"], answer: [1, 0, 0, 1], hints: ["Imagine arriving at school in the morning."], explain: "Hello and good morning are greetings. Goodbye and see you later are ways to leave." }
    ],
    reflect: { q: "Which kind action will you try?", options: ["Saying thank you", "Taking turns", "Telling the truth", "Sharing"] },
    parent: "Your child learned about kind words, listening, taking turns and being honest.",
    teacher: "Shows understanding of manners, turn-taking, honesty and respectful behaviour.",
    done: "Kind words and actions help everyone feel good." }
];
const WORDS_G1 = {
  "g1-count": { words: [["⬅️", "Before", "one less"], ["➡️", "After", "one more"]] },
  "g1-addsub": { words: [["➕", "Add", "put groups together"], ["➖", "Take away", "some go, so there are fewer"], ["🔟", "Number bond", "two numbers that make a total"]] },
  "g1-share": { words: [["⚖️", "Fair", "everyone gets the same"], ["➕", "Remainder", "what is left over"]] },
  "g1-money": { words: [["🪙", "Coin", "round metal money"], ["💵", "Note", "paper money"], ["🔁", "Change", "money you get back when you pay too much"]] },
  "g1-phonics": { words: [["🔊", "Blend", "put sounds together to say a word"], ["👪", "Word family", "words that end the same way"]] },
  "g1-sentences": { words: [["🔠", "Capital letter", "a big letter, like A or T"], ["⏺️", "Full stop", "a dot that ends a sentence"]] },
  "g1-story": { words: [["🌱", "Shoot", "the first green part of a new plant"], ["👦", "Character", "a person or animal in a story"]] },
  "g1-words": { words: [["🏷️", "Noun", "a naming word"], ["🏃", "Verb", "a doing word"]] },
  "g1-healthy": { words: [["🦠", "Germs", "tiny living things that can make us sick"], ["🔁", "Habit", "something you do again and again"]] },
  "g1-homesafe": { words: [["☠️", "Poison", "something that makes you very sick if you eat or drink it"], ["🚑", "Emergency", "a time when someone needs help fast"]] },
  "g1-plants": { words: [["🌱", "Roots", "the part under the ground that drinks water"], ["🌿", "Stem", "the part that holds the plant up"]] },
  "g1-manners": { words: [["🤝", "Respect", "treating people with care"], ["✅", "Honest", "telling the truth"]] }
};
Object.assign(WORDS, WORDS_G1);
