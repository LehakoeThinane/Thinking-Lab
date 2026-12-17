import { ACTIVITY_META, finish, type ActivityDetail, type ActivitySummary, type ResponseMode } from "@tl/content";
import { GAME_LIST, THINK, type GameId } from "./catalogue";

// The Thinking Lab games as activity records (@tl/content), so they sit beside lessons in the learning domains.
// What the learner does and what each game records come from the game brief (docs/thinking-lab-games.md).
// Ways of responding: `modes` are those the brief states. Where the brief only says what the learner does ("predicts",
// "answers"), the way seen on the game's screens goes in `toConfirm`: unresolved until the brief is updated.
const BRIEF: Record<GameId, { does: string; records: string; modes: ResponseMode[]; toConfirm?: ResponseMode[]; basis: string }> = {
  light: { does: "Places and tilts mirrors so one beam of sunlight reaches every hut, then shines the light to test.", records: "Mirrors placed before the first test (planning) compared with tests needed (trying and adjusting).",
    modes: ["arranging"], basis: "Brief: places and tilts mirrors." },
  literal: { does: "Orders instruction cards for Bolt, who does exactly what they say. Wrong orders go wrong in funny ways, and the learner debugs.", records: "Runs needed, whether they fix one step or start again, extra steps added.",
    modes: ["arranging"], basis: "Brief: orders instruction cards." },
  rule: { does: "Builds objects (shape, pattern, size) and tests them in a machine to find its hidden rule, then proves it by predicting.", records: "Number of tests; fair tests (one change at a time); whether a wrong guess sends them back to gather evidence.",
    modes: ["building"], toConfirm: ["choosing"], basis: "Brief: builds objects. Predicting: the brief does not say how; the game offers choices (to confirm)." },
  veld: { does: "Predicts what happens when rain or animals change in a living veld, watches the seasons, then runs their own experiments.", records: "Predictions one or two steps away in the food chain; in the experiment, runs and one-change-at-a-time runs.",
    modes: [], toConfirm: ["choosing"], basis: "The brief does not say how predictions and experiments are made; the game offers choices (to confirm)." },
  story: { does: "Builds a picture story, names feelings, and adds their own words by typing, drawing or speaking. It ends as a storybook that reads itself.", records: "Preferred way of expressing (choosing, typing, drawing, speaking), feelings named, and for older learners, another character's point of view. No right answer.",
    modes: ["choosing", "writing", "drawing", "speaking"], basis: "Brief: choosing, typing, drawing or speaking. Speaking needs a device that supports it, and the family's permission." },
  describe: { does: "Chooses clues so Bolt can find their creature among look-alikes, then follows Bolt's clues.", records: "Clues used compared with the fewest needed (precision), clues that didn't fit, and listening accuracy.",
    modes: ["choosing"], basis: "Brief: chooses clues. Following Bolt's clues: the brief does not say how; the game offers choices (to confirm)." },
  invent: { does: "Designs a way to get water from the river to the garden, tests it, meets a new constraint, then names and judges the invention.", records: "Tests, revisions after a failed test, different designs tried, and how they judge their own work.",
    modes: ["building"], toConfirm: ["choosing", "writing"], basis: "Brief: designs. Naming and judging: the brief does not say how; the game offers a choice of names or typing one, and choices for judging (to confirm)." },
  sure: { does: "Answers puzzles and optical illusions, says how sure they are before seeing the answer, and ends with their own Sure-o-meter.", records: "How well confidence matches being right, and the response when certainty turns out wrong (the illusions).",
    modes: [], toConfirm: ["choosing"], basis: "The brief does not say how answers and confidence are given; the game offers choices (to confirm)." }
};
/** Why each game lists its ways of responding: the brief's words, or the game's screens where the brief is silent. */
export const RESPONSE_BASIS: Record<GameId, string> = Object.fromEntries(Object.entries(BRIEF).map(([k, v]) => [k, v.basis])) as Record<GameId, string>;

const summary = (id: GameId): ActivitySummary => {
  const g = GAME_LIST.find(x => x.id === id)!, meta = ACTIVITY_META[id] ?? {};
  return { id, kind: "game", title: g.name, description: g.purpose, primaryDomain: g.domainId, secondaryDomains: meta.secondaryDomains ?? [], levels: null };
};

/** Every game's full record. The ID is the game's own ID, the same one its saved attempts carry. */
export const GAME_ACTIVITIES: ActivityDetail[] = GAME_LIST.map(g => {
  const b = BRIEF[g.id], meta = ACTIVITY_META[g.id] ?? {};
  return finish({
    ...summary(g.id),
    learningIntention: g.intention,
    instructions: [b.does, THINK[g.id]],
    ageSuitability: { reviewedBands: meta.ageBandsReviewed ?? [], note: "Suitability for each age band has not been reviewed. The version played (easier start or more of a challenge) is set by the adults who know the learner, or chosen by the learner; age only sets the wording." },
    responseModes: b.modes,
    responseModesToConfirm: b.toConfirm ?? [],
    supports: ["Hints", "Move on whenever you like", "Nothing is timed", "An easier start or more of a challenge, set by an adult or chosen by the learner"],
    reflection: { question: null, ways: ["choosing", "drawing"] },
    feedback: "A closing message that names what the learner did, not only whether it was right.",
    observations: [b.records, g.teacher],
    adaptation: { rules: "none implemented yet", note: "No automatic adaptation rules have been built or validated for games yet. This does not mean a game is unsuitable for learners who need different support: the game's own supports and the platform's supports still apply." },
    outputs: "One record for each round: shown without support, with support, not yet shown, or idea shared; hints used; and the reflection.",
    accessibility: meta.accessibility ?? [], developmental: meta.developmental ?? [], profileContributions: meta.profileContributions ?? [], awaiting: []
  });
});
