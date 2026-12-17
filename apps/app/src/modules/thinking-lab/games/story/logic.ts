// Story Weaver (Communication and Expression), ported from js/activities/story.js.
// The learner builds a picture story: who, where, the problem, then a beginning, middle and end, each with a feeling.
// There is no right answer.
export interface Place { id: string; label: string; at: string; sky: string; ground: string }
export interface Problem { label: string; pic: string; line: string; steps: [string, string][][] }
export interface Page { event?: [string, string]; feeling?: string; words?: string; pic?: string }
export interface Story { who?: string; whoName: string; where?: string; problem?: string; pages: Page[]; other?: { name: string; feel: string }; lesson?: number; title?: string }

export const SW_WHO: [string, string, string][] = [["me", "Me", "me"], ["gogo", "Gogo, a wise grandmother", "gogo"], ["tortoise", "Tumi the tortoise", "tortoise"], ["robot", "Bolt the robot", "robot"]];
export const SW_WHERE: Place[] = [
  { id: "river", label: "By the river", at: "by the river", sky: "var(--sky)", ground: "var(--ok-soft)" },
  { id: "market", label: "At the market", at: "at the busy market", sky: "var(--gold-soft)", ground: "var(--brand-soft)" },
  { id: "school", label: "At school", at: "at school", sky: "var(--sky)", ground: "var(--brand-soft)" },
  { id: "moon", label: "On the Moon", at: "on the Moon", sky: "var(--ink)", ground: "var(--line)" },
  { id: "night", label: "In the village at night", at: "in the village one night", sky: "var(--shape-c)", ground: "var(--brand-soft)" }
];
export const SW_PROBLEMS: Record<string, Problem> = {
  lost: { label: "Something is lost", pic: "search", line: "Something precious was lost.", steps: [
    [["key", "{who} looked everywhere for the lost key."], ["hat", "{who} asked everyone, \"Have you seen my hat?\""], ["tracks", "{who} found strange footprints."]],
    [["crumbs", "{who} followed a trail of crumbs."], ["climb", "{who} climbed up high to look."], ["map", "{who} drew a map of every place it could be."]],
    [["basket", "It was hiding in a basket all along!"], ["goat", "A goat had it, and gave it back."], ["gift", "{who} found it, and something even better."]]] },
  storm: { label: "A storm is coming", pic: "storm", line: "A big storm was coming.", steps: [
    [["clouds", "Dark clouds rolled in over the hills."], ["wind", "The wind began to whistle."], ["rooster", "The animals ran to hide."]],
    [["box", "{who} helped everyone carry things inside."], ["rope", "{who} tied down the roof with rope."], ["lamp", "{who} lit a lamp so no one was scared."]],
    [["rainbow", "The storm passed and a rainbow came out."], ["house", "Everyone was safe and dry."], ["splash", "They danced in the puddles together."]]] },
  sad: { label: "A friend is sad", pic: "heart", line: "A friend was feeling very sad.", steps: [
    [["chair", "{who}'s friend sat alone, looking down."], ["tear", "{who} heard someone crying."], ["ball", "A friend had lost a game and felt bad."]],
    [["ear", "{who} sat down and listened."], ["apple", "{who} shared a snack."], ["puppet", "{who} made a funny face."]],
    [["me", "The friend smiled again."], ["friends", "They played together all afternoon."], ["letter", "The friend said, \"Thank you for noticing me.\""]]] },
  broken: { label: "Something is broken", pic: "wrench", line: "Something important was broken.", steps: [
    [["tap", "The water tap stopped working."], ["bike", "The bicycle chain was broken."], ["radio", "The radio went quiet."]],
    [["search", "{who} looked closely to see what was wrong."], ["neighbour", "{who} asked a clever neighbour for help."], ["bulb", "{who} tried three different ideas."]],
    [["sparkle", "It worked better than ever!"], ["gears", "It was fixed, and {who} learned how it works."], ["tools", "They made something new from the parts."]]] }
};
export const SW_FEEL = ["happy", "worried", "surprised", "brave", "sad", "calm"] as const;
export const SW_STAGES = ["The beginning", "The middle", "The end"];
export const SW_LESSONS = ["Asking for help works", "Keep trying, even when it's hard", "Friends make things better", "Look closely before you decide"];

export const fillWho = (t: string, name: string) => t.replace(/\{who\}/g, name);
/** The words on one page of the finished storybook. */
export function pageLines(st: Story, i: number): string[] {
  const p = st.pages[i]!, w = SW_WHERE.find(x => x.id === st.where)!, feel = p.feeling ? SW_FEEL.find(f => f === p.feeling) : undefined;
  const out: string[] = [];
  if (i === 0) out.push(`Once upon a time, ${st.whoName} was ${w.at}.`, SW_PROBLEMS[st.problem!]!.line);
  if (p.event) out.push(fillWho(p.event[1], st.whoName));
  if (feel) out.push(`${st.whoName} felt ${feel}.`);
  if (p.words) out.push(p.words);
  if (i === 2 && st.other) out.push(`${st.other.name} felt ${st.other.feel} too.`);
  if (i === 2 && st.lesson != null) out.push(`The lesson: ${SW_LESSONS[st.lesson]!.toLowerCase()}.`);
  if (i === 2) out.push("The end.");
  return out;
}
