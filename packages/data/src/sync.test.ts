import { describe, expect, it } from "vitest";
import { DEMO, seedDemo } from "./demo";
import { MemoryKv } from "./kv";
import { LocalStore } from "./store";
import { sync, type Changes, type Transport } from "./sync";

const transport = (changes: Changes): Transport => ({ push: async b => ({ applied: b.map(e => e.id), rejected: [] }), pull: async () => ({ changes, cursor: "2026-11-12T00:00:00Z" }) });
const mine = async (store: LocalStore, t: "learners" | "messages" | "medications" | "health_log" | "goals" | "learner_settings") =>
  ((await store.kv.all(t)) as { id: string; learnerId?: string }[]).map(r => r.learnerId ?? r.id);

describe("when access ends", () => {
  it("removes a learner's records from the device once the family stops sharing them", async () => {
    const store = new LocalStore(new MemoryKv());
    await seedDemo(store);
    expect(await mine(store, "messages")).toContain(DEMO.kid);
    await sync(store, transport({ visible: { learners: [DEMO.teen], health: [DEMO.teen] } }));
    for (const t of ["learners", "messages", "medications", "health_log", "goals"] as const) expect(await mine(store, t)).not.toContain(DEMO.kid);
    expect(await mine(store, "learners")).toEqual([DEMO.teen]);
  });
  it("removes only health records when health sharing is turned off", async () => {
    const store = new LocalStore(new MemoryKv());
    await seedDemo(store);
    await sync(store, transport({ visible: { learners: [DEMO.kid, DEMO.teen], health: [] } }));
    expect(await mine(store, "messages")).toContain(DEMO.kid);
    expect(await mine(store, "medications")).toEqual([]);
    expect(await mine(store, "health_log")).toEqual([]);
  });
  it("keeps everything when the server doesn't say (an older server)", async () => {
    const store = new LocalStore(new MemoryKv());
    await seedDemo(store);
    const before = (await mine(store, "messages")).length;
    await sync(store, transport({}));
    expect((await mine(store, "messages")).length).toBe(before);
  });
});

// A server like the real one: it sends only what changed since the cursor, and only the learners this person may see.
function server(learners: { id: string; guardian: string; changed: number }[]) {
  let now = 10, user = "";
  const as = (u: string) => { user = u; };
  const t: Transport = {
    push: async b => ({ applied: b.map(e => e.id), rejected: [] }),
    pull: async since => {
      const mineNow = learners.filter(L => L.guardian === user), s = since === null ? -1 : Number(since);
      const rows = mineNow.filter(L => L.changed > s).map(L => ({ id: L.id, orgId: "o", nickname: L.id, cohort: "child", curriculum: "CAPS", level: "Grade 4", guardianIds: [L.guardian], team: [],
        consent: { guardian: true, support: false, share: false, health: false, law: "POPIA", updatedAt: "" } }));
      return { changes: { learners: rows, visible: { learners: mineNow.map(L => L.id), health: [] } } as Changes, cursor: String(++now) };
    }
  };
  return { as, t };
}

describe("when different people sign in on the same device", () => {
  it("brings back a family's children after someone else used the device", async () => {
    const store = new LocalStore(new MemoryKv()), srv = server([{ id: "thandi", guardian: "mum", changed: 1 }, { id: "sipho", guardian: "teacher", changed: 1 }]);
    srv.as("mum"); await sync(store, srv.t, "mum");
    expect(await mine(store, "learners")).toEqual(["thandi"]);
    srv.as("teacher"); await sync(store, srv.t, "teacher");
    expect(await mine(store, "learners")).toEqual(["sipho"]); // the other person sees only their own learners
    srv.as("mum"); await sync(store, srv.t, "mum");
    expect(await mine(store, "learners")).toEqual(["thandi"]); // nothing changed on the server, but Thandi must come back
  });
  it("still asks only for changes when the same person syncs again", async () => {
    const store = new LocalStore(new MemoryKv()), srv = server([{ id: "thandi", guardian: "mum", changed: 1 }]);
    const seen: (string | null)[] = [], t: Transport = { ...srv.t, pull: since => { seen.push(since); return srv.t.pull(since); } };
    srv.as("mum"); await sync(store, t, "mum"); await sync(store, t, "mum");
    expect(seen).toEqual([null, "11"]);
  });
});
