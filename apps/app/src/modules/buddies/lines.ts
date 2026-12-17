// What Pholo and Hlompho say on each page. Pholo is the guide, explaining what a page is for. Hlompho is a friend the
// learner's own age who chats, cheers and suggests things to try. Every line is written here in advance (nothing is
// generated), short, and plain. Adults meet Pholo only, as a guide to the page.
import type { Learner } from "@tl/data";

export type Cohort = Learner["cohort"];
export type Place =
  | "front" | "adult-sign-in" | "register" | "who" | "password"
  | "feeling" | "break" | "help" | "home" | "learn" | "lab" | "game" | "lesson" | "explore" | "domain" | "myway" | "avatar"
  | "parent-home" | "learner-page" | "handover";

/** Pholo's explanation: a short line, and a little more if the person asks. */
export interface Guide { say: string; more: string }
/** Hlompho's line in each age group's voice, and the suggestion when asked "What should I try?". */
export interface Buddy { hi: Record<Cohort, string>; tip: Record<Cohort, string> }

const same = (s: string): Record<Cohort, string> => ({ early: s, child: s, teen: s, adult: s });

export const GUIDE: Record<Place, Guide> = {
  "front": { say: "Hi, I'm Pholo! Choose who you are to get started.", more: "Parents, guardians, teachers and therapists sign in with their email. Learners tap “I'm a learner” and use their picture password." },
  "adult-sign-in": { say: "Sign in with your email address.", more: "Use your password, or ask for a sign-in link by email. If you're new, the app helps you register." },
  "register": { say: "Tell us a little about you to set up your account.", more: "Your details stay private. You choose later what to share, and with whom." },
  "who": { say: "Find your name and tap it.", more: "Next you'll tap your three secret pictures. If your name isn't here, ask your grown-up to set you up." },
  "password": { say: "Tap your three secret pictures, in order.", more: "If you forget your pictures, that's okay. Ask your grown-up to show you again." },
  "feeling": { say: "Tell me how you feel today. There's no wrong answer.", more: "How you feel only changes today's visit. It isn't saved anywhere." },
  "break": { say: "This is your calm space. Breathe slowly with the circle.", more: "Stay as long as you like. Carry on when you feel ready." },
  "help": { say: "You can ask a grown-up for help here.", more: "Asking for help is a smart thing to do. Everyone needs help sometimes." },
  "home": { say: "This is your own space. Choose what to do.", more: "Learn has lessons. Thinking Lab has thinking games. Explore lets you pick a thinking adventure. My way changes how things look and sound." },
  "learn": { say: "Pick a lesson to start.", more: "The lessons are at your own level. You can go back any time." },
  "lab": { say: "These are thinking games. Pick one to play.", more: "Each game trains a different kind of thinking. Mistakes are part of learning." },
  "game": { say: "Have a go! Take your time.", more: "If it feels hard, that means your brain is growing. You can stop and come back later." },
  "lesson": { say: "Take your time with each question.", more: "If you get stuck, ask for a hint. Hints are there to help, not to catch you out." },
  "explore": { say: "Choose a thinking adventure.", more: "There are four kinds of thinking. Tap the small i button on each one to find out what it's about." },
  "domain": { say: "Here are games and lessons for this kind of thinking.", more: "Pick anything that looks fun. You can come back and choose something else." },
  "myway": { say: "Change how the app looks and sounds for you.", more: "Bigger text, calm colours, reading aloud and more. You can also hide Hlompho and me here." },
  "avatar": { say: "Make a character that looks the way you like.", more: "Your character shows on your home page. You can change it any time." },
  "parent-home": { say: "Here are the children you look after.", more: "“Hand over” lets your child into their own space on this device with their picture password. “Open” shows their progress and settings." },
  "learner-page": { say: "This is your child's page: progress, settings and who can see what.", more: "Set lesson levels, game difficulty and sharing here. Age never decides a learner's level: you do." },
  "handover": { say: "Pass the device to your child when you're ready.", more: "They'll sign in with their picture password. You'll need to sign in again afterwards." },
};

export const BUDDY: Partial<Record<Place, Buddy>> = {
  "who": { hi: { early: "Hi! Can you find your name?", child: "Hey! Find your name and tap it.", teen: "Hey. Tap your name to get in.", adult: "Hi. Tap your name to sign in." },
    tip: same("Your name is the one your grown-up chose for you.") },
  "password": { hi: { early: "Do you remember your pictures?", child: "I always say my pictures in my head first.", teen: "Pro tip: picture them in order first.", adult: "Take your time with your pictures." },
    tip: same("Tap them one at a time, in the same order every time.") },
  "feeling": { hi: { early: "I feel happy today! How about you?", child: "Some days I feel great, some days not. Both are okay.", teen: "However you feel today is fine.", adult: "Checking in with yourself helps. No wrong answers." },
    tip: same("Pick the one that feels closest. It's just for today.") },
  "home": { hi: { early: "Yay, you're here! Let's play!", child: "Welcome back! What do you feel like doing?", teen: "What are we doing today?", adult: "Good to see you. What's the plan today?" },
    tip: { early: "Try Explore! You can pick an adventure.", child: "Try Explore and pick an adventure. I like Logical & Analytical!", teen: "Try a Thinking Lab game. They're quick and they get you thinking.", adult: "Make a plan first. It helps me stay on track." } },
  "learn": { hi: { early: "Lessons are fun!", child: "Pick one that sounds interesting.", teen: "Start with something you're curious about.", adult: "Pick one and give it ten focused minutes." },
    tip: same("Start with the first one in the list if you can't choose.") },
  "lab": { hi: { early: "Games! Which one?", child: "These games make my brain feel strong.", teen: "These are actually good. Try one.", adult: "Good for warming up your thinking." },
    tip: same("Try a new game today. You might like it.") },
  "game": { hi: { early: "You can do it!", child: "Keep going, you've got this!", teen: "Nice. Keep at it.", adult: "Steady pace. You've got this." },
    tip: same("If you get stuck, try a different way. That's what thinkers do.") },
  "lesson": { hi: { early: "Let's learn together!", child: "Take it one question at a time.", teen: "One question at a time.", adult: "Read each question slowly. It really helps." },
    tip: same("Ask for a hint if you need one. I do it all the time.") },
  "explore": { hi: { early: "Which adventure? So many!", child: "Choose your adventure! Where will your thinking go?", teen: "Pick a kind of thinking to explore.", adult: "Pick an area you want to grow in." },
    tip: { early: "Tap the one with the colour you like best!", child: "I like Logical & Analytical. It's full of puzzles!", teen: "Creativity & Metacognition is about how you think. It's interesting.", adult: "Inquiry & Systems is great for big-picture thinking." } },
  "domain": { hi: same("Ooh, good choice!"), tip: same("Start with a game. It's a fun way in.") },
  "break": { hi: { early: "Let's breathe slowly. In… and out.", child: "Breaks help me think better after.", teen: "Breaks are smart, not lazy.", adult: "A short pause makes the next bit easier." },
    tip: same("Breathe in while the circle grows, out while it shrinks.") },
  "help": { hi: same("Asking for help is brave."), tip: same("Tell a grown-up what's hard. They want to help.") },
  "myway": { hi: same("I like big text and reading aloud. What do you like?"), tip: same("Try calm mode if things feel busy.") },
  "avatar": { hi: { early: "Make it fun!", child: "Make it look like you, or totally different!", teen: "Make it yours.", adult: "Make it look how you want." }, tip: same("Try a few colours before you save.") },
};

/** Replies the learner can choose when talking to Hlompho, and the answers. */
export const CHAT = {
  stuck: { ask: "I'm stuck", answer: same("That happens to me too. You could take a break, or ask a grown-up for help.") },
  proud: { ask: "I did it!", answer: { early: "Yay! High five! ✋", child: "Yes! I knew you could do it!", teen: "Nice one. That's how it's done.", adult: "Well done. That's real progress." } },
  bored: { ask: "I'm bored", answer: same("Want to try something different? Explore has lots to pick from.") },
};

/** What Pholo points at while explaining a page: a CSS selector inside the page, optionally the one whose text matches,
 *  or (group) the area holding all the matches. `say` is for the first line, `more` for "Tell me more". Without a
 *  match, Pholo points at the page heading. */
export interface Target { sel: string; text?: RegExp; group?: boolean }
export const POINT: Partial<Record<Place, { say?: Target; more?: Target }>> = {
  "front": { say: { sel: "main h2", group: true }, more: { sel: "main button", text: /^I'm a learner$/ } },
  "adult-sign-in": { say: { sel: "main input[type=email]" }, more: { sel: "main button", text: /link/i } },
  "register": { say: { sel: "main input" } },
  "who": { say: { sel: "main .tl-row button:not(.tl-btn--quiet)", group: true } },
  "password": { say: { sel: "main [role=group]" } },
  "feeling": { say: { sel: "main button.choice", group: true }, more: { sel: "main button", text: /^Skip$/ } },
  "home": { say: { sel: "main button", text: /^(Learn|Thinking Lab|Explore)$/, group: true }, more: { sel: "main button", text: /My way$/ } },
  "lab": { say: { sel: "main button.tile", group: true } },
  "explore": { say: { sel: "main .ex-domains" }, more: { sel: "main .ex-info" } },
  "myway": { more: { sel: "main label", text: /Pholo and Hlompho/ } },
  "parent-home": { say: { sel: "main .tl-cards" }, more: { sel: "main button", text: /Hand over to/ } },
  "learner-page": { say: { sel: "main [role=tablist]" }, more: { sel: "main [role=tab]", text: /Levels/ } },
};

/** Things that happen, and how they react: who speaks, what they say, and how they move. */
export type BuddyEvent = "done" | "ready" | "back";
export const REACT: Record<BuddyEvent, { who: "pholo" | "hlompho"; say: Record<Cohort, string>; move: string }> = {
  done: { who: "hlompho", move: "cheer", say: { early: "You did it! Yay! 🎉", child: "You finished it! High five!", teen: "Done! Nice work.", adult: "Finished. Well done." } },
  ready: { who: "hlompho", move: "wave", say: { early: "Let's play!", child: "Let's go!", teen: "Let's do this.", adult: "Ready when you are." } },
  back: { who: "pholo", move: "wave", say: same("Welcome back! Carry on when you're ready.") },
};
