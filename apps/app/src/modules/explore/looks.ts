import type { Learner } from "@tl/data";
import type { ExploreLook } from "@tl/ui";

// The four Explore looks. A look changes only presentation: styles (explore.css), decorative pictures (ExploreArt) and the
// wording below. It never changes which activities appear, their order, levels, difficulty or how a learner takes part.
// The learner's own choice in My way comes first; "auto" (the default) matches their age group. A chosen look is kept as
// it is: it never resets when the learner's age group or other settings change.
// Wording: drafts approved for implementation on 3 December 2026; domain names and framework wording are never changed here.
export type Look = Exclude<ExploreLook, "auto">;
export const LOOKS: Look[] = ["playful", "adventure", "modern", "mature"];
const BY_AGE: Record<Learner["cohort"], Look> = { early: "playful", child: "adventure", teen: "modern", adult: "mature" };
export const lookFor = (chosen: ExploreLook | undefined, cohort: Learner["cohort"]): Look => (!chosen || chosen === "auto" ? BY_AGE[cohort] : chosen);

export interface Words {
  title: string; prompt: string; more: (domain: string) => string; about: (domain: string) => string; source: string; close: string;
  back: string; games: string; lessons: string; showMore: (n: number) => string; showFewer: string; jump: string; others: string;
  alsoUses: string; noLessons: string; waiting: string; readAloud: string; home: string;
}
const SHARED = {
  about: (d: string) => `About ${d}`, source: "These words come from the 2to.iQ Learning Framework.", close: "Close", showFewer: "Show fewer",
  waiting: "Some lessons are waiting until a level is chosen.", readAloud: "Read it to me", home: "Home"
};
export const WORDS: Record<Look, Words> = {
  playful: { ...SHARED, title: "Let's explore!", prompt: "Which one shall we try?", more: d => `More about ${d}`, back: "Back to explore", games: "Games to play", lessons: "Lessons",
    showMore: n => `Show more (${n})`, jump: "Go to a subject", others: "Try another one", alsoUses: "These games use this kind of thinking too.", noLessons: "The games here are a good place to start." },
  adventure: { ...SHARED, title: "Choose your adventure", prompt: "Where will your thinking take you today?", more: d => `More about ${d}`, back: "Back to Explore", games: "Thinking Lab games", lessons: "Lessons at your levels",
    showMore: n => `Show all ${n}`, jump: "Jump to a subject", others: "Other ways of thinking", alsoUses: "Also uses this kind of thinking", noLessons: "The games here are a great way to explore this kind of thinking." },
  modern: { ...SHARED, title: "Explore", prompt: "Pick a way of thinking.", more: d => `About ${d}`, back: "Back to Explore", games: "Games", lessons: "Lessons at your levels",
    showMore: n => `Show all (${n})`, jump: "Jump to a subject", others: "Connected areas", alsoUses: "These activities also involve this way of thinking.", noLessons: "Start with the games here." },
  mature: { ...SHARED, title: "Explore", prompt: "Choose an area to work in.", more: d => `About ${d}`, back: "Back to all areas", games: "Thinking Lab games", lessons: "Lessons at your levels",
    showMore: n => `Show all (${n})`, jump: "Go to subject", others: "Related areas", alsoUses: "These activities also involve this area.", noLessons: "You can explore this area through these games." }
};
