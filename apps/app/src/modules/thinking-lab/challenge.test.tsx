import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import userEvent from "@testing-library/user-event";
import type { GameChallenge } from "@tl/data";
import { describe, expect, it, vi } from "vitest";
import { Exercise } from "./Exercise";
import type { GameId } from "./catalogue";
import type { LabSetup } from "./kit";

// Game difficulty never comes from age: an adult's setting decides it, or the learner chooses (or asks a grown-up).
// Wording follows the age band only, so the two combine freely.
const setupOf = (id: GameId, challenge: GameChallenge | null, olderWording: boolean, say = vi.fn()): LabSetup =>
  ({ id, challenge, learnerName: "Brave Meerkat", W: (k, g) => (olderWording ? g : k), reduceMotion: true, say });
const btn = (name: string | RegExp) => screen.getByRole("button", { name });

describe("choosing a game's challenge", () => {
  it("asks the learner when no adult has set it: three options, each with a picture, read aloud", async () => {
    const say = vi.fn();
    render(<Exercise setup={setupOf("light", null, false, say)} onSave={vi.fn()} onBack={() => {}} />);
    for (const name of ["Easier start", "More of a challenge", "Ask my grown-up"]) expect(btn(name).querySelector("img[src]")).toHaveAttribute("alt", "");
    expect(say).toHaveBeenCalledOnce();
    expect(say.mock.calls[0]![0]).toMatch(/Easier start\. More of a challenge\. Ask my grown-up\./);
    await userEvent.setup().click(btn("Easier start"));
    expect(btn("Begin")).toBeInTheDocument();
  });
  it("lets a grown-up choose for this time only, without saving anything", async () => {
    const u = userEvent.setup(), onSave = vi.fn(), setup = setupOf("light", null, false);
    render(<Exercise setup={setup} onSave={onSave} onBack={() => {}} />);
    await u.click(btn("Ask my grown-up"));
    expect(screen.getByText(/for this time only\. Settings stay as they are\./i)).toBeInTheDocument();
    await u.click(btn("Not now")); // back to the learner's own choice
    await u.click(btn("Ask my grown-up"));
    await u.click(btn("More of a challenge"));
    expect(btn("Begin")).toBeInTheDocument();
    expect(onSave).not.toHaveBeenCalled();
    expect(setup.challenge).toBeNull(); // the saved setting is untouched
  });
  it("uses respectful wording for older learners", () => {
    render(<Exercise setup={setupOf("light", null, true)} onSave={vi.fn()} onBack={() => {}} />);
    expect(btn("Ask someone to choose with me")).toBeInTheDocument();
  });
  it("skips the question when an adult has set the challenge", () => {
    render(<Exercise setup={setupOf("light", "challenging", false)} onSave={vi.fn()} onBack={() => {}} />);
    expect(btn("Begin")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Easier start" })).toBeNull();
  });
});

// Story Weaver adds another character's point of view in its more challenging version.
async function storyAfterPages(challenge: GameChallenge, olderWording: boolean) {
  const u = userEvent.setup();
  render(<Exercise setup={setupOf("story", challenge, olderWording)} onSave={vi.fn(async () => {})} onBack={() => {}} />);
  expect(btn(olderWording ? "Back to activities" : "Back to games")).toBeInTheDocument(); // wording from the age band
  await u.click(btn("Begin"));
  await u.click(btn(/Gogo/)); await u.click(btn(/By the river/)); await u.click(btn(/Something is lost/));
  for (let p = 0; p < 3; p++) { await u.click(screen.getAllByRole("button").find(b => b.classList.contains("choice"))!); await u.click(btn("brave")); await u.click(btn(/Next page|Finish my story/)); }
  return screen.getByRole("heading", { level: 2 }).textContent;
}
describe("wording and difficulty are independent", () => {
  it("gives an older learner the easier version with grown-up wording", async () => {
    expect(await storyAfterPages("gentler", true)).toBe("Give your story a title");
  });
  it("gives a younger learner the more challenging version with child-friendly wording", async () => {
    expect(await storyAfterPages("challenging", false)).toBe("Someone else was there too");
  });
});

describe("the challenge screens are accessible", () => {
  const problems = async () => (await axe.run(document.body, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false } } }))
    .violations.map(v => `${v.id}: ${v.help}`);
  it("passes the automated checks on both screens, and every option is a real button", async () => {
    render(<Exercise setup={setupOf("veld", null, false)} onSave={vi.fn()} onBack={() => {}} />);
    expect(await problems()).toEqual([]);
    expect(screen.getAllByRole("button").filter(b => b.classList.contains("choice"))).toHaveLength(3); // switch scanning and resting the pointer use real buttons
    await userEvent.setup().click(btn("Ask my grown-up"));
    expect(await problems()).toEqual([]);
  });
});

// Opened from an Explore domain page, every return button names that domain; opened from Thinking Lab, nothing changes.
describe("returning from a game", () => {
  it("names the Explore domain on the challenge choice, the first screen and the last", async () => {
    const u = userEvent.setup(), onBack = vi.fn();
    render(<Exercise setup={setupOf("story", null, false)} onSave={vi.fn(async () => {})} onBack={onBack} backTo="Communication & Expression" />);
    expect(btn("Back to Communication & Expression")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Back to games" })).toBeNull();
    await u.click(btn("Easier start"));
    await u.click(btn("Back to Communication & Expression"));
    expect(onBack).toHaveBeenCalledOnce();
    await u.click(btn("Begin"));
    await u.click(btn(/Gogo/)); await u.click(btn(/By the river/)); await u.click(btn(/Something is lost/));
    for (let p = 0; p < 3; p++) { await u.click(screen.getAllByRole("button").find(b => b.classList.contains("choice"))!); await u.click(btn("brave")); await u.click(btn(/Next page|Finish my story/)); }
    await u.click(btn("Gogo Saves the Day")); // the title
    for (const next of ["Next page", "Next page", "I love my story"]) await u.click(await screen.findByRole("button", { name: next })); // the storybook
    await u.click(screen.getAllByRole("button").find(b => b.classList.contains("choice"))!); // think back
    expect(await screen.findByRole("button", { name: "Back to Communication & Expression" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Choose another/ })).toBeNull();
  });
  it("keeps the usual wording when opened from Thinking Lab", () => {
    render(<Exercise setup={setupOf("story", null, true)} onSave={vi.fn()} onBack={() => {}} />);
    expect(btn("Back to activities")).toBeInTheDocument();
  });
});
