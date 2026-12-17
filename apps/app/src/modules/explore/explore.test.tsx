import { act, cleanup, render, renderHook, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CURRICULA, DOMAIN_IDS, DOMAINS, levelName, type DomainId } from "@tl/content";
import { MemoryKv, type Learner } from "@tl/data";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { usePrefs } from "../my-way";
import { DomainPage, Explore } from "./Explore";
import { domainContents } from "./logic";
import { LOOKS, lookFor, WORDS } from "./looks";

const learner = (o: Partial<Learner>): Learner => ({ id: "l", orgId: "o", nickname: "Thandi", cohort: "child", curriculum: "CAPS", level: "Grade 4", guardianIds: [], team: [],
  consent: { guardian: true, support: false, share: false, health: false, law: "POPIA", updatedAt: "" }, ...o });
const page = (L: Learner, domain: DomainId, chosen: (typeof LOOKS)[number], calm = false) =>
  render(<DomainPage learner={L} choices={{}} domain={domain} chosen={chosen} calm={calm} say={() => {}} onGame={vi.fn()} onLesson={vi.fn()} onDomain={vi.fn()} onBack={vi.fn()} />);
const tiles = () => [...document.querySelectorAll(".ex-tile .tile-t")].map(e => e.textContent);
// Real content: find a domain page with the situation wanted, rather than hard-coding lesson counts.
function find(test: (c: ReturnType<typeof domainContents>) => boolean) {
  for (const curriculum of CURRICULA) for (let g = -1; g <= 13; g++) for (const d of DOMAIN_IDS) {
    const L = learner({ curriculum, level: levelName(g) }), c = domainContents(L, {}, d);
    if (test(c)) return { L, d, c };
  }
  throw new Error("No such page in the content");
}

describe("the Explore look", () => {
  it("matches the age group unless the learner chose one, and a chosen look never resets", () => {
    expect((["early", "child", "teen", "adult"] as const).map(c => lookFor("auto", c))).toEqual(["playful", "adventure", "modern", "mature"]);
    for (const cohort of ["early", "child", "teen", "adult"] as const) expect(lookFor("playful", cohort)).toBe("playful");
  });
  it("is kept when other My way settings change, and changes no other setting", async () => {
    const kv = new MemoryKv(), first = renderHook(() => usePrefs(kv, "l1"));
    act(() => first.result.current[1]({ look: "mature", speak: true }));
    act(() => first.result.current[1]({ calm: true, contrast: true }));
    first.unmount();
    const again = renderHook(() => usePrefs(kv, "l1"));
    await waitFor(() => expect(again.result.current[0]).toMatchObject({ look: "mature", speak: true, calm: true, contrast: true }));
    act(() => again.result.current[1]({ look: "playful" }));
    expect(again.result.current[0]).toMatchObject({ look: "playful", speak: true, calm: true, contrast: true });
  });
  it("has every wording entry in every look", () => {
    for (const look of LOOKS) for (const [k, v] of Object.entries(WORDS[look])) expect(typeof v === "function" ? v("X", 2) : v, `${look} ${k}`).toBeTruthy();
  });
  it("never changes the activities: every look shows the same activities in the same order", () => {
    const { L, d } = find(c => c.subjects.length >= 2);
    const seen = LOOKS.map(look => { page(L, d, look); const t = tiles(); cleanup(); return t; });
    for (const t of seen) expect(t).toEqual(seen[0]);
    expect(seen[0]!.length).toBeGreaterThan(2);
  });
});

describe("the Explore screen", () => {
  it("shows the four domains with their icon and name in every look, and reads the screen aloud once", () => {
    for (const look of LOOKS) {
      const say = vi.fn();
      render(<Explore chosen={look} cohort="child" say={say} onOpen={vi.fn()} onHome={vi.fn()} />);
      for (const d of DOMAINS) {
        const open = screen.getByRole("button", { name: d.shortLabel });
        expect(open.querySelector(".ex-icon svg"), `${look} ${d.id}`).not.toBeNull(); // never colour alone
      }
      expect(say).toHaveBeenCalledOnce();
      expect(say.mock.calls[0]![0]).toBe(`${WORDS[look].title} ${WORDS[look].prompt}`);
      const art = document.querySelector(".ex-art");
      expect(art ? art.getAttribute("aria-hidden") : "none").toBe(look === "mature" ? "none" : "true");
      cleanup();
    }
  });
  it("opens the framework's own wording, with its sections, from the information button", async () => {
    render(<Explore chosen="mature" cohort="adult" say={() => {}} onOpen={vi.fn()} onHome={vi.fn()} />);
    await userEvent.setup().click(screen.getByRole("button", { name: "About Logical & Analytical" }));
    const panel = screen.getByRole("region", { name: "About Logical & Analytical" });
    expect(within(panel).getByText(/Logical and Analytical Thinking focuses on the processes/)).toBeInTheDocument();
    expect(within(panel).getAllByText(/\(V0\.5, section 7\.2\)/).length).toBeGreaterThan(0); // its description and purpose
    expect(within(panel).getByText(/These words come from the 2to\.iQ Learning Framework\./)).toBeInTheDocument();
  });
});

describe("a domain page", () => {
  it("with many lessons: a few per subject, Show all, and a jump list", async () => {
    const { L, d, c } = find(x => x.subjects.length >= 3 && x.subjects.some(s => s.lessons.length > 4));
    page(L, d, "modern");
    expect(screen.getByRole("navigation", { name: "Jump to a subject" })).toBeInTheDocument();
    const big = c.subjects.find(s => s.lessons.length > 4)!, section = screen.getByRole("region", { name: big.label });
    expect(within(section).getAllByRole("listitem")).toHaveLength(4);
    await userEvent.setup().click(within(section).getByRole("button", { name: `Show all (${big.lessons.length})` }));
    expect(within(section).getAllByRole("listitem")).toHaveLength(big.lessons.length);
  });
  it("in calm mode shows fewer at first", () => {
    const { L, d, c } = find(x => x.subjects.some(s => s.lessons.length > 3));
    page(L, d, "adventure", true);
    const s = c.subjects.find(x => x.lessons.length > 3)!;
    expect(within(screen.getByRole("region", { name: s.label })).getAllByRole("listitem")).toHaveLength(3);
  });
  it("with a few lessons: all of them, without Show all", () => {
    const { L, d } = find(x => x.subjects.length >= 1 && x.subjects.every(s => s.lessons.length <= 3));
    page(L, d, "playful");
    expect(screen.queryByRole("button", { name: /Show/ })).toBeNull();
    expect(screen.queryByText("The games here are a good place to start.")).toBeNull();
  });
  it("with no lessons at the learner's levels: the games first and a welcoming line", () => {
    page(learner({ cohort: "adult", level: "Adult learning" }), "creativity-metacognition", "mature");
    expect(tiles()).toEqual(["Invention Workshop", "How Sure Am I?"]);
    expect(screen.getByText("You can explore this area through these games.")).toBeInTheDocument();
  });
  it("with subjects waiting for a level: the games, and the waiting line", () => {
    page(learner({ level: "" }), "inquiry-systems", "playful");
    expect(tiles()).toEqual(["The Secret Rule Machine", "Veld Balance"]);
    expect(screen.getByRole("status")).toHaveTextContent("Some lessons are waiting until a level is chosen.");
  });
  it("links to the other three domains, and opens games and lessons", async () => {
    const onGame = vi.fn(), onDomain = vi.fn(), u = userEvent.setup();
    render(<DomainPage learner={learner({})} choices={{}} domain="logical-analytical" chosen="adventure" calm={false} say={() => {}} onGame={onGame} onLesson={vi.fn()} onDomain={onDomain} onBack={vi.fn()} />);
    const others = screen.getByRole("heading", { name: "Other ways of thinking" }).nextElementSibling as HTMLElement;
    expect(within(others).getAllByRole("button").map(b => b.textContent)).toEqual(["Communication & Expression", "Inquiry & Systems", "Creativity & Metacognition"]);
    await u.click(screen.getByRole("button", { name: "Light the Village" }));
    expect(onGame).toHaveBeenCalledWith("light");
    await u.click(within(others).getByRole("button", { name: "Inquiry & Systems" }));
    expect(onDomain).toHaveBeenCalledWith("inquiry-systems");
  });
});

describe("a new Explore screen", () => {
  it("starts at the top of the page with focus on its heading, in every look", () => {
    for (const look of LOOKS) {
      const page = document.scrollingElement ?? document.documentElement;
      page.scrollTop = 500;
      render(<Explore chosen={look} cohort="child" say={() => {}} onOpen={vi.fn()} onHome={vi.fn()} />);
      expect(document.activeElement, look).toBe(screen.getByRole("heading", { level: 1 }));
      expect(page.scrollTop).toBe(0);
      cleanup();
    }
  });
  it("moves focus to the new domain's heading when another domain opens", () => {
    const props = { learner: learner({}), choices: {}, chosen: "adventure" as const, calm: false, say: () => {}, onGame: vi.fn(), onLesson: vi.fn(), onDomain: vi.fn(), onBack: vi.fn() };
    const { rerender } = render(<DomainPage key="logical-analytical" domain="logical-analytical" {...props} />);
    expect(document.activeElement).toBe(screen.getByRole("heading", { level: 1, name: "Logical & Analytical" }));
    rerender(<DomainPage key="inquiry-systems" domain="inquiry-systems" {...props} />); // the parent keys each domain, as LearnerHome does
    expect(document.activeElement).toBe(screen.getByRole("heading", { level: 1, name: "Inquiry & Systems" }));
  });
});

describe("accessibility in every look and display mode", () => {
  const problems = async () => (await axe.run(document.body, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false } } }))
    .violations.map(v => `${v.id}: ${v.help}`);
  const MODES: [string, string][] = [["standard", ""], ["calm", "data-calm"], ["high contrast", "data-contrast"], ["greyscale", "data-grey"]];
  it("passes the automated checks on both screens", async () => {
    for (const look of LOOKS) for (const [name, attr] of MODES) {
      if (attr) document.documentElement.setAttribute(attr, attr === "data-contrast" ? "high" : "");
      render(<Explore chosen={look} cohort="child" say={() => {}} onOpen={vi.fn()} onHome={vi.fn()} />);
      expect(await problems(), `Explore, ${look}, ${name}`).toEqual([]);
      cleanup();
      page(learner({}), "communication-expression", look, attr === "data-calm");
      expect(await problems(), `domain page, ${look}, ${name}`).toEqual([]);
      cleanup();
      if (attr) document.documentElement.removeAttribute(attr);
    }
  });
});
