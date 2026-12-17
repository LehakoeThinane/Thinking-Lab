"use strict";

// ---------- CAPS Creative Arts, for the new app only. Original content. ----------
// The Creativity area was empty after early years. One lesson per phase, each shown across the phase's grades (upTo):
// Foundation (Life Skills: Creative Arts), Intermediate (Life Skills: Creative Arts), Senior (Creative Arts) and FET
// (design thinking, for any learner). Shared lessons: learners of every curriculum see them. Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const CA = { subject: "Creative Arts", domain: "Creativity and Metacognition", category: "Creativity" };
  const BIG = t => `<p style="font-size:2rem;margin:0">${t}</p>`;

  PLATFORM_UNITS.push(
  { ...CA, id: "ca-fp-rhythm", grade: 0, upTo: 3, title: "Clapping rhythms", topic: "Performing arts: beat and rhythm",
    caps: "CAPS Foundation Phase Life Skills (Creative Arts: performing arts): keep a steady beat and copy simple rhythm patterns",
    intention: "Today I am keeping a steady beat and copying a rhythm.", prompt: "Can you clap along to a song you like?",
    lesson: [
      { h: "The beat", say: "The beat is the steady pulse in music, like a heartbeat. It stays the same speed. Tap your knee in time: one, two, three, four.", html: BIG("👏 👏 👏 👏") },
      { h: "Rhythm", say: "A rhythm is a pattern of long and short sounds. Clap: long, long, short-short, long.", html: BIG("👏 — 👏 — 👏👏 👏") },
      { h: "Echo it", say: "Listen to a rhythm, then clap it back exactly. That's called an echo.", html: P("Listen → clap it back") }
    ],
    example: { q: "Clap 'Ma-ma, Ba-ba, Nkuku!' What is the rhythm?", steps: ["Say it slowly.", "Each syllable is a clap.", "Ma-ma (2), Ba-ba (2), Nku-ku (2): six claps."] },
    questions: [
      { type: "mcq", q: "What is the beat?", options: ["A steady pulse that stays the same speed", "A loud noise", "A song's words", "A drum"], answer: 0, hints: ["Like a heartbeat.", "It doesn't speed up or slow down.", "Steady pulse."], explain: "The beat is a steady pulse, like a heartbeat." },
      { type: "order", q: "Clap the words. Start with the fewest claps.", items: ["Drum", "Music", "Banana"], orderLabel: "first to last", hints: ["Say one part for each clap."], explain: "Drum has one clap, music two and banana three." },
      { type: "order", q: "Echo this rhythm. Tap, clap, tap.", items: ["Tap", "Clap", "Tap"], orderLabel: "first to last", hints: ["Listen for the sound in the middle."], explain: "An echo copies the rhythm exactly." }
    ],
    reflect: R("Tapping the beat", "Clapping syllables", "Echoing"),
    parent: "Your child kept a steady beat and copied rhythms. Clap the syllables in family members' names together.",
    teacher: "Shows keeping a steady beat and echoing simple rhythm patterns (CAPS Foundation Phase Life Skills: Creative Arts, performing arts).",
    done: "The beat stays steady; the rhythm is the pattern you clap." },

  { ...CA, id: "ca-ip-colour", grade: 4, upTo: 6, title: "Colour and mood", topic: "Visual arts: the colour wheel and mood",
    caps: "CAPS Intermediate Phase Life Skills (Creative Arts: visual arts): elements of art, including the colour wheel and warm and cool colours",
    intention: "Today I am using warm and cool colours to create a mood.", prompt: "What colour would you paint a calm, sleepy picture?",
    lesson: [
      { h: "The colour wheel", say: "The primary colours are red, yellow and blue. Mix two primaries to make a secondary colour: red and yellow make orange, yellow and blue make green, blue and red make purple.", html: BIG("🔴🟡🔵 → 🟠🟢🟣") },
      { h: "Warm and cool", say: "Warm colours like red, orange and yellow feel energetic or hot. Cool colours like blue, green and purple feel calm or cold.", html: chainRow(["Warm: red, orange, yellow", "Cool: blue, green, purple"]) },
      { h: "Mood", say: "Artists choose colours to create a mood. A sunset in orange and red feels warm; a night sea in blues feels calm.", html: P("Colour choice → mood") }
    ],
    example: { q: "You want a picture to feel exciting. Which colours?", steps: ["Exciting means energetic.", "Warm colours feel energetic.", "Use reds, oranges and yellows."] },
    questions: [
      { type: "sort", q: "Match each pair of paints to the colour it makes.", items: ["Red and yellow", "Blue and yellow", "Red and blue"], bins: ["Green", "Purple", "Orange"], answer: [2, 0, 1], hints: ["Think about mixing yellow into blue paint."], explain: "Red and yellow make orange, blue and yellow make green, and red and blue make purple." },
      { type: "sort", q: "Sort these colours.", items: ["Red", "Blue", "Orange", "Green"], bins: ["Warm", "Cool"], answer: [0, 1, 0, 1], hints: ["Warm colours remind you of fire.", "Cool colours remind you of water.", "Red and orange are warm."], explain: "Red and orange are warm; blue and green are cool." },
      { type: "mcq", q: "Which colours would best show a calm, peaceful scene?", options: ["Cool blues and greens", "Bright reds and oranges", "Black only", "Neon pink"], answer: 0, hints: ["Calm colours are cool.", "Think of water.", "Blues and greens."], explain: "Cool colours like blue and green feel calm." }
    ],
    reflect: R("The colour wheel", "Warm and cool", "Thinking about mood"),
    parent: "Your child learned how warm and cool colours create mood. Make a picture together that feels calm, then one that feels exciting.",
    teacher: "Shows mixing secondary colours and choosing warm or cool colours to communicate mood (CAPS Intermediate Phase Life Skills: Creative Arts, visual arts).",
    done: "Warm colours feel lively; cool colours feel calm." },

  { ...CA, id: "ca-sp-drama", grade: 7, upTo: 9, title: "Building a character in drama", topic: "Dramatic arts: creating a character",
    caps: "CAPS Senior Phase Creative Arts (Dramatic arts): use voice, body and space to create and sustain a character",
    intention: "Today I am using voice, body and space to create a believable character.", prompt: "How can you tell someone is nervous without them saying so?",
    lesson: [
      { h: "Three tools", say: "Actors use voice, body and space. Voice: pitch, pace and volume. Body: posture, gestures and facial expression. Space: where you stand and how close you are to others.", html: chainRow(["Voice", "Body", "Space"]) },
      { h: "Making choices", say: "A nervous character might speak quickly and quietly, fiddle with their hands and stand at the edge of the stage.", html: P("Nervous: fast, quiet voice · fidgeting hands · far from others") },
      { h: "Sustaining it", say: "Stay in character the whole time, even when you aren't speaking. Your character still reacts and listens.", html: P("Stay in role, even in silence.") }
    ],
    example: { q: "How could you show a confident leader?", steps: ["Voice: steady, clear and fairly loud.", "Body: upright posture, open gestures, eye contact.", "Space: centre stage, comfortable near others."] },
    questions: [
      { type: "sort", q: "Sort the actor’s choices.", items: ["Whisper", "Stand tall", "Speak slowly", "Fold arms"], bins: ["Body", "Voice"], answer: [1, 0, 1, 0], hints: ["Could you hear it with your eyes closed?"], explain: "Pace and volume shape the voice. Posture and gesture use the body." },
      { type: "sort", q: "Sort these choices for a frightened character.", items: ["Trembling hands", "A shaky, high voice", "Backing away from others", "Hunched shoulders"], bins: ["Body", "Voice", "Space"], answer: [0, 1, 2, 0], hints: ["Hands and shoulders are body.", "Shaky voice is voice.", "Backing away is about space."], explain: "Trembling hands and hunched shoulders are body; the shaky voice is voice; backing away uses space." },
      { type: "mcq", q: "Why should an actor stay in character when not speaking?", options: ["The audience still sees and believes the character", "To rest", "It doesn't matter", "To remember lines"], answer: 0, hints: ["The audience is always watching.", "Reactions show character.", "Believability."], explain: "The audience still watches, so reactions keep the character believable." }
    ],
    reflect: R("Voice, body, space", "The example", "Staying in role"),
    parent: "Your child explored how actors use voice, body and space. Play a guessing game: act a feeling without words.",
    teacher: "Shows making and sustaining character choices using voice, body and space (CAPS Senior Phase Creative Arts: dramatic arts).",
    done: "Use voice, body and space, and stay in character." },

  { ...CA, id: "ca-fet-design", grade: 10, upTo: 12, title: "Design thinking", topic: "Design: from a brief to a prototype",
    caps: "Creative skills for Grades 10 to 12 (supports CAPS Design, Visual Arts and Life Orientation): the design-thinking process from a brief to a tested prototype",
    intention: "Today I am using design thinking to solve a real problem creatively.", prompt: "What everyday problem at school would you redesign?",
    lesson: [
      { h: "The process", say: "Design thinking has five stages: empathise with the users, define the problem, ideate many ideas, prototype one quickly, and test it with users.", html: chainRow(["Empathise", "Define", "Ideate", "Prototype", "Test"]) },
      { h: "A brief", say: "A design brief states the problem, the users and the limits. Example: design a way for learners to carry water bottles without spills, costing under R20.", html: P("Problem · users · constraints") },
      { h: "Many ideas first", say: "In the ideate stage, aim for many ideas before judging any. Wild ideas can lead to practical ones.", html: P("Quantity first, then choose.") }
    ],
    example: { q: "Learners complain that the library is too noisy. Start design thinking.", steps: ["Empathise: interview learners and the librarian.", "Define: 'Learners who want to study can't find a quiet space at lunch.'", "Ideate: zones, sound panels, a booking system, headphones…"] },
    questions: [
      { type: "order", q: "Put the design-thinking stages in order.", items: ["Empathise", "Define", "Ideate", "Prototype", "Test"], orderLabel: "first to last", hints: ["Start with the users.", "Ideas come after the problem is defined.", "Test comes last."], explain: "Empathise, define, ideate, prototype, test." },
      { type: "order", q: "Order a design project.", items: ["Interview users", "Define the brief from interviews", "Build a prototype", "Test with users"], orderLabel: "first to last", hints: ["Learn what users need first."], explain: "Interview users → Define the brief from interviews → Build a prototype → Test with users." },
      { type: "mcq", q: "Which is a constraint in a design brief?", options: ["It must cost under R20", "Learners are thirsty", "Water bottles exist", "Design is fun"], answer: 0, hints: ["A constraint is a limit.", "Money is a common limit.", "Under R20."], explain: "A budget limit is a constraint." },
      { type: "mcq", q: "What is a prototype?", options: ["A quick, rough model to test an idea", "The final product", "A written report", "A complaint"], answer: 0, hints: ["It comes before the final version.", "It's for testing.", "A quick model."], explain: "A prototype is a quick model made to test an idea with users." }
    ],
    reflect: R("The five stages", "The brief", "The library example"),
    parent: "Your child learned design thinking. Pick a small problem at home and brainstorm ten ideas together.",
    teacher: "Shows applying the design-thinking process to a brief, including constraints and prototyping (creative skills supporting CAPS Design, Visual Arts and LO).",
    done: "Empathise, define, ideate, prototype, test." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "ca-fp-rhythm": w(["💓", "Beat", "a steady pulse, like a heartbeat"], ["👏", "Rhythm", "a pattern of long and short sounds"], ["🔁", "Echo", "copy exactly what you hear"]),
    "ca-ip-colour": w(["🎨", "Primary colour", "red, yellow or blue: colours you can't mix"], ["🔥", "Warm colour", "red, orange or yellow"], ["❄️", "Cool colour", "blue, green or purple"]),
    "ca-sp-drama": w(["🎭", "Character", "a person an actor plays"], ["🙆", "Posture", "the way you hold your body"], ["🗣️", "Pitch", "how high or low a voice sounds"]),
    "ca-fet-design": w(["📋", "Design brief", "a short description of the problem, users and limits"], ["🧱", "Constraint", "a limit, like cost or size"], ["🛠️", "Prototype", "a quick model to test an idea"])
  });
}
