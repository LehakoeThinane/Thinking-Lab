import { CATALOGUE, lessonsIn } from "@tl/content";
import { DEMO, LocalStore, MemoryKv } from "@tl/data";
import type { SpeechEngine } from "@tl/voice";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { createServices, DEMO_CODE, type Services } from "./platform";

// The app as people use it, in demo mode: each role, messages, health, consent, learners and voice.
let services: Services, store: LocalStore;
beforeEach(async () => { localStorage.clear(); store = new LocalStore(new MemoryKv()); services = await createServices({} as ImportMetaEnv, store); });

/** A pretend microphone that "hears" each line in turn, and a record of everything read aloud. */
function scriptedVoice(lines: string[]) {
  const spoken: string[] = [];
  const engine: SpeechEngine = { kind: "web", sendsAudioAway: true, available: async () => true, permit: async () => true,
    listen: async () => ({ text: lines.shift() ?? "stop", alternatives: [] }) };
  return { engine, spoken, say: async (t: string) => { spoken.push(t); } };
}
const start = (voice?: ReturnType<typeof scriptedVoice>) => { const user = userEvent.setup(); render(<App services={services} voice={voice} />); return user; };
const signInDemo = async (user: ReturnType<typeof userEvent.setup>, who: string) => user.click(await screen.findByRole("button", { name: who }));

describe("signing in", () => {
  it("takes a new device straight from the empty learner picker to adult sign-in", async () => {
    const user = start();
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Grown-ups: sign in" }));
    expect(await screen.findByRole("heading", { name: "Grown-ups" })).toHaveFocus();
  });

  it("lets an adult sign in with an email code, and asks a new adult who they are", async () => {
    const user = start();
    await user.click(await screen.findByRole("button", { name: "Grown-ups: sign in" }));
    await user.click((await screen.findAllByRole("button", { name: "Sign in or register" }))[0]!);
    await user.type(screen.getByLabelText(/Email address/), "someone.new@example.org");
    await user.click(screen.getByRole("button", { name: "Email me a sign-in link" }));
    await user.type(screen.getByLabelText(/Code from the email/), "000000");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("That code isn't right");
    await user.clear(screen.getByLabelText(/Code from the email/));
    await user.type(screen.getByLabelText(/Code from the email/), DEMO_CODE);
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    await user.type(await screen.findByLabelText(/Your name/), "Thandi");
    await user.type(screen.getByLabelText(/Create a password/), "short");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("at least 8 characters");
    await user.type(screen.getByLabelText(/Create a password/), " but now long enough");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(await screen.findByRole("heading", { name: "Your children" })).toBeInTheDocument();
    expect(screen.getByText("No children yet. Add your child below to get started.")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Set a password" })).toBeNull(); // made one already
    // Next time: email and password, no email needed
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "Grown-ups: sign in" }));
    await user.click((await screen.findAllByRole("button", { name: "Sign in or register" }))[0]!);
    await user.type(screen.getByLabelText(/Email address/), "someone.new@example.org");
    await user.type(screen.getByLabelText(/^Password/), "wrong password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("That email and password don't match");
    await user.clear(screen.getByLabelText(/^Password/));
    await user.type(screen.getByLabelText(/^Password/), "short but now long enough");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("heading", { name: "Your children" })).toBeInTheDocument();
  });
  it("lets an adult make the text bigger on this device, before and after signing in", async () => {
    const user = start();
    await user.click(await screen.findByRole("button", { name: "Biggest text" }));
    expect(document.documentElement.style.fontSize).toBe("130%");
    expect(screen.getByRole("button", { name: "Biggest text" })).toHaveAttribute("aria-pressed", "true");
    await signInDemo(user, "Demo parent");
    expect(document.documentElement.style.fontSize).toBe("130%");
    await user.click(screen.getAllByRole("button", { name: "Usual text" })[0]!); // one picker for wide screens, one in the menu for phones
    expect(document.documentElement.style.fontSize).toBe("100%");
  });
  it("shows a school admin totals and staff, never learner records, and lets them choose the safeguarding lead", async () => {
    const user = start();
    await signInDemo(user, "Demo school admin");
    await user.click((await screen.findAllByRole("button", { name: /About this/ }))[0]!); // the explanation is behind an "i"
    expect(await screen.findByText(/you don't see learners' names, progress or notes/)).toBeInTheDocument();
    expect(screen.queryByText(/Brave Meerkat/)).toBeNull();
    const lead = screen.getByRole("checkbox", { name: "Demo Specialist is a safeguarding lead" });
    expect(lead).toBeChecked();
    await user.click(lead);
    expect(await screen.findByRole("heading", { name: /No safeguarding lead/ })).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "Demo Therapist is a safeguarding lead" }));
    expect(await screen.findByText("Demo Therapist is now a safeguarding lead and receives concerns.")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /No safeguarding lead/ })).toBeNull();
  });
});

describe("the team around a learner", () => {
  it("passes a parent's message to the specialist, marked new until read", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.type(await screen.findByLabelText("Your message"), "Slept badly last night.");
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByText("Slept badly last night.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo specialist");
    expect(await screen.findByRole("button", { name: "Open Brave Meerkat (1 new message)" })).toBeInTheDocument();
  });
  it("records a partial diary without inventing a dose and shows it read-only to the chosen specialist", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Health" }));
    const save = await screen.findByRole("button", { name: "Save diary entry" });
    expect(save).toBeDisabled();
    await user.selectOptions(screen.getByRole("combobox", { name: "Sleep" }), "As usual");
    await user.type(screen.getByLabelText("What helped?"), "Quiet play");
    await user.click(save);
    expect(await screen.findByText("Diary entry saved.")).toBeInTheDocument();
    expect(save).toBeDisabled();
    expect((await store.kv.outbox()).some(e => e.table === "doses")).toBe(false);
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Health" }));
    expect(await screen.findByText(/Sleep: As usual What helped: Quiet play/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Save diary entry" })).toBeNull();
  });
  it("lets a teacher correct a day and export only the current attendance mark", async () => {
    const user = start();
    await signInDemo(user, "Demo teacher");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Attendance" }));
    await screen.findByText("No attendance recorded yet.");
    await user.click(screen.getByRole("button", { name: "Absent" }));
    await screen.findByText(/Attendance saved.*Absent/);
    await user.click(screen.getByRole("button", { name: "Late" }));
    await screen.findByText(/Attendance saved.*Late/);
    const link = screen.getByRole("link", { name: "Download attendance CSV" });
    const day = (screen.getByLabelText("School day") as HTMLInputElement).value;
    await waitFor(() => expect(decodeURIComponent(link.getAttribute("href")!.split(",")[1]!)).toBe(
      "learner_id,school_day,attendance\r\n" + DEMO.kid + "," + day + ",late\r\n"));
    await user.click(screen.getByRole("tab", { name: "Health" }));
    expect(await screen.findByText(/hasn't shared health records/)).toBeInTheDocument();
  });
  it("shows health records only to the family and the team members they chose", async () => {
    const user = start();
    await signInDemo(user, "Demo therapist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Health" }));
    expect(await screen.findByText(/hasn't shared health records with you/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Health" }));
    expect(await screen.findByText("Example medicine (made up)")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Given now" })).toBeNull(); // read only
  });
  it("lets the family switch health access off for a specialist", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    const specialist = (await screen.findByText("Demo Specialist")).closest("article")!;
    await user.click(within(specialist as HTMLElement).getByRole("checkbox", { name: /Can see medicines/ }));
    const L = await store.as((await store.account(DEMO.specialist))!).learner(DEMO.kid);
    expect(L.team.find(t => t.userId === DEMO.specialist)!.healthAccess).toBe(false);
  });
});

describe("filling a form by voice", () => {
  it("asks each question, reads the answer back, checks sound-alike numbers, and saves only when told", async () => {
    const voice = scriptedVoice(["sleep drops", "yes", "fifteen milligrams", "yes", "at bedtime", "yes", "next", "save"]);
    const user = start(voice);
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Health" }));
    await user.click(await screen.findByRole("button", { name: "Fill this form by speaking" }));
    await user.click(screen.getByRole("button", { name: "Agree and speak" }));
    expect(await screen.findByRole("heading", { name: "Sleep Drops" })).toBeInTheDocument();
    expect(screen.getByText("15 mg, At bedtime")).toBeInTheDocument();
    expect(voice.spoken).toContain("I heard: 15 mg. That's one five, not five zero. Is that right?");
    expect(voice.spoken.at(-1)).toBe("Saved.");
  });
  it("puts a spoken dose in a single field, and asks which number was meant when it could be misheard", async () => {
    const voice = scriptedVoice(["fifty milligrams"]);
    const user = start(voice);
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Health" }));
    await user.click(await screen.findByRole("button", { name: "Speak instead of typing: Dose" }));
    await user.click(screen.getByRole("button", { name: "Agree and speak" }));
    expect(await screen.findByDisplayValue("50 mg")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "15 (one five)" }));
    expect(screen.getByDisplayValue("15 mg")).toBeInTheDocument();
  });
});

describe("learners on a shared device", () => {
  it("lets an adult set a picture password, and the learner read and answer their messages", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    expect(await screen.findByText(/pictures are lion, then star, then moon/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    await user.click(screen.getByRole("button", { name: "tree" }));
    await user.click(screen.getByRole("button", { name: "Start again" }));
    expect(screen.queryByText("1 of 3 chosen.")).toBeNull();
    for (const p of ["lion", "moon", "star"]) await user.click(screen.getByRole("button", { name: p }));
    expect(await screen.findByText(/Not quite/)).toBeInTheDocument();
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?"
    expect(await screen.findByText("Well done for fixing Bolt's instructions all by yourself!")).toBeInTheDocument();
    expect(screen.queryByText(/Lots of laughing/)).toBeNull(); // team-only messages stay with the team
    const draft = screen.getByRole("textbox", { name: /Or say something yourself/ });
    await user.type(draft, "I have a question");
    await user.click(screen.getByRole("button", { name: "Thank you!" }));
    expect(draft).toHaveValue("I have a question");
    expect(await screen.findByText("Sent!")).toBeInTheDocument();
  });
});

describe("handing the device to a learner", () => {
  it("sets the pictures, signs the adult out and opens the learner's space; next time it only asks to start", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: "Hand over to Brave Meerkat" }));
    expect(await screen.findByText("Step 1 of 2")).toBeInTheDocument();
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    expect(await screen.findByText(/pictures are lion, then star, then moon/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Start Brave Meerkat's time" }));
    await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?": no picture password needed
    expect(screen.queryByRole("button", { name: "Sign out" })).toBeNull(); // the adult is signed out
    await user.click(screen.getByRole("button", { name: "I'm done" }));
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: "Hand over to Brave Meerkat" }));
    expect(await screen.findByText(/already has a picture password/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Start Brave Meerkat's time" }));
    expect(await screen.findByRole("button", { name: "Skip" })).toBeInTheDocument();
  });
});

describe("Mathematical Literacy", () => {
  it("lets the family choose the maths their teen takes, and the learner sees only that from Grade 10", async () => {
    const { LearnHome } = await import("./modules/learning");
    const teen = { ...(await store.as((await store.account(DEMO.parent))!).learner(DEMO.teen)), level: "Grade 11" };
    const titles = (maths?: "maths" | "lit" | null) => {
      const r = render(<LearnHome learner={teen} mathsSubject={maths} onPick={() => {}} onBack={() => {}} />);
      const t = within(r.container).getAllByRole("button").map(b => b.textContent ?? ""); cleanup(); return t.join(" | ");
    };
    const pure = (await import("@tl/content")).CATALOGUE.find(u => u.grade === 11 && u.subject === "Mathematics" && !u.curriculum)!.title;
    expect(titles()).toContain("Interest, loans and inflation"); // nothing chosen yet: both
    expect(titles()).toContain(pure);
    expect(titles("lit")).toContain("Interest, loans and inflation");
    expect(titles("lit")).not.toContain(pure);
    expect(titles("maths")).toContain(pure);
    expect(titles("maths")).not.toContain("Interest, loans and inflation");

    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Quiet River/ }));
    await user.selectOptions(await screen.findByLabelText(/Maths at school/), "Mathematical Literacy");
    await waitFor(async () => expect((await store.as((await store.account(DEMO.parent))!).settings(DEMO.teen)).mathsSubject).toBe("lit"));
  });
  it("lets the family change the curriculum; Cambridge learners see Cambridge lessons, and the maths choice goes away", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Quiet River/ }));
    await user.selectOptions(await screen.findByLabelText("Curriculum"), "Cambridge");
    expect(await screen.findByText(/^Cambridge \(IGCSE and international\), Grade 9/)).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByLabelText(/Maths at school/)).toBeNull());
    const { LearnHome } = await import("./modules/learning");
    const teen = { ...(await store.as((await store.account(DEMO.parent))!).learner(DEMO.teen)), level: "Grade 10" };
    cleanup();
    const r = render(<LearnHome learner={teen} curriculum="Cambridge" onPick={() => {}} onBack={() => {}} />);
    expect(within(r.container).getByText("Standard form")).toBeInTheDocument();
    expect(within(r.container).queryByText("Budgets that balance")).toBeNull();
  });
  it("keeps the earlier grades' maths when Mathematical Literacy is chosen", async () => {
    const { LearnHome } = await import("./modules/learning");
    const teen = { ...(await store.as((await store.account(DEMO.parent))!).learner(DEMO.teen)), level: "Grade 9" };
    const r = render(<LearnHome learner={teen} mathsSubject="lit" onPick={() => {}} onBack={() => {}} />);
    const g9 = (await import("@tl/content")).CATALOGUE.filter(u => u.grade === 9 && u.subject === "Mathematics" && !u.curriculum);
    for (const u of g9) expect(within(r.container).getByText(u.title)).toBeInTheDocument();
  });
});

describe("the Thinking Lab", () => {
  it("lets a learner solve Light the Village, reflect, and saves how they worked", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?"
    await user.click(await screen.findByRole("button", { name: /My way/ })); // no waiting for the beam animation
    await user.click(screen.getByRole("checkbox", { name: "No movement" }));
    await user.click(screen.getByRole("button", { name: "Done" }));
    await user.click(await screen.findByRole("button", { name: "Thinking Lab" }));
    await user.click(await screen.findByRole("button", { name: /^Light the Village/ })); // the Thinking Lab loads when opened
    await user.click(await screen.findByRole("button", { name: "Easier start" })); // no adult has set the challenge, so the learner chooses
    await user.click(await screen.findByRole("button", { name: "Begin" }));
    // Village 1: one mirror, tilted down to the right
    await user.click(screen.getByRole("button", { name: "row 1, column 3: empty" }));
    await user.click(screen.getByRole("button", { name: /row 1, column 3: mirror/ }));
    await user.click(screen.getByRole("button", { name: /Shine the light/ }));
    expect(await screen.findByText(/The hut has light! You got it on your first try./)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next village" }));
    // Village 2: a miss first, then the plan
    await user.click(screen.getByRole("button", { name: /Shine the light/ }));
    expect(await screen.findByText(/The light reached 0 of 2 huts/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "row 3, column 1: empty" }));
    await user.click(screen.getByRole("button", { name: "row 3, column 4: empty" }));
    await user.click(screen.getByRole("button", { name: /Shine the light/ }));
    expect(await screen.findByText(/Every hut has light! You kept going until it worked./)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Finish" }));
    await user.click(screen.getByRole("button", { name: "I tried, then fixed it" }));
    expect(await screen.findByText("You tried a different approach when your first idea did not work.")).toBeInTheDocument();
    const saved = (await store.kv.all("attempts")).filter(a => a.activityId === "light").map(a => [a.activityId, a.status, a.mode, a.reflection]);
    expect(saved).toEqual([["light", "alone", "placed mirrors", "I tried, then fixed it"], ["light", "support", "placed mirrors", "I tried, then fixed it"]]);
  });
});

describe("safeguarding", () => {
  it("answers a learner who feels unsafe kindly, and alerts the adult on that device", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?"
    await user.click(await screen.findByRole("button", { name: /I feel unsafe/ }));
    expect(await screen.findByRole("alertdialog", { name: "Thank you for telling us" })).toHaveTextContent("you are not in trouble");
    expect(screen.getByText("116")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Show a grown-up/ }));
    expect(screen.getByRole("heading", { name: "I feel unsafe. I need to talk to someone." })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Done" }));
    await user.click(await screen.findByRole("button", { name: "I'm done" }));
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Safeguarding: Brave Meerkat said they feel unsafe");
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    // A team member who isn't the safeguarding lead sees nothing; the lead sees it first and records what they did.
    await signInDemo(user, "Demo therapist");
    await screen.findByRole("heading", { name: "Your learners" });
    expect(screen.queryByText(/concern/)).toBeNull();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo specialist");
    expect(await screen.findByRole("heading", { name: /Safeguarding: 1 concern to follow up/ })).toBeInTheDocument();
    await user.type(screen.getByLabelText("What you did"), "Spoke with the learner and the class teacher.");
    await user.click(screen.getByRole("button", { name: "Mark as followed up" }));
    expect(await screen.findByRole("heading", { name: /Safeguarding: nothing open/ })).toBeInTheDocument();
    expect((await store.kv.outbox()).filter(e => e.table === "concerns")).toHaveLength(1); // queued for the server
  });
});

describe("My way", () => {
  it("changes how things look and sound for the learner, remembers it, and resets for the next person", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    const enter = async () => {
      await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
      await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
      for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
      await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?"
    };
    await enter();
    await user.click(await screen.findByRole("button", { name: /My way/ }));
    expect(screen.getByRole("heading", { name: "How I like it" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Seeing" }));
    expect(screen.getByRole("heading", { name: "Seeing" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Dark" }));
    await user.click(screen.getByRole("checkbox", { name: "Grey only (no colours)" }));
    await user.click(screen.getByRole("checkbox", { name: "Show the words when it talks" }));
    const root = document.documentElement;
    expect([root.dataset.theme, root.hasAttribute("data-grey")]).toEqual(["dark", true]);
    await user.click(screen.getByRole("button", { name: "Done" }));
    await user.click(screen.getByRole("button", { name: "Thinking Lab" }));
    await user.click(await screen.findByRole("button", { name: /^Light the Village/ }));
    await user.click(await screen.findByRole("button", { name: "Easier start" }));
    await user.click(await screen.findByRole("button", { name: "Begin" }));
    expect(await screen.findByText("Plan a path for light using mirrors, then test and adjust.")).toHaveClass("captions");
    cleanup();
    expect(root.hasAttribute("data-grey")).toBe(false); // the next person on the device starts fresh
    const again = start(); void again;
    await enter();
    await screen.findByRole("button", { name: /My way/ });
    await waitFor(() => expect(root.dataset.theme).toBe("dark")); // remembered for this learner (loads just after the screen)
  });
});

describe("the support plan", () => {
  it("lets the family fill in the intake and share How to support me, and shows the clinical summary only to the team with health access", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Intake" }));
    await user.selectOptions(await screen.findByLabelText(/^3\. The named professionals may share/), "Yes, I agree");
    await user.selectOptions(screen.getByLabelText(/^4\. Relevant information may be shared with the school/), "Yes, I agree");
    await user.click(screen.getByRole("tab", { name: "Our story" }));
    await user.type(await screen.findByLabelText("What are they good at?"), "Building with blocks");
    await user.tab();
    await user.click(screen.getByRole("tab", { name: "Senses" }));
    await user.click(await screen.findByText(/^2\. Light, brightness/));
    await user.selectOptions(screen.getByLabelText("How much does it affect daily life?", { selector: "#in-e1c" }), "Significant, affects daily life");
    await user.click(screen.getByRole("tab", { name: "How to support me" }));
    expect(await screen.findByText("Building with blocks")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Share with Brave Meerkat's team" }));
    expect(await screen.findByText(/The team sees the copy you shared/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Intake" }));
    expect(await screen.findByRole("heading", { name: "Flags to read before the first appointment" })).toBeInTheDocument();
    expect(screen.getByText(/Hearing has not been confirmed/)).toBeInTheDocument();
    expect(screen.getByText("Light, brightness and busy visual spaces")).toBeInTheDocument();
    const therapist = (await store.account(DEMO.therapist))!, intake = await store.as(therapist).intake(DEMO.kid);
    expect(intake).toBeNull(); // on the team, but without health access
    expect((await store.as(therapist).supportProfile(DEMO.kid))!.data["What I am good at"]).toBe("Building with blocks");
  });
  it("lets a specialist keep the school profile: rate an observation, see the flag, the alerts and the strategies, plan, and track; the family never sees it", async () => {
    const user = start();
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "School profile" }));
    expect(await screen.findByText(/worked out from Foundation level/)).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Observations" }));
    await user.click(await screen.findByText(/^Communication & language · 0 of 5 rated/));
    const item = screen.getByRole("group", { name: /How does the learner understand spoken instructions/ });
    await user.selectOptions(within(item).getByLabelText("Impact on access and participation"), "Significant, limits access or participation");
    expect(await within(item).findByText("CRITICAL")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Concerns" }));
    expect(await screen.findByText("1 critical observations recorded. SIAS stage: not entered.")).toBeInTheDocument();
    expect(screen.getByText("The learner's own views have not been recorded")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Support map" }));
    const barrier = (await screen.findByRole("button", { name: "Add to the plan" })).closest(".pf-item") as HTMLElement;
    expect(within(barrier).getByText("Give instructions one step at a time")).toBeInTheDocument();
    await user.click(within(barrier).getByRole("button", { name: "Add to the plan" }));
    expect(await screen.findByText("1. Communication & language")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "All learners" }));
    await user.click(await screen.findByRole("button", { name: "Support tracker" }));
    const row = (await screen.findByRole("button", { name: "Brave Meerkat" })).closest("tr")!;
    expect(within(row).getByText("High, act this term")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "All learners" }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    expect(screen.queryByRole("tab", { name: "School profile" })).toBeNull();
    await expect(store.as((await store.account(DEMO.parent))!).schoolProfile(DEMO.kid)).rejects.toThrow(/Not allowed/);
  });
  it("lets a specialist set goals, observe and write notes, and shows the family the goals and shared notes only", async () => {
    const user = start();
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Goals" }));
    expect(await screen.findByText("Follows a 3-step plan without reminders")).toBeInTheDocument();
    await user.type(screen.getByRole("textbox", { name: /^Goal/ }), "Waits for a turn in a game");
    await user.click(screen.getByRole("button", { name: "Add goal" }));
    const item = (await screen.findByText("Waits for a turn in a game")).closest("li")!;
    await user.click(within(item).getByText("Add an observation"));
    await user.click(within(item).getByLabelText(/On their own/));
    await user.click(within(item).getByRole("button", { name: "Save observation" }));
    expect(await within(item).findByText("Working on it", { selector: ".status" })).toBeInTheDocument(); // seen done alone
    expect(within(item).getByRole("img", { name: /On their own/ })).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Notes" }));
    await user.type(await screen.findByLabelText("New note"), "Talked about turn-taking with the class.");
    await user.click(screen.getByRole("button", { name: "Save note" }));
    expect(await screen.findByText("Talked about turn-taking with the class.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    expect(screen.queryByRole("tab", { name: "Notes" })).toBeNull();
    await user.click(screen.getByRole("tab", { name: "Goals" }));
    expect(await screen.findByText("Waits for a turn in a game")).toBeInTheDocument();
    expect(screen.getByText("Planned all the robot's steps before starting today. A big step.")).toBeInTheDocument(); // shared
    expect(screen.queryByText("Talked about turn-taking with the class.")).toBeNull(); // not shared
    expect(screen.queryByRole("button", { name: "Add goal" })).toBeNull();
  });
});

describe("adapting", () => {
  it("shows adults a level suggestion with its evidence, applies it only when chosen, and the learner's lessons follow", async () => {
    const user = start();
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    // Brave Meerkat's stored level ("Foundation level") is not one the app can read, and age never supplies one: an adult chooses.
    await user.click(screen.getByRole("tab", { name: "Levels" }));
    await user.selectOptions(await screen.findByLabelText("Maths"), "5");
    await user.click(screen.getByRole("button", { name: "Save levels" }));
    expect(await screen.findByText("Levels saved.")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Adapting" }));
    expect(await screen.findByText("Ready for more in maths: try Grade 6")).toBeInTheDocument();
    expect(screen.getByText(/8 of the last 8 maths questions at Grade 5 were answered without support/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Use this" }));
    expect(await screen.findByText("Done. Brave Meerkat's maths lessons now use Grade 6.")).toBeInTheDocument();
    expect(screen.queryByText("Ready for more in maths: try Grade 6")).toBeNull();
    await user.click(screen.getByText("Switch single rules off"));
    await user.click(screen.getByRole("checkbox", { name: "Shorter lessons (3 questions)" }));
    await user.click(screen.getByText(/Changes made/));
    expect(screen.getByText(/Levels: Maths set to Grade 6 \(suggested\) \(Demo Specialist\)/)).toBeInTheDocument();
    expect((await store.kv.all("learner_settings"))[0]).toMatchObject({ levels: { maths: 6 }, adaptOff: { shorter: true } });
    // The learner's Learn menu now shows maths at Grade 6
    await user.click(screen.getByRole("tab", { name: "Team" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?"
    await user.click(await screen.findByRole("button", { name: "Learn" }));
    expect(await screen.findByRole("heading", { name: /^Maths\s*· Grade 6$/ })).toBeInTheDocument();
  });
});

describe("reports", () => {
  it("previews a report and never includes health records", async () => {
    const user = start();
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Report" }));
    expect(await screen.findByRole("heading", { name: "Learning report for Brave Meerkat" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Individual support goals" })).toBeInTheDocument();
    expect(screen.getByText("Follows a 3-step plan without reminders")).toBeInTheDocument();
    expect(screen.queryByText(/Example medicine/)).toBeNull();
    await user.selectOptions(screen.getByLabelText("Type of report"), "family");
    expect(await screen.findByRole("heading", { name: "Family summary for Brave Meerkat" })).toBeInTheDocument();
    expect(screen.queryByText(/Try the pattern activity again/)).toBeNull(); // a specialists-only note
  });
});

describe("progress", () => {
  it("shows the week-by-week chart, the domains by month and a timeline", async () => {
    const user = start();
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Progress" }));
    expect(await screen.findByRole("heading", { name: "How Brave Meerkat is developing" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /^Brave Meerkat's activities over the last/ })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Thinking domains by month" })).toBeInTheDocument();
    expect(screen.getAllByText(/^Session: \d+ activities$/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Try the pattern activity again/)).toBeInTheDocument(); // the team sees all notes
  });
  it("shows the family their shared notes and health entries, and nothing for specialists only", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Progress" }));
    expect(await screen.findByText(/Started Example medicine/)).toBeInTheDocument();
    expect(screen.queryByText(/Try the pattern activity again/)).toBeNull();
  });
});

describe("next-session plan", () => {
  it("lets the team plan the next session, which the learner sees once as My plan today", async () => {
    const user = start();
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Next session" }));
    await user.selectOptions(await screen.findByLabelText("Add a step"), "x:light");
    await user.click(screen.getByRole("button", { name: "Add to the plan" }));
    await user.selectOptions(screen.getByLabelText("Add a step"), "finish");
    await user.click(screen.getByRole("button", { name: "Add to the plan" }));
    expect(await screen.findByRole("list", { name: "Brave Meerkat's plan for next session" })).toHaveTextContent(/Light the Village.*Finish/);
    // Open the learner's space on this device
    await user.click(screen.getByRole("tab", { name: "Team" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?"
    expect(await screen.findByRole("heading", { name: "My plan today" })).toBeInTheDocument();
    expect(screen.getByText(/Demo Specialist made this plan for you/)).toBeInTheDocument();
    expect((await store.kv.all("learner_settings"))[0]).toMatchObject({ plan: null, lastPlan: { by: "Demo Specialist" } }); // used once
    await user.click(screen.getByRole("button", { name: "Start: Light the Village" }));
    await user.click(await screen.findByRole("button", { name: "Easier start" }));
    expect(await screen.findByRole("heading", { name: "Light the Village" })).toBeInTheDocument();
  });
  it("lets the learner make their own plan", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?"
    await user.click(await screen.findByRole("button", { name: "Make my plan" }));
    const maker = within(screen.getByRole("region", { name: "Make my plan" }));
    await user.click(maker.getByRole("button", { name: "Thinking Lab" }));
    await user.click(maker.getByRole("button", { name: "Finish" }));
    await user.click(screen.getByRole("button", { name: "Save my plan" }));
    expect(screen.getByRole("list", { name: "My plan today" })).toHaveTextContent(/Thinking Lab.*Finish/);
    expect(screen.getByRole("button", { name: "Start: Thinking Lab" })).toBeInTheDocument();
  });
});

describe("adding a child", () => {
  it("lets a parent add their child, with consent, and the child appears", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: "Add a child" }));
    await user.type(await screen.findByLabelText(/^Nickname/), "Happy Hippo");
    await user.selectOptions(screen.getByLabelText("Age"), "early");
    expect(screen.getByLabelText("Level *")).toHaveValue(""); // nothing pre-selected by age
    expect(screen.getByLabelText("Curriculum *")).toHaveValue(""); // NCF is not chosen for the family
    expect(screen.getByText("Many early-years settings use NCF. Choose what fits your child.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Add child" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/choose a level/);
    await user.selectOptions(screen.getByLabelText("Level *"), "0");
    await user.selectOptions(screen.getByLabelText("Curriculum *"), "NCF");
    await user.click(screen.getByRole("button", { name: "Add child" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/tick the box/);
    await user.selectOptions(screen.getByLabelText("Your relationship to the child *"), "parent");
    await user.click(screen.getByRole("checkbox", { name: /I am this child's parent or guardian/ }));
    await user.click(screen.getByRole("button", { name: "Add child" }));
    expect(await screen.findByRole("heading", { name: "Happy Hippo" })).toBeInTheDocument();
    expect(screen.getByText("NCF (early years), Grade R")).toBeInTheDocument();
  });
});

describe("rule review", () => {
  it("lets specialists review each adaptation rule and see colleagues' reviews; families don't review", async () => {
    const user = start();
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: "Review the adaptation rules" }));
    expect(await screen.findByRole("heading", { name: "Review the adaptation rules" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(7);
    await user.click(screen.getByRole("button", { name: "Save my review of Shorter lessons" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Choose your view first.");
    const shorter = within(screen.getByRole("region", { name: "Shorter lessons" }));
    await user.click(shorter.getByRole("radio", { name: "Needs a change" }));
    await user.type(shorter.getByLabelText(/What would you change/), "Start with 4 questions, not 3.");
    await user.click(shorter.getByRole("button", { name: "Save my review of Shorter lessons" }));
    expect(await screen.findByText('Review of "Shorter lessons" saved. Thank you.')).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo therapist");
    await user.click(await screen.findByRole("button", { name: "Review the adaptation rules" }));
    const seen = within(await screen.findByRole("region", { name: "Shorter lessons" }));
    await user.click(seen.getByText("1 other review"));
    expect(seen.getByText(/Demo Specialist/)).toBeInTheDocument();
    expect(seen.getByText(/Needs a change\. "Start with 4 questions, not 3\."/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await signInDemo(user, "Demo parent");
    await screen.findByRole("heading", { name: "Your children" });
    expect(screen.queryByRole("button", { name: "Review the adaptation rules" })).toBeNull();
  });
});

describe("adding staff", () => {
  it("lets a school admin add a colleague who has an account, invite one who hasn't, and remove staff", async () => {
    const user = start();
    await signInDemo(user, "Demo school admin");
    await user.type(await screen.findByLabelText(/Their email address/), "parent@example.org");
    await user.selectOptions(screen.getByLabelText("Their role"), "teacher");
    await user.click(screen.getByRole("button", { name: /^Add to / }));
    expect(await screen.findByText(/parent@example\.org already had an account and is now staff/)).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: /Demo Parent/ })).toBeInTheDocument();
    await user.type(screen.getByLabelText(/Their email address/), "New.Teacher@School.org");
    await user.click(screen.getByRole("button", { name: /^Add to / }));
    expect(await screen.findByText(/Invitation saved for new\.teacher@school\.org/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Waiting to register" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Cancel the invitation for new.teacher@school.org" }));
    expect(await screen.findByText("Invitation for new.teacher@school.org cancelled.")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Waiting to register" })).toBeNull();
    vi.spyOn(window, "confirm").mockReturnValue(true);
    await user.click(screen.getByRole("button", { name: /^Remove Demo Therapist from / }));
    expect(await screen.findByText(/Demo Therapist is no longer staff/)).toBeInTheDocument();
    expect(screen.queryByRole("rowheader", { name: /Demo Therapist/ })).toBeNull();
  });
});

describe("check-ins and breaks", () => {
  it("asks how the learner feels, offers a break with movement ideas, and a help card for a grown-up", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    expect(await screen.findByRole("heading", { name: "How are you feeling?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Worried" }));
    await user.click(await screen.findByRole("button", { name: "A quiet break first" }));
    expect(await screen.findByRole("heading", { name: "Take a break. Stay as long as you like." })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Stretch up high" }));
    expect(screen.getByRole("status")).toHaveTextContent(/Reach your arms up high/);
    await user.click(screen.getByRole("button", { name: "I'm ready" }));
    expect(await screen.findByRole("heading", { name: "Hello, Brave Meerkat" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "I need help" }));
    expect(await screen.findByRole("heading", { name: "I would like some help, please." })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(await screen.findByRole("heading", { name: "Hello, Brave Meerkat" })).toBeInTheDocument();
    // Energy is checked before every second activity, not before the first
    await user.click(screen.getByRole("button", { name: "Thinking Lab" }));
    for (let i = 0; i < 2; i++) {
      await user.click(await screen.findByRole("button", { name: /^Light the Village\./ }));
      await user.click(await screen.findByRole("button", { name: "Back to games" }));
    }
    expect(screen.queryByRole("heading", { name: "How's your battery?" })).toBeNull();
    await user.click(await screen.findByRole("button", { name: /^Light the Village\./ }));
    expect(await screen.findByRole("heading", { name: "How's your battery?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Low" }));
    await user.click(screen.getByRole("button", { name: "Take a break first" }));
    await user.click(await screen.findByRole("button", { name: "I'm ready" }));
    expect(await screen.findByRole("heading", { name: "How do you want to start?" })).toBeInTheDocument(); // the game starts after the break
    expect(screen.getByText("Light the Village")).toBeInTheDocument();
  });
});

describe("talk board", () => {
  it("is in reach on every learner screen, says the picture tapped, and 'I feel unsafe' gets help", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    expect(await screen.findByRole("button", { name: "Talk board" })).toBeInTheDocument(); // even on "How are you feeling?"
    await user.click(await screen.findByRole("button", { name: "Skip" }));
    await user.click(screen.getByRole("button", { name: "Thinking Lab" }));
    await user.click(await screen.findByRole("button", { name: /^Light the Village\./ }));
    await user.click(screen.getByRole("button", { name: "Talk board" })); // mid-game
    const board = within(await screen.findByRole("dialog", { name: "Talk board" }));
    await user.click(board.getByRole("button", { name: "I need the toilet" }));
    expect(board.getByRole("status")).toHaveTextContent("I need the toilet");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: "Talk board" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Talk board" }));
    await user.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "I feel unsafe" }));
    expect(await screen.findByText(/You did the right thing/)).toBeInTheDocument();
    expect((await store.kv.all("concerns"))[0]).toMatchObject({ where: "talk board" });
  });
});

describe("my character", () => {
  it("lets the learner make a character that waves on their home, and sends it for their family and team", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" }));
    await user.click(screen.getByRole("button", { name: "Make my character" }));
    expect(await screen.findByRole("heading", { name: "Make your character" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /^Sky watcher/ }));
    await user.click(screen.getByRole("button", { name: "Robot" }));
    expect(screen.queryByRole("group", { name: "Skin tone" })).toBeNull(); // robots have no skin or hair
    await user.clear(screen.getByLabelText("Name for your character"));
    await user.type(screen.getByLabelText("Name for your character"), "Zuzu<b>!");
    expect(screen.getByLabelText("Name for your character")).toHaveValue("Zuzub"); // only letters, numbers, spaces
    await user.click(screen.getByRole("button", { name: "I like it" }));
    await user.click(await screen.findByRole("button", { name: "Wave and say hello, Zuzub" }));
    expect(screen.getByText("Hi, I'm Zuzub!")).toBeInTheDocument();
    expect((await store.kv.all("learner_settings"))[0]).toMatchObject({ avatar: { base: "robot", name: "Zuzub", prop: "telescope" } });
    expect((await store.kv.outbox()).some(e => e.table === "learner_settings")).toBe(true); // goes to the server for the family and team
  });
});

describe("My way on every device", () => {
  it("sends the learner's choices for their other devices, and applies choices made elsewhere", async () => {
    const user = start();
    await store.receive("learner_settings", [{ id: DEMO.kid, adaptAuto: true, adaptOff: {}, levels: {}, decisions: {}, log: [], prefs: { size: "larger", grey: true } }]);
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" }));
    await waitFor(() => expect(document.documentElement.hasAttribute("data-grey")).toBe(true)); // chosen on another device
    await user.click(screen.getByRole("button", { name: /My way/ }));
    await user.click(screen.getByRole("checkbox", { name: "Calm mode: fewer things on the screen" }));
    const sent = (await store.kv.outbox()).filter(e => e.table === "learner_settings").pop()!;
    expect(sent.row).toEqual({ id: DEMO.kid, prefs: expect.objectContaining({ calm: true, grey: true, size: "larger" }) }); // only what changed
  });
});

describe("privacy and deleting a profile", () => {
  it("shows the privacy notice before a child is added, and lets the family delete their child's profile", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: "Add a child" }));
    await user.click(await screen.findByText(/How we look after your child's information/));
    expect(screen.getByText(/Paris, France/)).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /I have read how 2to.iQ looks after their information/ })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /^Open Quiet River/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    await user.click(screen.getByRole("button", { name: "Delete Quiet River's profile" }));
    const confirm = screen.getByRole("button", { name: "Delete for ever" });
    expect(confirm).toBeDisabled();
    await user.type(screen.getByLabelText("To confirm, type Quiet River"), "quiet river");
    await user.click(confirm);
    expect(await screen.findByRole("heading", { name: "Your children" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Open Quiet River/ })).toBeNull();
    expect((await store.kv.all("learners")).map(l => l.nickname)).toEqual(["Brave Meerkat"]);
  });
  it("doesn't offer deleting to the team", async () => {
    const user = start();
    await signInDemo(user, "Demo specialist");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Team" }));
    expect(screen.queryByRole("button", { name: /Delete .* profile/ })).toBeNull();
  });
});

describe("adding people to a child's team", () => {
  it("lets the family add a specialist by email, invite someone new, cancel it, and take someone off", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Quiet River/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    const email = screen.getByRole("textbox", { name: /Their email address/ });
    await user.type(email, "therapist@example.org");
    await user.click(screen.getByRole("button", { name: "Add to team" }));
    expect(await screen.findByText("Added to Quiet River's team.")).toBeInTheDocument();
    expect(await screen.findByText("Demo Therapist")).toBeInTheDocument();
    await user.type(email, "parent@example.org");
    await user.click(screen.getByRole("button", { name: "Add to team" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("your own email");
    await user.clear(email); await user.type(email, "New.Person@example.org");
    await user.click(screen.getByRole("button", { name: "Add to team" }));
    expect(await screen.findByText(/Invitation saved/)).toBeInTheDocument();
    await user.click(await screen.findByRole("button", { name: "Cancel the invitation for new.person@example.org" }));
    await waitFor(() => expect(screen.queryByRole("button", { name: /Cancel the invitation/ })).not.toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: "Remove from team" }));
    await user.click(screen.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(screen.queryByText("Demo Therapist")).not.toBeInTheDocument());
  });
});

// Age guides presentation only: it never sets a learner's level or limits the levels an adult can choose.
describe("levels chosen by adults, not by age", () => {
  const levelOptions = () => [...(screen.getByLabelText("Level *") as HTMLSelectElement).options].map(o => o.textContent);
  it("offers every level at every age when adding a child, and Not sure yet leaves every subject waiting", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: "Add a child" }));
    for (const age of ["early", "child", "teen", "adult"]) {
      await user.selectOptions(screen.getByLabelText("Age"), age);
      expect(levelOptions(), age).toEqual(["Choose…", "Not sure yet", "Early years", "Grade R", ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(g => `Grade ${g}`), "Adult learning"]);
    }
    await user.type(screen.getByLabelText(/^Nickname/), "Steady Kudu");
    await user.selectOptions(screen.getByLabelText("Level *"), "not-sure");
    await user.selectOptions(screen.getByLabelText("Curriculum *"), "CAPS-SID");
    await user.selectOptions(screen.getByLabelText("Your relationship to the child *"), "parent");
    await user.click(screen.getByRole("checkbox", { name: /I am this child's parent or guardian/ }));
    await user.click(screen.getByRole("button", { name: "Add child" }));
    const card = (await screen.findByRole("heading", { name: "Steady Kudu" })).closest("article")!;
    expect(await within(card as HTMLElement).findByText(/Levels to choose/)).toBeInTheDocument();
    expect(within(card as HTMLElement).getByText(/, Level not chosen yet$/)).toBeInTheDocument(); // never a blank after the curriculum
    const kudu = (await store.kv.all("learners")).find(l => l.nickname === "Steady Kudu")!;
    expect(kudu.level).toBe("");
    expect(Object.values((await store.kv.all("learner_settings")).find(x => x.id === kudu.id)!.levels)).toEqual([-100, -100, -100, -100, -100, -100]);
  });
  it("lets an adult set subjects separately, use one level for all, leave one unassigned, and see the history", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Quiet River/ })); // 13 to 18, Grade 9
    await user.click(screen.getByRole("tab", { name: "Levels" }));
    expect(await screen.findByText("Level when added: Grade 9.")).toBeInTheDocument();
    await user.selectOptions(await screen.findByLabelText("Maths"), "3"); // any level, whatever the age
    await user.selectOptions(screen.getByLabelText("Life skills"), "unassigned");
    await user.click(screen.getByRole("button", { name: "Save levels" }));
    expect(await screen.findByText("Levels saved.")).toBeInTheDocument();
    const settings = async () => (await store.kv.all("learner_settings")).find(x => x.id === DEMO.teen)!;
    expect((await settings()).levels).toEqual({ maths: 3, life: -100 }); // language and the rest follow the main level
    await user.click(screen.getByText("Use one level for every subject"));
    await user.selectOptions(screen.getByLabelText("Level for every subject"), "7");
    await user.click(screen.getByRole("button", { name: "Use for every subject" }));
    expect(await screen.findByText("Every subject: Grade 7.")).toBeInTheDocument();
    expect(Object.values((await settings()).levels).every(v => v === 7)).toBe(true);
    await user.click(screen.getByText(/History of changes/));
    expect(screen.getByText(/Levels: Maths Grade 3, Life skills not chosen yet \(Demo Parent\)/)).toBeInTheDocument();
    expect(screen.getByText(/Levels: every subject Grade 7 \(Demo Parent\)/)).toBeInTheDocument();
  });
  it("keeps lessons already in a plan, and offers new lessons only for subjects with a level", async () => {
    const parent = store.as((await store.account(DEMO.parent))!);
    await parent.changeLevels(DEMO.teen, { maths: 9 }, "Levels: Maths Grade 9");
    const maths = lessonsIn(CATALOGUE, "maths", 9, { curriculum: "CAPS" }).units[0]!;
    await parent.setPlan(DEMO.teen, [{ key: `u:${maths.id}`, pic: "📚", label: maths.title }]);
    await parent.changeLevels(DEMO.teen, { maths: -100 }, "Levels: Maths not chosen yet"); // the subject is unassigned afterwards
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Quiet River/ }));
    await user.click(screen.getByRole("tab", { name: "Next session" }));
    const plan = await screen.findByRole("list", { name: "Quiet River's plan for next session" });
    expect(within(plan).getByText(maths.title)).toBeInTheDocument(); // the adult's planned lesson is kept
    const offered = [...(screen.getByLabelText("Add a step") as HTMLSelectElement).querySelectorAll("optgroup[label^='Lessons'] option")].map(o => o.textContent ?? "");
    expect(offered.length).toBeGreaterThan(0);
    expect(offered.some(o => o.startsWith("Mathematics:"))).toBe(false); // no new maths lessons while maths has no level
    expect(screen.getByText(/maths not chosen yet/)).toBeInTheDocument();
  });
});

// Explore: a third way into the same activities, by learning domain. Back always returns to the domain page.
describe("Explore", () => {
  it("lets a learner find a domain, open a lesson and a game from it, and come back to the same domain each time", async () => {
    const parent = store.as((await store.account(DEMO.parent))!);
    await parent.changeLevels(DEMO.kid, { maths: 3 }, "Levels: Maths Grade 3");
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" })); // "How are you feeling?"
    // Learn | Thinking Lab | Explore, in that order
    const order = screen.getAllByRole("button").map(b => b.textContent).filter(t => ["Learn", "Thinking Lab", "Explore"].includes(t ?? ""));
    expect(order).toEqual(["Learn", "Thinking Lab", "Explore"]);
    await user.click(screen.getByRole("button", { name: "Explore" }));
    expect(await screen.findByRole("heading", { name: "Choose your adventure" })).toHaveFocus(); // 7 to 12: the Adventure look; each new Explore screen focuses its heading
    await user.click(screen.getByRole("button", { name: "Logical & Analytical" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Logical & Analytical" })).toHaveFocus();
    // A lesson from the maths group, and back
    const maths = screen.getByRole("region", { name: "Maths" });
    await user.click(within(maths).getAllByRole("button")[0]!);
    await screen.findByRole("button", { name: "Begin" }); // the lesson has opened
    await user.click(screen.getByRole("button", { name: "Back to Explore" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Logical & Analytical" })).toHaveFocus();
    // A game, and back: its return button names the domain the learner came from
    await user.click(screen.getByRole("button", { name: "Light the Village" }));
    await user.click(await screen.findByRole("button", { name: "Back to Logical & Analytical" })); // from the challenge choice
    expect(await screen.findByRole("heading", { level: 1, name: "Logical & Analytical" })).toHaveFocus();
    // Subjects without a level wait; the learner's other subjects still have no invented level
    expect(screen.getByRole("status")).toHaveTextContent("Some lessons are waiting until a level is chosen.");
    // A game from another domain, through the game's first screen: back to that exact domain
    await user.click(screen.getByRole("button", { name: "Communication & Expression" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Communication & Expression" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Story Weaver" }));
    await user.click(await screen.findByRole("button", { name: "Good" })); // the energy check before every second activity
    await user.click(await screen.findByRole("button", { name: "Easier start" }));
    await screen.findByRole("button", { name: "Begin" });
    expect(screen.queryByRole("button", { name: "Back to games" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Back to Communication & Expression" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Communication & Expression" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Back to Explore" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Choose your adventure" })).toHaveFocus();
    await user.click(await screen.findByRole("button", { name: "Home" }));
    expect(await screen.findByRole("heading", { name: "Hello, Brave Meerkat" })).toBeInTheDocument();
    // The same game from Thinking Lab keeps its usual wording and returns to Thinking Lab
    await user.click(screen.getByRole("button", { name: "Thinking Lab" }));
    await user.click(await screen.findByRole("button", { name: /^Light the Village\./ }));
    await user.click(await screen.findByRole("button", { name: "Easier start" }));
    await screen.findByRole("button", { name: "Begin" });
    expect(screen.queryByRole("button", { name: /^Back to (Logical|Communication|Explore)/ })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Back to games" }));
    expect(await screen.findByRole("heading", { name: "Choose a game" })).toBeInTheDocument();
  });
  it("uses the look the learner chose in My way, within one band of their age group", async () => {
    const user = start();
    await signInDemo(user, "Demo parent");
    await user.click(await screen.findByRole("button", { name: /^Open Brave Meerkat/ }));
    await user.click(screen.getByRole("tab", { name: "Sharing" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await user.click(await screen.findByRole("button", { name: "I'm a learner" }));
    await user.click(await screen.findByRole("button", { name: "Brave Meerkat" }));
    for (const p of ["lion", "star", "moon"]) await user.click(screen.getByRole("button", { name: p }));
    await user.click(await screen.findByRole("button", { name: "Skip" }));
    await user.click(screen.getByRole("button", { name: /My way/ }));
    expect(screen.queryByRole("button", { name: "Mature" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Modern" }));
    await user.click(screen.getByRole("button", { name: "Done" }));
    await user.click(screen.getByRole("button", { name: "Explore" }));
    expect(await screen.findByText("Pick a way of thinking.")).toBeInTheDocument();
  });
});
