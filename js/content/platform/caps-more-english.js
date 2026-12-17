"use strict";

// ---------- More CAPS English Home Language, Grades R to 9, for the new app only. Original content. ----------
// One extra lesson per grade, each on a CAPS skill the shared set didn't cover yet at that grade (writing, text types,
// dictionary skills and language structures). Shared CAPS-aligned lessons (no curriculum tag). Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const EN = { subject: "English Home Language", domain: "Communication and Expression" };
  const caps = (grade, focus) => `CAPS Grade ${grade === 0 ? "R" : grade} English Home Language: ${focus}`;
  const TXT = (title, body) => `<div class="passage-text"><p><b>${title}</b> <span class="muted">(a 2to.iQ text)</span></p>${body}</div>`;

  const invitation = TXT("Invitation", "<p>Dear Lerato,<br>Please come to my birthday party!<br>Date: Saturday 14 March<br>Time: 2 p.m. to 5 p.m.<br>Place: 12 Acacia Street<br>Please reply by 10 March.<br>From Sipho</p>");

  PLATFORM_UNITS.push(
  { ...EN, id: "er-draw-label", grade: 0, title: "Drawing and labelling", topic: "Emergent writing: drawing and labelling",
    category: "Communication", caps: caps(0, "Emergent writing: draw pictures to convey a message and 'write' labels"),
    intention: "Today I am drawing a picture and giving it a label.", prompt: "What would you like to draw today?",
    lesson: [
      { h: "Pictures tell stories", say: "A picture can tell people something. If you draw your family, people can see who is in your family.", html: P("👩‍👧‍👦 My family") },
      { h: "A label", say: "A label is a word next to a picture that says what it is. You can write the first sound, or ask a grown-up to help.", html: P("🐶 → <b>dog</b>") },
      { h: "Your turn", say: "Draw something you love. Then write a label, even if it is only the first letter.", html: P("Draw → say the word → write a label") }
    ],
    example: { q: "You drew a sun. What label could you write?", steps: ["Say the word: sun.", "Listen to the first sound: s.", "Write 's', or the whole word 'sun'."] },
    questions: [
      { type: "order", q: "Build the label for a cat. Start with c.", items: ["c", "a", "t"], orderLabel: "first to last", hints: ["Say cat slowly."], explain: "The letters c, a and t spell cat." },
      { type: "mcq", q: "What is a label?", options: ["A word that says what a picture is", "A colour", "A song", "A shape"], answer: 0, hints: ["It goes next to a picture.", "It is a word.", "It names the picture."], explain: "A label is a word that names what is in the picture." },
      { type: "sort", q: "Match labels by the first sound.", items: ["Sun", "Cat", "Cup", "Sock"], bins: ["C", "S"], answer: [1, 0, 0, 1], hints: ["Listen for the s sound in sun."], explain: "Sun and sock start with s. Cat and cup start with c." }
    ],
    reflect: R("Saying the word", "Listening for the first sound", "Drawing"),
    parent: "Your child practised drawing and writing labels. Let them label drawings, even with one letter.",
    teacher: "Shows conveying meaning through drawing and attempting labels using initial sounds (CAPS Grade R English Home Language: emergent writing).",
    done: "Draw it, say it, and write a label." },

  { ...EN, id: "e1-sentences", grade: 1, title: "Writing a sentence", topic: "Writing: simple sentences",
    category: "Communication", caps: caps(1, "Writing: write simple sentences with a capital letter and a full stop, using a picture as a prompt"),
    intention: "Today I am writing a sentence about a picture.", prompt: "What is happening in your favourite picture book?",
    lesson: [
      { h: "A sentence tells", say: "A sentence tells us something. It has someone or something, and what they do.", html: P("<b>The dog</b> <i>runs</i>.") },
      { h: "Capital and full stop", say: "A sentence starts with a capital letter and ends with a full stop.", html: P("<b>T</b>he cat sleeps<b>.</b>") },
      { h: "Words in order", say: "The words must be in an order that makes sense. 'Runs the dog' does not sound right. 'The dog runs' does.", html: P("The dog runs. ✅ · Runs dog the. ❌") }
    ],
    example: { q: "Picture: 🧒⚽. Write a sentence.", steps: ["Who? The boy.", "What does he do? He kicks the ball.", "The boy kicks the ball."] },
    questions: [
      { type: "mcq", q: "Which is a correct sentence?", options: ["The bird sings.", "the bird sings", "Sings bird the.", "the bird sings."], answer: 0, hints: ["Look for a capital letter at the start.", "Look for a full stop at the end.", "The words must make sense."], explain: "'The bird sings.' has a capital, a full stop and makes sense." },
      { type: "order", q: "Put the words in order to make a sentence.", items: ["The", "cat", "drinks", "milk."], orderLabel: "first to last", hints: ["Start with the capital letter.", "Who? The cat.", "What does it do? Drinks milk."], explain: "The cat drinks milk." },
      { type: "order", q: "Build a sentence. Put the full stop in its own place.", items: ["We", "play", "outside", "."], orderLabel: "first to last", hints: ["The full stop goes after the last word."], explain: "We play outside. A full stop finishes the sentence." }
    ],
    reflect: R("Who and what", "Capital and full stop", "The example"),
    parent: "Your child wrote sentences with a capital letter and a full stop. Ask them to write one sentence about their day.",
    teacher: "Shows constructing simple sentences with correct word order, capital letters and full stops (CAPS Grade 1 English Home Language: writing).",
    done: "Capital letter, words in order, full stop." },

  { ...EN, id: "e2-recount", grade: 2, title: "Writing a recount", topic: "Writing: a recount",
    category: "Planning and Organisation", caps: caps(2, "Writing: write a recount of a personal experience using time words in the past tense"),
    intention: "Today I am writing about something that happened, in order.", prompt: "What did you do last weekend?",
    lesson: [
      { h: "What is a recount?", say: "A recount tells about something that already happened, in the order it happened.", html: chainRow(["First", "Next", "Then", "Finally"]) },
      { h: "Time words", say: "Time words like first, next, then and finally help the reader follow the order.", html: P("<b>First</b> we packed lunch. <b>Then</b> we walked to the park.") },
      { h: "Past tense", say: "A recount is written in the past tense, because it already happened: went, saw, played.", html: P("go → went · see → saw · play → played") }
    ],
    example: { q: "Start a recount about a trip to the zoo.", steps: ["Say when and where: On Saturday we went to the zoo.", "Use a time word: First we saw the lions.", "Use the past tense: saw, went."] },
    questions: [
      { type: "order", q: "Put this recount in order.", items: ["First we woke up early.", "Next we ate breakfast.", "Then we caught the bus.", "Finally we arrived at Gran's house."], orderLabel: "first to last", hints: ["Look at the time words.", "First comes first.", "Finally comes last."], explain: "First, next, then, finally." },
      { type: "sort", q: "Sort the verbs. Which tell about a trip that is over and which tell about a trip to come?", items: ["went", "will see", "will play", "saw"], bins: ["Already happened", "Still to come"], answer: [0, 1, 1, 0], hints: ["Look for will before the action."], explain: "Went and saw tell about the past. Will see and will play tell about the future." },
      { type: "mcq", q: "Which is a time word?", options: ["Then", "Happy", "Ball", "Blue"], answer: 0, hints: ["It tells you when.", "It helps with order.", "Then."], explain: "'Then' is a time word that shows order." }
    ],
    reflect: R("Time words", "Past tense", "The example"),
    parent: "Your child wrote a recount in order using time words. Ask them to tell you about their day using first, next, then and finally.",
    teacher: "Shows sequencing a personal recount with time connectives in the past tense (CAPS Grade 2 English Home Language: writing).",
    done: "A recount uses time words and the past tense." },

  { ...EN, id: "e3-invitation", passage: invitation, grade: 3, title: "Writing an invitation", topic: "Writing: an invitation",
    category: "Planning and Organisation", caps: caps(3, "Writing: write a short message or invitation, including the necessary information"),
    intention: "Today I am writing an invitation with all the important information.", prompt: "What do your friends need to know to come to your party?",
    lesson: [
      { h: "Why invite?", say: "An invitation asks someone to come to an event. It must give all the information they need.", html: chainRow(["What?", "When?", "Where?", "Who from?"]) },
      { h: "The parts", say: "Say what the event is, the date and time, the place, and who is inviting. You can also ask them to reply.", html: invitation },
      { h: "Check it", say: "Read it as if you were the guest. Could you get there at the right time and place?", html: P("Read it as the guest.") }
    ],
    example: { q: "What is missing? 'Come to my party on Saturday at 2 p.m. From Sipho.'", steps: ["What: a party. When: Saturday, 2 p.m.", "Who from: Sipho.", "Missing: where the party is."] },
    questions: [
      { type: "sort", q: "Match the details on Sipho’s invitation to the questions they answer.", items: ["Birthday party", "Saturday 14 March", "12 Acacia Street"], bins: ["Where?", "What?", "When?"], answer: [1, 2, 0], hints: ["Find the event, the date and the address."], explain: "The event is a birthday party on Saturday 14 March at 12 Acacia Street." },
      { type: "mcq", q: "In the example invitation, where is the party?", options: ["12 Acacia Street", "Saturday", "2 p.m.", "Lerato's house"], answer: 0, hints: ["Look for 'Place'.", "It is an address.", "12 Acacia Street."], explain: "The place is 12 Acacia Street." },
      { type: "order", q: "Put the events in order. The host plans the food after the replies arrive.", items: ["Sipho sends invitations", "Guests reply", "Sipho counts the guests", "He plans the food"], orderLabel: "first to last", hints: ["When does Sipho know how many people are coming?"], explain: "Replies tell Sipho how many guests to plan for." }
    ],
    reflect: R("What, when, where", "Reading as the guest", "The example"),
    parent: "Your child wrote an invitation with all the key information. Help them write a real one for a family event.",
    teacher: "Shows writing a functional text (invitation) with complete information for the reader (CAPS Grade 3 English Home Language: writing).",
    done: "Say what, when and where, and who it is from." },

  { ...EN, id: "e4-dictionary", grade: 4, title: "Using a dictionary", topic: "Language structures: dictionary skills",
    category: "Planning and Organisation", caps: caps(4, "Language structures and conventions: alphabetical order and using a dictionary to find meanings"),
    intention: "Today I am putting words in alphabetical order and finding them in a dictionary.", prompt: "How do you find a word you don't know?",
    lesson: [
      { h: "Alphabetical order", say: "A dictionary lists words in alphabetical order, from A to Z. If two words start with the same letter, look at the second letter.", html: P("<b>ca</b>t, <b>co</b>w, <b>cu</b>p") },
      { h: "Guide words", say: "At the top of each dictionary page are guide words: the first and last words on that page. They help you find your word quickly.", html: P("Guide words: <b>bat — bell</b>. Is 'bee' on this page? Yes.") },
      { h: "Reading an entry", say: "An entry gives the word, its meaning, and sometimes how to say it and an example sentence.", html: P("<b>brave</b> (adjective): ready to face danger or pain.") }
    ],
    example: { q: "Put in order: zebra, apple, mango.", steps: ["Look at the first letters: z, a, m.", "In the alphabet: a, m, z.", "apple, mango, zebra."] },
    questions: [
      { type: "order", q: "Put these words in alphabetical order.", items: ["dog", "fish", "lion", "snake"], orderLabel: "A to Z", hints: ["Look at the first letters.", "d, f, l, s.", "d comes first."], explain: "dog, fish, lion, snake." },
      { type: "order", q: "These all start with 'b'. Put them in alphabetical order.", items: ["ball", "bird", "boat", "bus"], orderLabel: "A to Z", hints: ["Look at the second letter.", "a, i, o, u.", "ball comes first."], explain: "ball, bird, boat, bus: by the second letter." },
      { type: "mcq", q: "Guide words on a page are 'fan — fit'. Which word is on this page?", options: ["fig", "fog", "ant", "fun"], answer: 0, hints: ["It must come between fan and fit.", "Look at the second and third letters.", "fig."], explain: "'fig' comes between 'fan' and 'fit'." }
    ],
    reflect: R("Looking at the second letter", "Guide words", "The example"),
    parent: "Your child practised alphabetical order and using guide words in a dictionary. Look up a new word together.",
    teacher: "Shows ordering words alphabetically to the second letter and using guide words (CAPS Grade 4 English Home Language: dictionary skills).",
    done: "Use alphabetical order and the guide words to find a word fast." },

  { ...EN, id: "e5-friendly-letter", grade: 5, title: "Writing a friendly letter", topic: "Writing: a friendly letter",
    category: "Communication", caps: caps(5, "Writing: write a friendly letter using the correct format and an informal register"),
    intention: "Today I am writing a friendly letter in the right format.", prompt: "Who would you like to write to, and what would you tell them?",
    lesson: [
      { h: "The format", say: "A friendly letter has your address and the date at the top right, a greeting, the body in paragraphs, an ending and your name.", html: chainRow(["Address and date", "Dear …,", "Body", "Love, …"]) },
      { h: "Informal language", say: "Because you know the person, you can write in a warm, chatty way, as you would speak to them.", html: P("“I can't wait to tell you about our school trip!”") },
      { h: "Paragraphs", say: "Use a new paragraph for each new idea: news, a question for them, and plans.", html: P("One idea per paragraph.") }
    ],
    example: { q: "How do you begin a letter to your cousin Thabo?", steps: ["Write your address and the date at the top right.", "Write the greeting: Dear Thabo,", "Start the body on a new line."] },
    questions: [
      { type: "mcq", q: "Where do you write the date in a friendly letter?", options: ["At the top right, under your address", "At the very end", "In the greeting", "Nowhere"], answer: 0, hints: ["It goes with your address.", "At the top.", "Top right."], explain: "The date goes at the top right, under your address." },
      { type: "sort", q: "Match the part of the letter to its example.", items: ["Greeting", "Closing", "Date"], bins: ["14 March", "Dear Zola", "Your friend"], answer: [1, 2, 0], hints: ["Find the words that welcome the reader."], explain: "Dear Zola opens a letter. Your friend closes it and 14 March gives the date." },
      { type: "order", q: "Put the parts of a friendly letter in order.", items: ["Address and date", "Greeting", "Body", "Ending and name"], orderLabel: "top to bottom", hints: ["Start at the top right.", "Greet before you write news.", "Sign at the end."], explain: "Address and date, greeting, body, ending and name." }
    ],
    reflect: R("The format", "Informal language", "The example"),
    parent: "Your child wrote a friendly letter in the correct format. Encourage them to write to a relative.",
    teacher: "Shows using the friendly-letter format, paragraphing and an informal register (CAPS Grade 5 English Home Language: writing).",
    done: "Address and date, greeting, paragraphs, ending and name." },

  { ...EN, id: "e6-summary", grade: 6, title: "Writing a summary", topic: "Reading: summarising",
    category: "Planning and Organisation", caps: caps(6, "Reading and writing: summarise a text by selecting main ideas, in your own words, within a word limit"),
    intention: "Today I am picking out the main ideas of a text and summarising them.", prompt: "How would you tell a friend about a long film in one minute?",
    lesson: [
      { h: "Main ideas", say: "A summary keeps only the main ideas. Leave out examples, details and repeated points.", html: TXT("Honeybees", "<p>Honeybees live in large groups called colonies. Each colony has one queen, who lays all the eggs. Worker bees, which are all female, collect nectar, make honey and look after the young. Bees also pollinate plants, which helps farmers grow fruit and vegetables.</p>") },
      { h: "Own words", say: "Write the ideas in your own words, in full sentences, without copying.", html: chainRow(["Read", "Underline main ideas", "Rewrite in own words", "Count words"]) },
      { h: "Word limit", say: "Stay within the word limit. Count your words at the end.", html: P("Example summary (25 words): Honeybees live in colonies with one egg-laying queen. Female workers collect nectar, make honey and raise young. Bees also pollinate crops.") }
    ],
    example: { q: "Which sentence about honeybees is a detail, not a main idea?", steps: ["Main ideas: colonies, the queen, workers' jobs, pollination.", "'Worker bees are all female' adds detail.", "It could be left out of a short summary."] },
    questions: [
      { type: "sort", q: "Sort the planning notes for a summary about how bees help plants.", items: ["Bees carry pollen.", "The garden gate is blue.", "Pollination helps seeds form.", "The path is narrow."], bins: ["Side detail", "Main idea"], answer: [1, 0, 1, 0], hints: ["Which notes explain how bees help plants?"], explain: "The pollen and seed facts explain the topic. The gate and path do not." },
      { type: "mcq", q: "Which is a main idea of the honeybee text?", options: ["Bees pollinate plants, which helps farmers", "Bees are small", "Honey is sticky", "Bees are yellow and black"], answer: 0, hints: ["Which one is in the text?", "It explains why bees matter.", "Pollination."], explain: "Pollination is one of the text's main ideas." },
      { type: "order", q: "Order the steps for writing a summary in your own words.", items: ["Read the whole text", "Select its main ideas", "Rewrite those ideas briefly", "Check the draft against the text"], orderLabel: "first to last", hints: ["You need a draft before checking it."], explain: "Choose important ideas, restate them and check that their meaning is still accurate." }
    ],
    reflect: R("Underlining main ideas", "Rewriting", "The example"),
    parent: "Your child practised summarising a text. Ask them to summarise a news story in three sentences.",
    teacher: "Shows selecting main ideas and rewriting them concisely in own words within a word limit (CAPS Grade 6 English Home Language: summary).",
    done: "Keep the main ideas, use your own words, and stay within the limit." },

  { ...EN, id: "e7-formal-letter", grade: 7, title: "Writing a formal letter of complaint", topic: "Writing: a formal letter",
    category: "Planning and Organisation", caps: caps(7, "Writing: transactional texts, including a formal letter of complaint with the correct format and register"),
    intention: "Today I am writing a formal letter that is clear, polite and correctly set out.", prompt: "How do you complain politely but firmly?",
    lesson: [
      { h: "The format", say: "A formal letter has two addresses: yours, then the recipient's. Then the date, a formal greeting, a subject line, the body and a formal ending.", html: chainRow(["Your address", "Recipient's address", "Date", "Dear Sir/Madam", "RE: …", "Body", "Yours faithfully"]) },
      { h: "Formal register", say: "Use polite, formal language. Don't use slang or contractions like can't. State the facts calmly.", html: P("“I am writing to complain about…” ✅ · “You guys messed up!” ❌") },
      { h: "Structure the body", say: "Paragraph one: why you are writing. Paragraph two: the facts. Paragraph three: what you would like them to do.", html: P("Reason → facts → request") }
    ],
    example: { q: "Write a subject line for a complaint about a broken school bag.", steps: ["Keep it short and specific.", "Begin with RE:", "RE: Faulty school bag bought on 3 May"] },
    questions: [
      { type: "mcq", q: "Which ending suits a formal letter that begins 'Dear Sir/Madam'?", options: ["Yours faithfully", "Love", "Cheers", "See you soon"], answer: 0, hints: ["It is formal.", "You don't know the person's name.", "Yours faithfully."], explain: "Use 'Yours faithfully' when you begin with 'Dear Sir/Madam'." },
      { type: "sort", q: "Sort these requests by tone.", items: ["Please arrange a refund.", "Give me my cash back!", "I would appreciate a reply.", "Hey, get back to me!"], bins: ["Casual", "Formal"], answer: [1, 0, 1, 0], hints: ["Look for polite phrasing suitable for a business."], explain: "Formal requests use respectful wording and avoid slang." },
      { type: "order", q: "Put the body paragraphs in order.", items: ["Why I am writing", "What happened", "What I would like you to do"], orderLabel: "first to last", hints: ["Start with the reason.", "Then the facts.", "End with your request."], explain: "Reason, facts, request." }
    ],
    reflect: R("The format chain", "Formal language", "Reason, facts, request"),
    parent: "Your child wrote a formal letter of complaint. Talk about a time a polite complaint got results.",
    teacher: "Shows formal-letter conventions, formal register and a reason–facts–request structure (CAPS Grade 7 English Home Language: transactional writing).",
    done: "Two addresses, formal greeting and subject line, reason, facts, request, 'Yours faithfully'." },

  { ...EN, id: "e8-passive", grade: 8, title: "Active and passive voice", topic: "Language structures: active and passive voice",
    category: "Flexible Thinking", caps: caps(8, "Language structures and conventions: active and passive voice"),
    intention: "Today I am changing sentences between the active and the passive voice.", prompt: "Who did it? Does the sentence tell you?",
    lesson: [
      { h: "Active voice", say: "In the active voice, the subject does the action: The learner wrote the essay.", html: P("<b>The learner</b> wrote the essay.") },
      { h: "Passive voice", say: "In the passive voice, the action is done to the subject: The essay was written by the learner. It uses a form of 'to be' and the past participle.", html: P("<b>The essay</b> was written by the learner.") },
      { h: "Why use it?", say: "The passive is useful when the doer is unknown or unimportant, as in news reports and science: The window was broken.", html: P("“The road was closed.” Who closed it isn't the point.") }
    ],
    example: { q: "Change to passive: The dog chased the cat.", steps: ["The object 'the cat' becomes the subject.", "Use 'was' plus the past participle: was chased.", "The cat was chased by the dog."] },
    questions: [
      { type: "order", q: "Build a passive sentence about our team winning.", items: ["The match", "was won", "by our team."], orderLabel: "first to last", hints: ["Start with the match."], explain: "The match → was won → by our team.." },
      { type: "sort", q: "Match the verb to its passive tense.", items: ["is cooked", "were cooked", "was cooked"], bins: ["Past", "Present"], answer: [1, 0, 0], hints: ["Check the helping verb."], explain: "is cooked → Present. were cooked → Past. was cooked → Past." },
      { type: "mcq", q: "Change to active: The song was sung by the choir.", options: ["The choir sang the song.", "The song sang the choir.", "The choir was singing.", "The song is sung."], answer: 0, hints: ["Who did the action?", "The choir.", "The choir sang the song."], explain: "The choir sang the song." },
      { type: "mcq", q: "When is the passive voice most useful?", options: ["When the doer is unknown or unimportant", "In every sentence", "Only in poems", "When you want to be informal"], answer: 0, hints: ["Think of 'The window was broken.'", "We may not know who.", "Unknown doer."], explain: "The passive is useful when the doer is unknown or not important." }
    ],
    reflect: R("Swapping subject and object", "The 'was' plus participle pattern", "The example"),
    parent: "Your child practised the active and passive voice. Spot passive sentences in a newspaper together.",
    teacher: "Shows transforming sentences between active and passive voice and explaining the passive's purpose (CAPS Grade 8 English Home Language).",
    done: "Active: the subject acts. Passive: the subject is acted on, with 'was' plus the past participle." },

  { ...EN, id: "e9-review", grade: 9, title: "Writing a review", topic: "Writing: a review",
    category: "Communication", caps: caps(9, "Writing: transactional and creative texts, including a review of a book, film or performance"),
    intention: "Today I am writing a review that gives an opinion with reasons.", prompt: "What was the last film or book you'd recommend, and why?",
    lesson: [
      { h: "What a review does", say: "A review tells readers what something is about and whether it is worth their time. It gives an opinion backed by reasons and examples.", html: chainRow(["Introduce it", "Brief summary", "Strengths and weaknesses", "Recommendation"]) },
      { h: "No spoilers", say: "Give enough of the story to interest readers, but don't give away the ending.", html: P("Summarise the set-up, not the ending.") },
      { h: "Support your opinion", say: "Don't just say a film was good. Say why: the acting, the story, the music, the message. Give a specific example.", html: TXT("Extract from a review", "<p>“<i>Rain on Tin Roofs</i> is a gentle, funny film about a family in the Karoo. The grandmother steals every scene with her dry humour, though the middle drags a little. Watch it with your family.”</p>") }
    ],
    example: { q: "Turn 'The book was boring' into a supported opinion.", steps: ["Say what was weak.", "Give a reason or example.", "“The book's slow opening, with three chapters of description, may lose some readers.”"] },
    questions: [
      { type: "sort", q: "Separate judgements from evidence.", items: ["Three scenes repeat the same dialogue.", "The middle drags.", "The ending is brilliant."], bins: ["Judgement", "Evidence"], answer: [1, 0, 0], hints: ["Which detail can another viewer check?"], explain: "Three scenes repeat the same dialogue. → Evidence. The middle drags. → Judgement. The ending is brilliant. → Judgement." },
      { type: "mcq", q: "In the extract, which is a weakness of the film?", options: ["The middle drags a little", "The grandmother is funny", "It is set in the Karoo", "It is a family film"], answer: 0, hints: ["Look for a criticism.", "'though' introduces it.", "The middle drags."], explain: "'The middle drags a little' is a weakness." },
      { type: "mcq", q: "Why should a review avoid spoilers?", options: ["So readers can still enjoy the story", "Because endings are boring", "To make the review longer", "Because reviewers don't know the ending"], answer: 0, hints: ["Think of the reader.", "They haven't seen it yet.", "Keep the surprise."], explain: "Avoiding spoilers lets readers enjoy the story themselves." },
      { type: "order", q: "Put the parts of a review in order.", items: ["Introduce the title and type", "Give a brief summary", "Discuss strengths and weaknesses", "Make a recommendation"], orderLabel: "first to last", hints: ["Start by introducing it.", "Summarise before judging.", "Recommend at the end."], explain: "Introduce, summarise, evaluate, recommend." }
    ],
    reflect: R("Supporting opinions", "The structure", "The extract"),
    parent: "Your child wrote a review with a supported opinion. Ask them to review a show you watched together.",
    teacher: "Shows structuring a review and supporting evaluative judgements with reasons and examples (CAPS Grade 9 English Home Language: writing).",
    done: "Introduce, summarise without spoilers, give reasons, recommend." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "er-draw-label": w(["✏️", "Draw", "make a picture with a pencil or crayon"], ["🏷️", "Label", "a word that says what a picture is"], ["🔤", "Sound", "what a letter says"]),
    "e1-sentences": w(["📝", "Sentence", "words that tell a whole idea"], ["🔠", "Capital letter", "a big letter, like A or T"], ["⏺️", "Full stop", "the dot at the end of a sentence"]),
    "e2-recount": w(["📖", "Recount", "telling what happened, in order"], ["⏰", "Time word", "a word like first, next or then"], ["⏪", "Past tense", "words that show it already happened"]),
    "e3-invitation": w(["💌", "Invitation", "a message asking someone to come to an event"], ["📅", "Date", "the day, month and year"], ["↩️", "Reply", "an answer back"]),
    "e4-dictionary": w(["📕", "Dictionary", "a book that gives the meanings of words"], ["🔤", "Alphabetical order", "in the order of the letters A to Z"], ["🧭", "Guide words", "the first and last words on a dictionary page"]),
    "e5-friendly-letter": w(["✉️", "Letter", "a written message to someone"], ["👋", "Greeting", "the hello at the start, like Dear Thabo"], ["¶", "Paragraph", "a group of sentences about one idea"]),
    "e6-summary": w(["🗜️", "Summary", "a short version with only the main ideas"], ["⭐", "Main idea", "the most important point"], ["🔢", "Word limit", "the most words you may use"]),
    "e7-formal-letter": w(["👔", "Formal", "polite and serious, for people you don't know well"], ["😤", "Complaint", "saying something is wrong and should be fixed"], ["📌", "Subject line", "a short line saying what the letter is about"]),
    "e8-passive": w(["🏃", "Active voice", "the subject does the action"], ["📦", "Passive voice", "the action is done to the subject"], ["🧑", "Subject", "who or what the sentence is about"]),
    "e9-review": w(["⭐", "Review", "writing that says what you think of a book, film or show"], ["🙊", "Spoiler", "telling the ending before someone sees it"], ["👍", "Recommend", "say someone should try it"])
  });
}
