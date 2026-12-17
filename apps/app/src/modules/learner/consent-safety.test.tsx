import { DEMO, LocalStore, MemoryKv, type Account } from "@tl/data";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { VoiceProvider } from "@tl/voice/react";
import { beforeEach, describe, expect, it } from "vitest";
import { createServices, ServicesProvider, type Services } from "../../platform";
import { LearnerHome } from "./LearnerHome";

// Consent, assent and safety in the learner's space (Platform PRD v1.2, CR-1, CR-2 and CR-5).
let services: Services, store: LocalStore, parent: Account;
beforeEach(async () => {
  localStorage.clear(); store = new LocalStore(new MemoryKv()); services = await createServices({} as ImportMetaEnv, store);
  parent = (await store.account(DEMO.parent))!;
});
const open = (learnerId: string, nickname: string) => render(
  <ServicesProvider services={services}><VoiceProvider engine={null} say={async () => {}}>
    <LearnerHome learner={{ learnerId, nickname, adultId: DEMO.parent, hash: "" }} onDone={() => {}} />
  </VoiceProvider></ServicesProvider>);
const unsafeButton = () => screen.getByRole("button", { name: "I feel unsafe" });
const consent = { relationship: "parent", purposes: ["learning records"], wording: "test" };

describe("I feel unsafe (CR-5)", () => {
  it("is on every learner screen, and says where it was pressed", async () => {
    for (const name of ["Learn", "Thinking Lab", "Explore", "My way", "Make my character", "Take a break", "I need help"]) {
      const user = userEvent.setup(), view = open(DEMO.kid, "Brave Meerkat");
      await screen.findByRole("heading", { name: "How are you feeling?" });
      expect(unsafeButton()).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Skip" }));
      await screen.findByRole("heading", { name: "Hello, Brave Meerkat" });
      await user.click(screen.getByRole("button", { name }));
      await waitFor(() => expect(screen.queryByRole("heading", { name: "Hello, Brave Meerkat" })).toBeNull());
      expect(unsafeButton()).toBeInTheDocument();
      if (name === "Thinking Lab") {
        await user.click(unsafeButton());
        await screen.findByRole("heading", { name: "Thank you for telling us" });
        await waitFor(async () => expect((await store.kv.all("concerns")).map(c => c.where)).toEqual(["thinking lab"]));
      }
      view.unmount();
    }
  }, 30000);
});

describe("learner assent (CR-2)", () => {
  it("asks a new learner in words from age 7, and a no is accepted without going further", async () => {
    const id = await services.registerLearner(parent, { nickname: "New Owl", cohort: "child", curriculum: "CAPS", level: "Grade 3", consent });
    const user = userEvent.setup(); open(id, "New Owl");
    await screen.findByRole("heading", { name: /Do you want to use 2to.iQ\?/ });
    expect(unsafeButton()).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Talk board" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "No, not now" }));
    await screen.findByRole("heading", { name: /That's OK/ });
    expect(screen.queryByRole("heading", { name: "How are you feeling?" })).toBeNull();
    expect((await store.kv.all("assent")).filter(a => a.learnerId === id).map(a => [a.answer, a.format])).toEqual([["no", "words"]]);
  });
  it("asks ages 3 to 6 with pictures, and a yes opens their space", async () => {
    const id = await services.registerLearner(parent, { nickname: "Tiny Duck", cohort: "early", curriculum: "NCF", level: "", consent });
    const user = userEvent.setup(); open(id, "Tiny Duck");
    await user.click(await screen.findByRole("button", { name: "Yes" }));
    await screen.findByRole("heading", { name: "How are you feeling?" });
    expect((await store.kv.all("assent")).filter(a => a.learnerId === id).map(a => [a.answer, a.format])).toEqual([["yes", "picture"]]);
    expect((await store.kv.outbox()).some(e => e.table === "assent")).toBe(true); // sent to the server at the next sync
  });
});

describe("guardian consent (CR-1)", () => {
  it("is recorded with the relationship and the wording version when a child is added", async () => {
    const id = await services.registerLearner(parent, { nickname: "Kind Fox", cohort: "child", curriculum: "CAPS", level: "Grade 3", consent });
    const [r] = await store.as(parent).consentRecords(id);
    expect(r).toMatchObject({ relationship: "parent", wording: "test", purposes: ["learning records"], withdrawnAt: null });
  });
  it("once withdrawn, closes the learner's space but still lets them say they feel unsafe", async () => {
    await services.withdrawConsent(parent, DEMO.kid, "Testing");
    expect((await store.kv.all("learners")).find(l => l.id === DEMO.kid)!.team).toEqual([]);
    const user = userEvent.setup(); open(DEMO.kid, "Brave Meerkat");
    await screen.findByRole("heading", { name: /resting for now/ });
    await user.click(unsafeButton());
    await screen.findByRole("heading", { name: "Thank you for telling us" });
    await waitFor(async () => expect((await store.kv.all("concerns")).map(c => c.where)).toEqual(["paused"]));
  });
  it("can be given again by the family", async () => {
    await services.withdrawConsent(parent, DEMO.kid, "");
    await services.giveConsent(parent, DEMO.kid, consent);
    expect(await store.as(parent).consentInPlace(DEMO.kid)).toBe(true);
  });
});

describe("health record views (CR-7)", () => {
  it("are queued for the server's audit log, not kept on the device", async () => {
    await store.as(parent).logHealthView(DEMO.kid);
    expect((await store.kv.outbox()).filter(e => e.table === "health_views")).toHaveLength(1);
    expect(await store.kv.all("health_views")).toEqual([]);
  });
});
