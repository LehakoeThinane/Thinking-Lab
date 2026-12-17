import { beforeEach, describe, expect, it } from "vitest";
import { AccessDenied, DEMO, LocalStore, MemoryKv, seedDemo, sync, type OutboxEntry, type Transport } from "./index";

let store: LocalStore;
const who = async (id: string) => store.as((await store.account(id))!);
beforeEach(async () => { store = new LocalStore(new MemoryKv()); await seedDemo(store); });

describe("access", () => {
  it("shows each adult only the learners they may see", async () => {
    expect((await (await who(DEMO.parent)).learners()).map(l => l.nickname)).toEqual(["Brave Meerkat", "Quiet River"]);
    expect((await (await who(DEMO.specialist)).learners()).map(l => l.nickname)).toEqual(["Brave Meerkat"]);
    expect(await (await who(DEMO.admin)).learners()).toEqual([]);
  });
  it("keeps health records to the family and team members granted health access", async () => {
    expect(await (await who(DEMO.specialist)).medications(DEMO.kid)).toHaveLength(1);
    await expect((await who(DEMO.therapist)).medications(DEMO.kid)).rejects.toBeInstanceOf(AccessDenied);
    await expect((await who(DEMO.specialist)).addMedication(DEMO.kid, { name: "X", dose: "1 mg", schedule: "", reason: "" })).rejects.toBeInstanceOf(AccessDenied);
  });
  it("hides health records from the whole team when the family withdraws health consent", async () => {
    await (await who(DEMO.parent)).setConsent(DEMO.kid, { health: false });
    await expect((await who(DEMO.specialist)).medications(DEMO.kid)).rejects.toBeInstanceOf(AccessDenied);
  });
});

describe("family diary", () => {
  it("shares only with authorised team members and checks consent again on each read", async () => {
    const parent = await who(DEMO.parent), clinician = await who(DEMO.specialist);
    await parent.addDiaryEntry(DEMO.kid, { mood: " Calm ", helped: "A quiet corner" });
    expect((await clinician.healthLog(DEMO.kid))[0]?.text).toBe("Daily diary\nMood: Calm\nWhat helped: A quiet corner");
    expect((await store.kv.outbox()).map(e => e.table)).toEqual(["health_log"]);
    await expect(clinician.addDiaryEntry(DEMO.kid, { sleep: "Less" })).rejects.toBeInstanceOf(AccessDenied);
    await expect((await who(DEMO.therapist)).healthLog(DEMO.kid)).rejects.toBeInstanceOf(AccessDenied);
    await parent.setHealthAccess(DEMO.kid, DEMO.specialist, false);
    await expect(clinician.healthLog(DEMO.kid)).rejects.toBeInstanceOf(AccessDenied);
    await parent.setHealthAccess(DEMO.kid, DEMO.specialist, true);
    await parent.setConsent(DEMO.kid, { health: false });
    await expect(clinician.healthLog(DEMO.kid)).rejects.toBeInstanceOf(AccessDenied);
    expect((await parent.healthLog(DEMO.kid))[0]?.text).toContain("Calm");
  });
  it("rejects empty or oversized entries before queueing", async () => {
    const parent = await who(DEMO.parent);
    await expect(parent.addDiaryEntry(DEMO.kid, { hard: " " })).rejects.toThrow("Add one detail");
    await expect(parent.addDiaryEntry(DEMO.kid, { hard: "a".repeat(1000) })).rejects.toThrow("Shorten");
    expect(await store.kv.outbox()).toEqual([]);
  });
});

describe("support plan", () => {
  it("is written by the team, and the family sees goals and shared notes only", async () => {
    const parent = await who(DEMO.parent), specialist = await who(DEMO.specialist);
    await expect(parent.addGoal(DEMO.kid, { text: "Anything", area: "Communication" })).rejects.toBeInstanceOf(AccessDenied);
    const g = await specialist.addGoal(DEMO.kid, { text: "Waits for a turn in a game", area: "Social and emotional" });
    await specialist.observe(DEMO.kid, g.id, "alone", "Waited twice without a prompt.");
    expect((await parent.goals(DEMO.kid)).find(x => x.id === g.id)!.status).toBe("doing"); // seen done alone: now being worked on
    expect((await parent.notes(DEMO.kid)).map(n => n.shareFamily)).toEqual([true]);
    expect(await specialist.notes(DEMO.kid)).toHaveLength(2);
  });
});

describe("offline first", () => {
  it("saves every change on the device and queues it for the server", async () => {
    const parent = await who(DEMO.parent);
    await parent.addMedication(DEMO.kid, { name: "Sleep drops (made up)", dose: "2 drops", schedule: "Bedtime", reason: "" });
    expect((await parent.medications(DEMO.kid)).map(m => m.name)).toContain("Sleep drops (made up)");
    expect((await parent.healthLog(DEMO.kid))[0]!.text).toBe("Started Sleep drops (made up), 2 drops, Bedtime");
    expect((await store.kv.outbox()).map(e => e.table)).toEqual(["medications", "health_log"]);
  });
  it("counts unread messages until they are read", async () => {
    const parent = await who(DEMO.parent), specialist = await who(DEMO.specialist);
    await parent.send(DEMO.kid, "Slept badly last night.");
    expect(await specialist.unread(DEMO.kid)).toBe(1); // the demo specialist has read the earlier messages
    await specialist.markRead(DEMO.kid);
    expect(await specialist.unread(DEMO.kid)).toBe(0);
  });
});

describe("sync", () => {
  const fakeServer = (refuse: string[] = []): Transport & { got: OutboxEntry[] } => {
    const got: OutboxEntry[] = [];
    return { got,
      async push(batch) { got.push(...batch); return { applied: batch.filter(e => !refuse.includes(e.table)).map(e => e.id), rejected: batch.filter(e => refuse.includes(e.table)).map(e => ({ id: e.id, reason: "not allowed" })) }; },
      async pull() { return { changes: { messages: [{ id: "srv-1", learnerId: DEMO.kid, fromId: DEMO.specialist, fromName: "Demo Specialist", fromRole: "specialist", audience: "team", body: "From the server", createdAt: "2026-11-12T08:00:00Z", readBy: [] }] }, cursor: "2026-11-12T08:00:00Z" }; } };
  };
  it("sends the outbox, empties it, and stores what the server sends back", async () => {
    await (await who(DEMO.parent)).send(DEMO.kid, "Hello team");
    const server = fakeServer(), res = await sync(store, server);
    expect(res).toMatchObject({ sent: 1, received: 1, pending: 0 });
    expect((await (await who(DEMO.parent)).messages(DEMO.kid)).map(m => m.body)).toContain("From the server");
    expect(await store.kv.getMeta("cursor")).toBe("2026-11-12T08:00:00Z");
  });
  it("keeps everything queued when the network fails", async () => {
    await (await who(DEMO.parent)).send(DEMO.kid, "Hello team");
    await expect(sync(store, { push: async () => { throw new Error("offline"); }, pull: async () => ({ changes: {}, cursor: "x" }) })).rejects.toThrow("offline");
    expect(await store.kv.outbox()).toHaveLength(1);
  });
  it("reports changes the server refused instead of retrying them forever", async () => {
    await (await who(DEMO.parent)).send(DEMO.kid, "Hello team");
    const res = await sync(store, fakeServer(["messages"]));
    expect(res.rejected).toHaveLength(1);
    expect(res.pending).toBe(0);
  });
});

describe("levels and game challenge", () => {
  const lastRow = async () => ((await store.kv.outbox()).at(-1)!.row) as unknown as Record<string, unknown>;
  it("sends only the subjects that changed, keeps the three states apart, and never touches attempts", async () => {
    const parent = await who(DEMO.parent), attempts = (await parent.attempts(DEMO.kid)).length;
    const st = await parent.changeLevels(DEMO.kid, { maths: 3, life: -100 }, "Levels: Maths Grade 3, Life skills not chosen yet");
    expect(st.levels).toMatchObject({ maths: 3, life: -100 });
    expect(await lastRow()).toMatchObject({ levelChanges: { maths: 3, life: -100 }, log: [{ text: "Levels: Maths Grade 3, Life skills not chosen yet", by: "Demo Parent" }] });
    const back = await parent.changeLevels(DEMO.kid, { maths: "main" }, "Levels: Maths follows the main level");
    expect("maths" in back.levels).toBe(false);
    expect((await lastRow()).levelChanges).toEqual({ maths: "main" });
    expect((await parent.attempts(DEMO.kid)).length).toBe(attempts);
  });
  it("lets the family and team set the game challenge, for all games or one, and refuses anything else", async () => {
    const parent = await who(DEMO.parent), specialist = await who(DEMO.specialist);
    await parent.changeGameChallenge(DEMO.kid, { all: "gentler" }, "Thinking Lab challenge: all games easier start");
    expect((await lastRow()).gameChallengeChanges).toEqual({ all: "gentler" });
    const st = await specialist.changeGameChallenge(DEMO.kid, { light: "challenging" }, "Thinking Lab challenge: Light the Village more of a challenge");
    expect(st.gameChallenge).toEqual({ all: "gentler", light: "challenging" });
    expect((await parent.changeGameChallenge(DEMO.kid, { all: "unset" }, "Thinking Lab challenge: all games, the learner chooses")).gameChallenge).toEqual({ light: "challenging" });
    await expect(parent.changeGameChallenge(DEMO.kid, { chess: "gentler" }, "x")).rejects.toThrow();
    await expect(parent.changeGameChallenge(DEMO.kid, { all: "hard" as never }, "x")).rejects.toThrow();
    await expect((await who(DEMO.admin)).changeGameChallenge(DEMO.kid, { all: "gentler" }, "x")).rejects.toBeInstanceOf(AccessDenied);
  });
  it("gives a learner's own space no way to change levels or the game challenge", async () => {
    const space = await store.learnerSpace((await store.account(DEMO.parent))!, DEMO.kid);
    for (const m of ["changeLevels", "changeGameChallenge", "changeSettings"]) expect(m in space, m).toBe(false);
  });
});

describe("daily records", () => {
  it("keeps one mark per school day and checks teacher access offline", async () => {
    const teacher = await who(DEMO.teacher), parent = await who(DEMO.parent);
    await teacher.markAttendance(DEMO.kid, "2026-10-09", "late");
    await teacher.markAttendance(DEMO.kid, "2026-10-09", "present");
    expect(await parent.attendance(DEMO.kid)).toEqual([expect.objectContaining({ mark: "present", by: DEMO.teacher })]);
    await expect(teacher.markAttendance(DEMO.kid, "2026-02-30", "late")).rejects.toThrow("school day");
    await expect(parent.markAttendance(DEMO.kid, "2026-10-09", "late")).rejects.toBeInstanceOf(AccessDenied);
    await parent.setConsent(DEMO.kid, { share: false });
    await expect(teacher.attendance(DEMO.kid)).rejects.toBeInstanceOf(AccessDenied);
  });
  it("allows family and authorised teacher observations while keeping specialists read-only", async () => {
    const teacher = await who(DEMO.teacher), parent = await who(DEMO.parent), clinician = await who(DEMO.specialist);
    const note = { before: "Bell", happened: "Asked for quiet", helped: "Walk" };
    await parent.addBehaviour(DEMO.kid, note);
    await expect(teacher.addBehaviour(DEMO.kid, note)).rejects.toBeInstanceOf(AccessDenied);
    await expect(clinician.addBehaviour(DEMO.kid, note)).rejects.toBeInstanceOf(AccessDenied);
    await parent.setHealthAccess(DEMO.kid, DEMO.teacher, true);
    await teacher.addBehaviour(DEMO.kid, note);
    expect(await clinician.behaviour(DEMO.kid)).toHaveLength(2);
    await parent.setConsent(DEMO.kid, { health: false });
    await expect(clinician.behaviour(DEMO.kid)).rejects.toBeInstanceOf(AccessDenied);
    await expect(teacher.addBehaviour(DEMO.kid, note)).rejects.toBeInstanceOf(AccessDenied);
    expect(await parent.behaviour(DEMO.kid)).toHaveLength(2);
  });
});
