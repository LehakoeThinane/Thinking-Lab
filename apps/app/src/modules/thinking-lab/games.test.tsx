import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Exercise } from "./Exercise";
import { GAME_LIST, type GameId } from "./catalogue";
import type { Band, LabSetup } from "./kit";
import { LITERAL_TASKS } from "./games/literal/logic";
import { IW_LEVELS } from "./games/invent/logic";

// Every game played from Begin to the finish screen, as younger and older learners, with movement off so nothing waits.
// band picks both the version (via the challenge) and the wording here; the two are independent in the app (see below).
const runOf = (id: GameId, band: Band): LabSetup => ({ id, challenge: band === "older" ? "challenging" : "gentler", learnerName: "Brave Meerkat", W: (k, g) => (band === "older" ? g : k), reduceMotion: true, say: () => {} });
async function play(id: GameId, band: Band, steps: (u: ReturnType<typeof userEvent.setup>) => Promise<void>) {
  const user = userEvent.setup(), onSave = vi.fn(async () => {});
  render(<Exercise setup={runOf(id, band)} onSave={onSave} onBack={() => {}} />);
  await user.click(screen.getByRole("button", { name: "Begin" }));
  await steps(user);
  // Reflection: always the first choice, then the finish screen
  const reflect = await screen.findByRole("heading", { level: 2 });
  expect(reflect).toBeInTheDocument();
  await user.click(screen.getAllByRole("button").find(b => b.classList.contains("choice"))!);
  expect(await screen.findByText(/Thank you for (playing|taking part)/)).toBeInTheDocument();
  expect(onSave).toHaveBeenCalledOnce();
  return (onSave.mock.calls[0] as unknown as [{ activityId: string; status: string }[]])[0];
}
const btn = (name: string | RegExp) => screen.getByRole("button", { name });
const moveOnUntil = async (u: ReturnType<typeof userEvent.setup>, done: () => boolean) => { while (!done()) await u.click(btn(/Move on without/)); };

describe("every Thinking Lab game", () => {
  it("The Literal Robot: a correct program runs first time", async () => {
    const saved = await play("literal", "younger", async u => {
      for (const task of LITERAL_TASKS.younger) {
        for (const id of task.order) await u.click(within(document.querySelector(".lr-tray") as HTMLElement).getByRole("button", { name: task.cards.find(c => c.id === id)!.t }));
        await u.click(btn(/Run the instructions/));
        expect(await screen.findByText(/Bolt did it! Your instructions were exact./)).toBeInTheDocument();
        await u.click(btn(/Next job|Finish/));
      }
    });
    expect(saved.map(a => a.status)).toEqual(["alone", "alone"]);
  });
  it("How Sure Am I?: every answer is rated, then the Sure-o-meter", async () => {
    const saved = await play("sure", "older", async u => {
      while (!screen.queryByRole("button", { name: "Carry on" })) {
        if (screen.queryByRole("button", { name: /Next puzzle|See my Sure-o-meter/ })) { await u.click(btn(/Next puzzle|See my Sure-o-meter/)); continue; }
        await u.click(screen.getAllByRole("button").find(b => b.classList.contains("choice"))!);
        await u.click(btn("Very sure"));
      }
      expect(screen.getByRole("heading", { name: "My Sure-o-meter" })).toBeInTheDocument();
      await u.click(btn("Carry on"));
    });
    expect(saved).toHaveLength(7);
  });
  it("Veld Balance: predictions, then an open experiment", async () => {
    const saved = await play("veld", "younger", async u => {
      await u.click(btn("Let's see"));
      await u.click(btn("More"));
      expect(screen.getByText(/Start with what changed/)).toBeVisible();
      expect(screen.queryByText(/With no rain, the grass dries up/)).toBeNull();
      await u.click(btn("Fewer"));
      await u.click(btn("Next question"));
      await u.click(btn("More"));
      await u.click(btn("Make your own veld"));
      await u.click(btn("Lots of rain")); await u.click(btn(/Watch 8 seasons/));
      await u.click(btn("None")); await u.click(btn(/Watch 8 seasons/));
      await u.click(btn("I've finished exploring"));
    });
    expect(saved.map(a => a.status)).toEqual(["support", "alone", "open"]); // rain stopping means fewer; no cheetahs means more
  });
  it("Invention Workshop: the design carries over, and the learner names it", async () => {
    const saved = await play("invent", "younger", async u => {
      for (let i = 0; i < IW_LEVELS.younger.segs.length; i++) { await u.click(btn(new RegExp(`^Part ${i + 1}, over`))); await u.click(btn(/^Pipe/)); }
      await u.click(btn(/Test it/));
      expect(await screen.findByText(/Water reached the garden!/)).toBeInTheDocument();
      await u.click(btn("Next challenge"));
      await u.click(btn(/Test it/)); // the pipes still work with no buckets allowed
      await u.click(await screen.findByRole("button", { name: "Name my invention" }));
      await u.click(btn("The River Runner")); await u.click(btn("It's easy to fix"));
      await u.click(btn("That's my invention"));
    });
    expect(saved.map(a => a.status)).toEqual(["alone", "alone", "open"]);
  });
  it("Story Weaver: a whole storybook, with another point of view for older learners", async () => {
    await play("story", "older", async u => {
      await u.click(btn(/Gogo/)); await u.click(btn(/By the river/)); await u.click(btn(/Something is lost/));
      for (let p = 0; p < 3; p++) { await u.click(screen.getAllByRole("button").find(b => b.classList.contains("choice"))!); await u.click(btn("brave")); await u.click(btn(/Next page|Finish my story/)); }
      await u.click(btn(/Tumi the tortoise/)); await u.click(btn("worried")); await u.click(btn("Next"));
      await u.click(btn(/Gogo Saves the Day/));
      expect(screen.getByText("Once upon a time, Gogo was by the river.")).toBeInTheDocument();
      await u.click(btn("Next page")); await u.click(btn("Next page"));
      expect(screen.getByText("Tumi the tortoise felt worried too.")).toBeInTheDocument();
      await u.click(btn("I love my story"));
    });
  });
  it.each([["rule", "younger"], ["rule", "older"], ["describe", "younger"], ["describe", "older"], ["light", "older"]] as [GameId, Band][])("%s (%s): moving on without an answer is always possible", async (id, band) => {
    const saved = await play(id, band, u => moveOnUntil(u, () => !!document.querySelector(".choices .choice") && !screen.queryByRole("button", { name: /Move on without/ })));
    expect(saved.every(a => a.status === "notyet")).toBe(true);
  });
});

// Each game keeps the primary learning domain it had when the domains were introduced (2 December 2026).
describe("game domains", () => {
  it("keeps every game in its primary domain, with the official name read from the central list", () => {
    expect(Object.fromEntries(GAME_LIST.map(g => [g.id, g.domainId]))).toEqual({
      light: "logical-analytical", rule: "inquiry-systems", story: "communication-expression", invent: "creativity-metacognition",
      literal: "logical-analytical", veld: "inquiry-systems", describe: "communication-expression", sure: "creativity-metacognition"
    });
    expect(GAME_LIST.find(g => g.id === "veld")!.domain).toBe("Inquiry and Systems Thinking");
  });
});

describe("Still companions", () => {
  it.each(["early", "child", "teen", "adult"] as const)("casts the %s companions independently of difficulty", async companionAge => {
    const user = userEvent.setup();
    render(<Exercise setup={{ ...runOf("story", "younger"), companionAge }} onSave={vi.fn()} onBack={vi.fn()} />);
    await user.click(btn("Begin"));
    expect(btn("Pholo").querySelector("img")).toHaveAttribute("src", `/companions/pholo-${companionAge}.webp`);
    await user.click(btn("Hlompho"));
    await user.click(btn(/By the river/));
    await user.click(btn(/Something is lost/));
    expect(document.querySelector(".sw-scene .lab-actor img")).toHaveAttribute("src", `/companions/hlompho-${companionAge}-body.webp`);
    await user.click(btn(/Another question/));
    expect(btn(/First question/)).toHaveTextContent("What would your character say");
  });
  it("keeps the board while asking Pholo and counts only new hints across a replay", async () => {
    const user = userEvent.setup(), save = vi.fn(async () => {});
    render(<Exercise setup={{ ...runOf("light", "younger"), companionAge: "child" }} onSave={save} onBack={vi.fn()} />);
    await user.click(btn("Begin"));
    const square = screen.getAllByRole("button", { name: /: empty/ })[0]!;
    await user.click(square);
    await user.click(btn("How to play"));
    expect(square).toHaveAccessibleName(/mirror, tilted/);
    await user.click(btn("Undo mirror change"));
    expect(square).toHaveAccessibleName(/: empty/);
    await user.click(btn("Use a hint"));
    await user.click(btn("Another hint"));
    await user.click(btn("Hint 1"));
    expect(screen.getByText("Hint 1 of 3.")).toBeInTheDocument();
    await moveOnUntil(user, () => !!document.querySelector(".lab-reflect"));
    await user.click(btn("The hints helped me"));
    expect(save).toHaveBeenCalledWith([expect.objectContaining({ hints: 2 }), expect.objectContaining({ hints: 0 })]);
    await user.click(btn("Play again"));
    expect(btn("Begin")).toBeEnabled();
    expect(save).toHaveBeenCalledTimes(1);
  });
});

it("keeps the first rating, hides the answer until retry and gives a silent early-years cue without a companion", async () => {
  const user = userEvent.setup(), say = vi.fn(), onSave = vi.fn<(items: { status: string }[]) => Promise<void>>(async () => {});
  render(<Exercise setup={{ ...runOf("sure", "younger"), cohort: "early", say }} onSave={onSave} onBack={vi.fn()} />);
  await user.click(btn("Begin"));
  say.mockClear();
  await user.click(btn("6"));
  await user.click(btn("Very sure"));
  expect(screen.getByText(/Touch each star/)).toBeVisible();
  expect(document.querySelector(".feedback svg")).toBeTruthy();
  expect(document.querySelector(".hs-right, .revealed")).toBeNull();
  expect(screen.queryByText(/There are 7 stars/)).toBeNull();
  await user.click(btn("7"));
  await user.click(btn("Fairly sure"));
  expect(document.querySelector(".feedback")).toHaveTextContent("★");
  expect(say).not.toHaveBeenCalled();
  await user.click(btn("Next puzzle"));
  for (let i = 0; i < 4; i++) await user.click(btn(/Move on without/));
  expect(screen.getByText("Very sure").closest(".hs-mrow")).toHaveTextContent("right 0 of 1");
  await user.click(btn("Carry on"));
  await user.click(btn("My eyes can trick me"));
  expect(onSave.mock.calls[0]![0][0]).toMatchObject({ status: "support", hints: 0 });
});

it("holds a Rule Machine proof for a retry before adding the result to the log", async () => {
  const user = userEvent.setup();
  // Keep the shuffled lists in order: round shapes light up, first proof is a circle.
  const random = vi.spyOn(Math, "random").mockReturnValue(0.999);
  try {
    render(<Exercise setup={runOf("rule", "younger")} onSave={vi.fn()} onBack={vi.fn()} />);
    await user.click(btn("Begin"));
    await user.click(btn("I know the rule"));
    await user.click(btn("It is round"));
    expect(screen.getByText(/that's the rule/)).toBeVisible();
    await user.click(btn("It stays dark"));
    expect(screen.getByText(/Look at its shape/)).toBeVisible();
    expect(document.querySelectorAll(".lab-tests li")).toHaveLength(2);
    await user.click(btn("It lights up"));
    expect(document.querySelectorAll(".lab-tests li")).toHaveLength(3);
  } finally { random.mockRestore(); }
});
