export const diary = {
  title: "Daily diary",
  prompt: "Add what you noticed today. Skip anything you prefer to leave out.",
  sleep: "Sleep",
  eating: "Eating",
  change: ["Less than usual", "As usual", "More than usual"],
  mood: "Mood",
  feelings: "Big feelings",
  before: "What happened just before?",
  happened: "What happened?",
  helped: "What helped?",
  hard: "What was hard?",
  medicines: "Record medicines with “Given now” below. Each dose appears in the history.",
  save: "Save diary entry",
  saved: "Diary entry saved.",
  busy: "Saving…",
  skip: "Skip",
  timeline: "Health history",
  sharing: "Your diary follows the health permissions on the Sharing tab.",
  failed: "Could not save the entry. Your notes are still here."
};

export const daily = {
  attendance: "Attendance",
  date: "School day",
  present: "Present",
  absent: "Absent",
  late: "Late",
  saved: "Attendance saved.",
  export: "Download attendance CSV",
  empty: "No attendance recorded yet.",
  note: "Record an observation",
  helped: "What helped in that moment?",
  prompt: "Describe what you noticed and how the learner responded. Include any strengths or support that helped.",
  save: "Save observation",
  observed: "Observation saved.",
  sharing: "The family and people with health access can see these observations."
};

export const sorting = {
  instructions: "Tap an item, then its group. You can also drag it there.",
  complete: "All sorted.",
  undo: (item: string, group: string) => `${item}, in ${group}. Tap to take it out`
};

export const together = {
  title: "Together",
  review: "Demo for review. These pairings are awaiting clinician approval.",
  choose: "What would you like to practise today?",
  concerns: { transitions: "Changing activities", focus: "Focus", feelings: "Big feelings", screens: "Screen-off time" },
  move: "A movement break",
  activity: "An activity away from the screen",
  choice: "Do as much as feels comfortable. You can skip the movement or stop at any time.",
  flip: "Show the home activity",
  back: "Show the movement",
  finish: "Finish for now",
  done: "You can return to today’s card whenever you like.",
  again: "Return to today’s card"
};

export const signs = {
  choice: "Show South African Sign Language videos with captions",
  video: "South African Sign Language",
  dismiss: "Close signed caption",
  unavailable: "This video is unavailable. You can still read the words."
};

export const practice = {
  close: "Close",
  recent: "Recent practice",
  tried: "I tried",
  loading: "Loading…",
  unavailable: "Practice history is unavailable. You can still choose an activity.",
  plan: "Finish an activity in your plan to see it here.",
  start: (name: string) => `Start with ${name}`,
  reflection: "How did it feel? Your choices stay here until you leave this session.",
  replay: "Play again",
  feeling: (title: string) => `How I feel about ${title}`,
  more: "Show more practice",
  finding: "Finding your next step…",
  next: "My next step",
  learn: "1 · Learn",
  lab: "2 · Thinking Lab",
  game: "Try a game",
  choose: "Choose something else"
};

export const paths = {
  playful: ["My garden", "See what I tried"],
  adventure: ["My discovery garden", "Follow my trail"],
  modern: ["My unit map", "Review my practice"],
  mature: ["My skills portfolio", "Review my work"],
};

export const reflections = ["Not yet", "With help", "On my own", "I can teach it"];

export const invitation = {
    playful: "Let’s plant a seed. Pick a game to start.",
    adventure: "Your first stop is a game. Finish it to add it to your trail.",
    modern: "Complete an activity to add it to your unit map.",
    mature: "Your portfolio will show activities by skill as you practise.",
  };

export const success = { early: "You got it!", child: "Yes.", teen: "That works.", adult: "Correct." };

export const strategy = {
    mcq: "Read each choice again. Which one fits the question?",
    num: "Check the numbers and try counting or calculating again.",
    sort: "Look at one group at a time. Does each item belong there?",
    order: "Check the first item. What comes next?",
  };

export const skill = { mcq: "You found the matching choice.", num: "You found the number.", order: "You put the steps in order.", sort: "You grouped the items." };

export const early = { mcq: "Look at each choice. Which one fits?", num: "Count again, one at a time.", order: "What comes first?", sort: "Look at one group. What goes there?" };

export const STEPS = ["Learn", "Example", "Practice", "Reflect"];

export const feedback = {
  retry: "You tried again and found it.",
  slow: "Take your time. ",
  offer: "This one is tricky. What would help?",
  pick: "Choose an answer first.",
  shared: (why: string) => `You shared your choice. ${why}`
};
