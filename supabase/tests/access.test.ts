import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { adult, as, freshDb } from "./db";

// The database itself refuses what a person may not see or change, even if the app has a bug (docs/system-design.md, section 11).
const PARENT = "00000000-0000-4000-8000-000000000001", OTHER_PARENT = "00000000-0000-4000-8000-000000000002";
const SPECIALIST = "00000000-0000-4000-8000-000000000003", STRANGER = "00000000-0000-4000-8000-000000000004";
const uuid = (n: number) => `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const CONSENT = JSON.stringify({ relationship: "parent", purposes: ["learning records"], wording: "test" });
let db: PGlite, kid = "";

const push = (who: string, entries: unknown[]) => as(db, who, q => q<{ r: { applied: string[]; rejected: { id: string; reason: string }[] } }>("select public.sync_push($1::jsonb) as r", [JSON.stringify(entries)])).then(r => r[0]!.r);
const pull = (who: string) => as(db, who, q => q<{ r: { changes: Record<string, { id: string }[]> } }>("select public.sync_pull(null) as r")).then(r => r[0]!.r.changes);

beforeAll(async () => {
  db = await freshDb();
  await adult(db, PARENT, "Demo Parent"); await adult(db, OTHER_PARENT, "Other Parent");
  await adult(db, SPECIALIST, "Demo Specialist"); await adult(db, STRANGER, "Stranger");
  kid = await as(db, PARENT, async q => (await q<{ id: string }>("select public.register_learner('Brave Meerkat', 'child', 'D-CAPS', 'Foundation level', '" + CONSENT + "'::jsonb) as id"))[0]!.id);
  await as(db, OTHER_PARENT, q => q("select public.register_learner('Calm Owl', 'child', 'CAPS', 'Grade 3', '" + CONSENT + "'::jsonb)"));
  await as(db, PARENT, async q => {
    await q("update public.learner_consent set share = true, updated_by = $2 where learner_id = $1", [kid, PARENT]);
    await q("insert into public.learner_team (learner_id, user_id, granted_by) values ($1, $2, $3)", [kid, SPECIALIST, PARENT]);
  });
});

describe("learners", () => {
  it("are visible to their guardian and the specialist they were shared with, and nobody else", async () => {
    const names = (who: string) => as(db, who, q => q<{ nickname: string }>("select nickname from public.learners order by nickname")).then(r => r.map(x => x.nickname));
    expect(await names(PARENT)).toEqual(["Brave Meerkat"]);
    expect(await names(OTHER_PARENT)).toEqual(["Calm Owl"]);
    expect(await names(SPECIALIST)).toEqual(["Brave Meerkat"]);
    expect(await names(STRANGER)).toEqual([]);
  });
  it("stop being visible to the team when the family withdraws sharing consent", async () => {
    await as(db, PARENT, q => q("update public.learner_consent set share = false, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    expect(await as(db, SPECIALIST, q => q("select id from public.learners"))).toEqual([]);
    await as(db, PARENT, q => q("update public.learner_consent set share = true, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    expect(await as(db, SPECIALIST, q => q("select id from public.learners"))).toHaveLength(1);
  });
  it("can't be shared or have consent changed by anyone but the family", async () => {
    await expect(as(db, SPECIALIST, q => q("insert into public.learner_team (learner_id, user_id, granted_by) values ($1, $2, $2)", [kid, STRANGER]))).rejects.toThrow(/row-level security/);
    await as(db, SPECIALIST, q => q("update public.learner_consent set health = true where learner_id = $1", [kid]));
    expect((await as(db, PARENT, q => q<{ health: boolean }>("select health from public.learner_consent where learner_id = $1", [kid])))[0]!.health).toBe(false);
  });
});

describe("messages", () => {
  it("are stamped with the real sender, whatever the device claims", async () => {
    const res = await push(PARENT, [{ id: uuid(1), table: "messages", row: { id: uuid(2), learnerId: kid, fromName: "Head of Department", fromRole: "org_admin", audience: "team", body: "Slept badly last night.", createdAt: new Date().toISOString(), readBy: [PARENT] } }]);
    expect(res.applied).toEqual([uuid(1)]);
    const [m] = await as(db, SPECIALIST, q => q<{ from_name: string; from_role: string }>("select from_name, from_role from public.messages"));
    expect(m).toEqual({ from_name: "Demo Parent", from_role: "guardian" });
  });
  it("can't be sent about a learner the sender can't see", async () => {
    const res = await push(STRANGER, [{ id: uuid(3), table: "messages", row: { id: uuid(4), learnerId: kid, audience: "team", body: "Hello", createdAt: new Date().toISOString(), readBy: [] } }]);
    expect(res.applied).toEqual([]);
    expect(res.rejected[0]!.reason).toMatch(/row-level security/);
  });
  it("are applied once even when the device sends the same change twice", async () => {
    const entry = { id: uuid(5), table: "messages", row: { id: uuid(6), learnerId: kid, audience: "team", body: "Twice?", createdAt: new Date().toISOString(), readBy: [SPECIALIST] } };
    await push(SPECIALIST, [entry]);
    expect((await push(SPECIALIST, [entry])).applied).toEqual([uuid(5)]);
    expect(await as(db, PARENT, q => q("select id from public.messages where body = 'Twice?'"))).toHaveLength(1);
  });
});

describe("health records", () => {
  const med = () => ({ id: uuid(10), learnerId: kid, name: "Example medicine", dose: "10 mg", schedule: "Mornings", reason: "", startedOn: "2026-11-12", stoppedOn: null }); // built once the learner exists
  it("are entered by the family only", async () => {
    expect((await push(SPECIALIST, [{ id: uuid(11), table: "medications", row: med() }])).rejected).toHaveLength(1);
    expect((await push(PARENT, [{ id: uuid(12), table: "medications", row: med() }])).applied).toEqual([uuid(12)]);
  });
  it("reach the specialist only with health consent and health access granted to them", async () => {
    const meds = () => as(db, SPECIALIST, q => q("select name from health.medications"));
    expect(await meds()).toEqual([]);
    await as(db, PARENT, q => q("update public.learner_consent set health = true, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    expect(await meds()).toEqual([]); // consent alone isn't enough
    await as(db, PARENT, q => q("update public.learner_team set health_access = true where learner_id = $1 and user_id = $2", [kid, SPECIALIST]));
    expect(await meds()).toEqual([{ name: "Example medicine" }]);
    expect(await as(db, STRANGER, q => q("select name from health.medications"))).toEqual([]);
    expect(await as(db, OTHER_PARENT, q => q("select name from health.medications"))).toEqual([]);
  });
  it("leave an audit trail that nobody can read through the API", async () => {
    expect((await db.query("select count(*)::int as n from public.audit_log where table_name = 'health.medications'")).rows).toEqual([{ n: 1 }]);
    await expect(as(db, PARENT, q => q("select * from public.audit_log"))).rejects.toThrow(/permission denied/);
  });
});

describe("attempts", () => {
  it("are recorded once by the learner's team, and seen only by people who can see the learner", async () => {
    const a = { id: uuid(20), learnerId: kid, activityId: "light", status: "alone", mode: "placed mirrors", hints: 0, flags: null, reflection: "I planned", occurredAt: "2026-11-12T08:00:00Z" };
    expect((await push(PARENT, [{ id: uuid(21), table: "attempts", row: a }, { id: uuid(22), table: "attempts", row: a }])).applied).toHaveLength(2);
    expect(await as(db, SPECIALIST, q => q("select activity_id from public.attempts"))).toEqual([{ activity_id: "light" }]);
    expect(await as(db, OTHER_PARENT, q => q("select activity_id from public.attempts"))).toEqual([]);
    expect((await push(STRANGER, [{ id: uuid(23), table: "attempts", row: { ...a, id: uuid(24) } }])).rejected).toHaveLength(1);
  });
});

describe("safeguarding concerns", () => {
  const concern = () => ({ id: uuid(30), learnerId: kid, at: "2026-11-12T09:00:00Z", where: "lesson" });
  const concernsFor = (who: string) => as(db, who, q => q<{ nickname: string; status: string; raised_from: string }>("select nickname, status, raised_from from public.safeguarding_concerns()"));
  it("are recorded from the learner's device, but nobody reads them directly", async () => {
    expect((await push(PARENT, [{ id: uuid(31), table: "concerns", row: concern() }])).applied).toEqual([uuid(31)]);
    expect((await push(PARENT, [{ id: uuid(32), table: "concerns", row: concern() }])).applied).toEqual([uuid(32)]); // sent twice, saved once
    expect((await push(STRANGER, [{ id: uuid(33), table: "concerns", row: { ...concern(), id: uuid(34) } }])).rejected).toHaveLength(1);
    await expect(as(db, PARENT, q => q("select * from safeguarding.concerns"))).rejects.toThrow(/permission denied/);
    await expect(as(db, SPECIALIST, q => q("select * from safeguarding.concerns"))).rejects.toThrow(/permission denied/);
  });
  it("reach only a designated safeguarding lead, not other team members or the family", async () => {
    expect(await concernsFor(SPECIALIST)).toEqual([]);
    expect(await concernsFor(PARENT)).toEqual([]);
    const org = (await db.query<{ org_id: string }>("select org_id from public.memberships where user_id = $1", [SPECIALIST])).rows[0];
    const specOrg = org?.org_id ?? (await db.query<{ id: string }>("insert into public.organisations (name, kind) values ('Demo Special School', 'school') returning id")).rows[0]!.id;
    if (!org) await db.query("insert into public.memberships (user_id, org_id, role) values ($1, $2, 'specialist')", [SPECIALIST, specOrg]);
    await db.query("insert into safeguarding.leads (org_id, user_id, appointed_by) values ($1, $2, $2)", [specOrg, SPECIALIST]);
    expect(await concernsFor(SPECIALIST)).toEqual([{ nickname: "Brave Meerkat", status: "open", raised_from: "lesson" }]);
    expect(await concernsFor(STRANGER)).toEqual([]);
  });
  it("log every read, and let the lead record what they did", async () => {
    const reads = await db.query<{ n: number }>("select count(*)::int as n from public.audit_log where action = 'read' and table_name = 'safeguarding.concerns'");
    expect(reads.rows[0]!.n).toBeGreaterThanOrEqual(1);
    await as(db, SPECIALIST, q => q("select public.follow_up_concern($1, 'Spoke with the learner and the class teacher; followed the school policy.')", [uuid(30)]));
    expect(await concernsFor(SPECIALIST)).toEqual([{ nickname: "Brave Meerkat", status: "followed up", raised_from: "lesson" }]);
    await expect(as(db, PARENT, q => q("select public.follow_up_concern($1, 'x')", [uuid(30)]))).rejects.toThrow(/Not allowed/);
  });
  it("leads are appointed only by the organisation's admin", async () => {
    const org = (await db.query<{ org_id: string }>("select org_id from public.memberships where user_id = $1", [SPECIALIST])).rows[0]!.org_id;
    await expect(as(db, PARENT, q => q("select public.set_safeguarding_lead($1, $2, true)", [org, PARENT]))).rejects.toThrow(/Only the organisation's admin/);
  });
});

describe("goals, observations and notes", () => {
  const goal = () => ({ id: uuid(40), learnerId: kid, text: "Follows a 3-step plan without reminders", area: "Logical and Analytical Thinking", status: "todo", target: "", createdAt: "2026-11-12T08:00:00Z" });
  it("are set by the team, not the family", async () => {
    expect((await push(PARENT, [{ id: uuid(41), table: "goals", row: goal() }])).rejected).toHaveLength(1);
    expect((await push(SPECIALIST, [{ id: uuid(42), table: "goals", row: goal() }])).applied).toEqual([uuid(42)]);
    expect((await push(SPECIALIST, [{ id: uuid(43), table: "observations", row: { id: uuid(44), goalId: uuid(40), learnerId: kid, level: "support", note: "With one picture prompt.", at: "2026-11-12T09:00:00Z" } }])).applied).toHaveLength(1);
    expect((await push(SPECIALIST, [{ id: uuid(45), table: "goals", row: { ...goal(), status: "doing" } }])).applied).toHaveLength(1);
    const g = (await pull(PARENT)).goals as unknown as { status: string }[];
    expect(g.map(x => x.status)).toEqual(["doing"]); // the family sees the goals and their progress
  });
  it("keep specialist-only notes from the family", async () => {
    const note = (n: number, shareFamily: boolean) => ({ id: uuid(n), table: "notes", row: { id: uuid(n + 1), learnerId: kid, body: shareFamily ? "Shared note" : "Team-only note", shareFamily, createdAt: "2026-11-12T10:00:00Z" } });
    expect((await push(SPECIALIST, [note(50, true), note(52, false)])).applied).toHaveLength(2);
    const forFamily = ((await pull(PARENT)).notes as unknown as { body: string }[]).map(n => n.body), forTeam = ((await pull(SPECIALIST)).notes as unknown as { body: string }[]).map(n => n.body);
    expect(forFamily).toEqual(["Shared note"]);
    expect(forTeam.sort()).toEqual(["Shared note", "Team-only note"]);
    expect(((await pull(STRANGER)).notes as unknown[])).toEqual([]);
  });
});

describe("learner settings", () => {
  const settings = (patch: object) => ({ id: kid, adaptAuto: true, adaptOff: {}, levels: {}, decisions: {}, log: [], ...patch });
  it("are shared by the family and the team, merge their logs, and stay private to them", async () => {
    expect((await push(PARENT, [{ id: uuid(60), table: "learner_settings", row: settings({ adaptOff: { shorter: true }, log: [{ date: "2026-11-12", text: "Shorter lessons turned off", by: "Demo Parent" }] }) }])).applied).toHaveLength(1);
    expect((await push(SPECIALIST, [{ id: uuid(61), table: "learner_settings", row: settings({ adaptOff: { shorter: true }, levels: { maths: 4 }, log: [{ date: "2026-11-12", text: "Maths level set to Grade 4", by: "Demo Specialist" }] }) }])).applied).toHaveLength(1);
    const mine = (await pull(PARENT)).learner_settings as unknown as { levels: object; log: unknown[] }[];
    expect(mine[0]).toMatchObject({ levels: { maths: 4 } });
    expect(mine[0]!.log).toHaveLength(2); // both changes kept
    expect((await push(STRANGER, [{ id: uuid(62), table: "learner_settings", row: settings({ adaptAuto: false }) }])).rejected).toHaveLength(1);
    expect((await pull(STRANGER)).learner_settings).toEqual([]);
  });
  it("carry the next-session plan until the learner takes it, and refuse plans longer than 5 steps", async () => {
    const step = { key: "x:light", pic: "☀️", label: "Light the Village" }, plan = { steps: [step], by: "Demo Specialist", at: "2026-11-12T08:00:00Z" };
    expect((await push(SPECIALIST, [{ id: uuid(64), table: "learner_settings", row: settings({ plan }) }])).applied).toHaveLength(1);
    expect(((await pull(PARENT)).learner_settings as unknown as { plan: unknown }[])[0]!.plan).toEqual(plan);
    expect((await push(PARENT, [{ id: uuid(65), table: "learner_settings", row: settings({ plan: null, lastPlan: { ...plan, used: "2026-11-13" } }) }])).applied).toHaveLength(1);
    expect(((await pull(SPECIALIST)).learner_settings as unknown as { plan: unknown; lastPlan: { used: string } }[])[0]).toMatchObject({ plan: null, lastPlan: { used: "2026-11-13" } });
    expect((await push(SPECIALIST, [{ id: uuid(66), table: "learner_settings", row: settings({ plan: { ...plan, steps: Array(6).fill(step) } }) }])).rejected).toHaveLength(1);
  });
  it("keep the learner's character, and an older device that sends none doesn't wipe it", async () => {
    const look = { base: "robot", skin: 0, hair: "short", hairCol: 0, eyes: "brown", mouth: "smile", extra: "none", cloth: "tee", prop: "telescope", top: 1, bg: 2, name: "Zuzu" };
    expect((await push(PARENT, [{ id: uuid(67), table: "learner_settings", row: settings({ avatar: look }) }])).applied).toHaveLength(1);
    expect((await push(SPECIALIST, [{ id: uuid(68), table: "learner_settings", row: settings({ adaptAuto: false }) }])).applied).toHaveLength(1);
    expect(((await pull(SPECIALIST)).learner_settings as unknown as { avatar: unknown }[])[0]!.avatar).toEqual(look);
  });
  it("change only the fields a device sent, so an older copy elsewhere never undoes a newer change", async () => {
    expect((await push(SPECIALIST, [{ id: uuid(80), table: "learner_settings", row: { id: kid, levels: { maths: 7 }, log: [{ date: "2026-11-12", text: "Maths level set to Grade 7", by: "Demo Specialist" }] } }])).applied).toHaveLength(1);
    expect((await push(PARENT, [{ id: uuid(81), table: "learner_settings", row: { id: kid, prefs: { size: "large", scan: true } } }])).applied).toHaveLength(1);
    const now = ((await pull(PARENT)).learner_settings as unknown as { levels: object; prefs: object; avatar: unknown }[])[0]!;
    expect(now.levels).toEqual({ maths: 7 }); // the learner's device didn't send levels, so the specialist's change stands
    expect(now.prefs).toEqual({ size: "large", scan: true });
    expect(now.avatar).not.toBeNull(); // still the character from before
  });
  it("keep the maths a learner takes at school, and only Mathematics or Mathematical Literacy", async () => {
    expect((await push(PARENT, [{ id: uuid(82), table: "learner_settings", row: { id: kid, mathsSubject: "lit" } }])).applied).toHaveLength(1);
    expect((await push(SPECIALIST, [{ id: uuid(83), table: "learner_settings", row: { id: kid, adaptAuto: true } }])).applied).toHaveLength(1);
    expect(((await pull(SPECIALIST)).learner_settings as unknown as { mathsSubject: unknown }[])[0]!.mathsSubject).toBe("lit");
    expect((await push(PARENT, [{ id: uuid(84), table: "learner_settings", row: { id: kid, mathsSubject: "physics" } }])).applied).toHaveLength(0);
    expect((await push(PARENT, [{ id: uuid(85), table: "learner_settings", row: { id: kid, curriculum: "Cambridge" } }])).applied).toHaveLength(1);
    const now = ((await pull(SPECIALIST)).learner_settings as unknown as { mathsSubject: unknown; curriculum: unknown }[])[0]!;
    expect([now.curriculum, now.mathsSubject]).toEqual(["Cambridge", "lit"]); // each field changes on its own
  });
  it("refuses kinds of data the server doesn't know", async () => {
    expect((await push(PARENT, [{ id: uuid(63), table: "drop table", row: {} }])).rejected[0]!.reason).toMatch(/unknown table/);
  });
});

describe("sync pull", () => {
  it("returns only what the caller may see", async () => {
    const mine = await pull(PARENT), theirs = await pull(OTHER_PARENT), stranger = await pull(STRANGER);
    expect(mine.learners!.map(l => l.id)).toEqual([kid]);
    expect(mine.medications).toHaveLength(1);
    expect(mine.accounts!.map(a => a.id).sort()).toEqual([PARENT, SPECIALIST]);
    expect(theirs.messages).toEqual([]);
    expect(theirs.medications).toEqual([]);
    expect(stranger.learners).toEqual([]);
  });
});

describe("registering", () => {
  it("creates a profile and a family organisation for a new guardian, and refuses self-made admins", async () => {
    const NEW = "00000000-0000-4000-8000-000000000006";
    await db.query("insert into auth.users (id, email) values ($1, 'new@example.org')", [NEW]);
    await as(db, NEW, q => q("select public.register_adult('New Parent', 'guardian')"));
    expect((await db.query("select p.email, m.role from public.profiles p join public.memberships m on m.user_id = p.id where p.id = $1", [NEW])).rows).toEqual([{ email: "new@example.org", role: "guardian" }]);
    await expect(as(db, NEW, q => q("select public.register_adult('New Parent', 'org_admin')"))).rejects.toThrow(/set up when the organisation joins/);
  });
});

describe("organisation admins", () => {
  it("see totals and staff, appoint a safeguarding lead, and nobody else can", async () => {
    const ADM = "00000000-0000-4000-8000-000000000009";
    await adult(db, ADM, "Org Admin");
    const org = (await db.query<{ org_id: string }>("select org_id from public.memberships where user_id = $1 and role = 'specialist'", [SPECIALIST])).rows[0]!.org_id;
    await db.query("insert into public.memberships (user_id, org_id, role) values ($1, $2, 'org_admin')", [ADM, org]);
    const overview = async () => (await as(db, ADM, q => q<{ o: { learners: number; staff: { name: string; lead: boolean }[] } }>("select public.org_overview($1) as o", [org])))[0]!.o;
    const before = await overview();
    expect(before.learners).toBe(1);
    expect(before.staff.map(x => x.name)).toEqual(["Demo Specialist"]);
    expect(JSON.stringify(before)).not.toContain("Brave Meerkat"); // totals only, never learner names
    await as(db, ADM, q => q("select public.set_safeguarding_lead($1, $2, false)", [org, SPECIALIST]));
    expect((await overview()).staff[0]!.lead).toBe(false);
    await as(db, ADM, q => q("select public.set_safeguarding_lead($1, $2, true)", [org, SPECIALIST]));
    expect((await overview()).staff[0]!.lead).toBe(true);
    await expect(as(db, SPECIALIST, q => q("select public.org_overview($1)", [org]))).rejects.toThrow(/Only the organisation's admin/);
  });
});

describe("school admins", () => {
  it("see no learner records", async () => {
    const ADMIN = "00000000-0000-4000-8000-000000000005";
    await adult(db, ADMIN, "School Admin");
    const org = (await db.query<{ org_id: string }>("select org_id from public.learners where id = $1", [kid])).rows[0]!.org_id;
    await db.query("insert into public.memberships (user_id, org_id, role) values ($1, $2, 'org_admin')", [ADMIN, org]);
    expect(await as(db, ADMIN, q => q("select id from public.learners"))).toEqual([]);
    expect(await as(db, ADMIN, q => q("select id from health.medications"))).toEqual([]);
  });
});

describe("rule reviews", () => {
  it("are written by teachers and specialists, one per rule each, and seen by colleagues but not families", async () => {
    const row = (verdict: string, comment = "") => ({ id: "x", rule: "shorter", verdict, comment });
    expect((await push(SPECIALIST, [{ id: uuid(70), table: "rule_reviews", row: row("agree") }])).applied).toHaveLength(1);
    expect((await push(SPECIALIST, [{ id: uuid(71), table: "rule_reviews", row: row("change", "Start with 4") }])).applied).toHaveLength(1); // changes their own
    expect((await push(PARENT, [{ id: uuid(72), table: "rule_reviews", row: row("agree") }])).rejected).toHaveLength(1);
    const mine = (await pull(SPECIALIST)).rule_reviews as unknown as { rule: string; verdict: string; comment: string }[];
    expect(mine).toHaveLength(1);
    expect(mine[0]).toMatchObject({ rule: "shorter", verdict: "change", comment: "Start with 4" });
    expect((await pull(PARENT)).rule_reviews).toEqual([]);
    expect((await pull(STRANGER)).rule_reviews).toEqual([]);
  });
});

describe("adding staff", () => {
  it("adds people with an account at once, invites the rest until they register, and only admins can", async () => {
    const ADM = "00000000-0000-4000-8000-000000000011", LATER = "00000000-0000-4000-8000-000000000012", NOW = "00000000-0000-4000-8000-000000000013";
    await adult(db, ADM, "Staff Admin");
    await adult(db, NOW, "Has Account");
    const org = (await db.query<{ id: string }>("insert into public.organisations (name, kind) values ('Sunrise School', 'school') returning id")).rows[0]!.id;
    await db.query("insert into public.memberships (user_id, org_id, role) values ($1, $2, 'org_admin')", [ADM, org]);
    const call = (who: string, sql: string, args: unknown[]) => as(db, who, q => q<{ r: string }>(sql, args)).then(r => r[0]?.r);
    expect(await call(ADM, "select public.invite_staff($1, $2, 'teacher') as r", [org, `${NOW}@example.org`])).toBe("added");
    expect(await call(ADM, "select public.invite_staff($1, $2, 'specialist') as r", [org, " Later.Person@Example.org "])).toBe("invited");
    await expect(call(ADM, "select public.invite_staff($1, $2, 'org_admin') as r", [org, "x@example.org"])).rejects.toThrow(/teachers or specialists/);
    await expect(call(ADM, "select public.invite_staff($1, $2, 'teacher') as r", [org, "not an email"])).rejects.toThrow(/check the email/);
    await expect(call(SPECIALIST, "select public.invite_staff($1, $2, 'teacher') as r", [org, "x@example.org"])).rejects.toThrow(/Only the organisation's admin/);
    const overview = async () => (await as(db, ADM, q => q<{ o: { staff: { name: string }[]; invites: { email: string; role: string }[] } }>("select public.org_overview($1) as o", [org])))[0]!.o;
    expect((await overview()).staff.map(s => s.name)).toEqual(["Has Account"]);
    expect((await overview()).invites).toMatchObject([{ email: "later.person@example.org", role: "specialist" }]);
    // The invited person registers (even as a parent): they join the school as invited, and the invitation is used up
    await db.query("insert into auth.users (id, email) values ($1, 'later.person@example.org')", [LATER]);
    await as(db, LATER, q => q("select public.register_adult('Later Person', 'specialist', 'Occupational therapist')"));
    expect((await db.query("select org_id, role from public.memberships where user_id = $1", [LATER])).rows).toEqual([{ org_id: org, role: "specialist" }]);
    expect((await overview()).invites).toEqual([]);
    expect((await overview()).staff.map(s => s.name)).toEqual(["Has Account", "Later Person"]);
    // Removing someone ends their staff role and lead role there
    await as(db, ADM, q => q("select public.set_safeguarding_lead($1, $2, true)", [org, LATER]));
    await as(db, ADM, q => q("select public.remove_staff($1, $2)", [org, LATER]));
    expect((await overview()).staff.map(s => s.name)).toEqual(["Has Account"]);
    expect((await db.query("select 1 from safeguarding.leads where user_id = $1", [LATER])).rows).toEqual([]);
    await expect(as(db, ADM, q => q("select public.remove_staff($1, $2)", [org, ADM]))).rejects.toThrow(/remove yourself/);
    // Cancelling an invitation
    await call(ADM, "select public.invite_staff($1, $2, 'teacher') as r", [org, "maybe@example.org"]);
    await as(db, ADM, q => q("select public.cancel_staff_invite($1, $2)", [org, "MAYBE@example.org"]));
    expect((await overview()).invites).toEqual([]);
  });
});

describe("what each person may still see", () => {
  it("lists the learners and health records a person can see, so devices remove the rest", async () => {
    const visible = async (who: string) => ((await as(db, who, q => q<{ r: { changes: { visible: { learners: string[]; health: string[] } } } }>("select public.sync_pull(null) as r")))[0]!.r.changes.visible);
    expect((await visible(PARENT)).learners).toContain(kid);
    expect((await visible(PARENT)).health).toContain(kid);
    expect((await visible(STRANGER)).learners).not.toContain(kid);
    await db.query("update public.learner_team set health_access = false where learner_id = $1 and user_id = $2", [kid, SPECIALIST]);
    expect((await visible(SPECIALIST)).learners).toContain(kid);
    expect((await visible(SPECIALIST)).health).not.toContain(kid);
  });
});

describe("deleting a child's profile", () => {
  it("only a guardian can, not while a safeguarding concern is open, and everything about the child goes", async () => {
    const child = (await as(db, PARENT, q => q<{ id: string }>("select public.register_learner('To Delete', 'child', 'CAPS', 'Grade 4', '" + CONSENT + "'::jsonb) as id")))[0]!.id;
    await as(db, PARENT, q => q("select public.sync_push($1::jsonb)", [JSON.stringify([{ id: uuid(90), table: "messages", row: { id: uuid(91), learnerId: child, fromRole: "", audience: "team", body: "Hello", createdAt: new Date().toISOString(), readBy: [] } }])]));
    await expect(as(db, SPECIALIST, q => q("select public.delete_learner($1)", [child]))).rejects.toThrow(/Only the child's parent or guardian/);
    await db.query("insert into safeguarding.concerns (id, learner_id, raised_at, raised_from, recorded_by) values ($1, $2, now(), 'home', $3)", [uuid(92), child, PARENT]);
    await expect(as(db, PARENT, q => q("select public.delete_learner($1)", [child]))).rejects.toThrow(/safeguarding concern/);
    await db.query("update safeguarding.concerns set status = 'followed up' where learner_id = $1", [child]);
    await as(db, PARENT, q => q("select public.delete_learner($1)", [child]));
    expect((await db.query("select 1 from public.learners where id = $1", [child])).rows).toEqual([]);
    expect((await db.query("select 1 from public.messages where learner_id = $1", [child])).rows).toEqual([]);
    expect((await db.query("select 1 from safeguarding.concerns where learner_id = $1", [child])).rows).toEqual([]);
  });
});

describe("the school learner profile", () => {
  const profile = (row: Record<string, unknown>, n: number) => [{ id: uuid(n), table: "school_profiles", row: { id: kid, ...row } }];
  const pulled = async (who: string) => ((await pull(who)).school_profiles ?? []) as unknown as { id: string; answers: Record<string, string>; ratings: Record<string, { impact: number }> }[];
  it("can't be kept until the family agrees to support needs being recorded", async () => {
    expect((await push(SPECIALIST, profile({ answers: { phase: "foundation" } }, 100))).rejected[0]!.reason).toMatch(/row-level security/);
  });
  it("is kept by the learner's team, merged key by key, and never shown to the family or anyone else", async () => {
    await as(db, PARENT, q => q("update public.learner_consent set support = true, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    expect((await push(SPECIALIST, profile({ answers: { phase: "foundation" }, ratings: { c6: { impact: 3 } } }, 101))).applied).toHaveLength(1);
    expect((await push(SPECIALIST, profile({ ratings: { c7: { impact: 1 } } }, 102))).applied).toHaveLength(1); // another teacher, another item
    const [p] = await pulled(SPECIALIST);
    expect([p!.answers.phase, p!.ratings.c6!.impact, p!.ratings.c7!.impact]).toEqual(["foundation", 3, 1]);
    expect(await pulled(PARENT)).toEqual([]);
    expect(await pulled(STRANGER)).toEqual([]);
    expect((await push(PARENT, profile({ answers: { phase: "fet" } }, 103))).rejected[0]!.reason).toMatch(/row-level security/);
    expect((await push(STRANGER, profile({ answers: { phase: "fet" } }, 104))).rejected[0]!.reason).toMatch(/row-level security/);
  });
  it("leaves devices when the family withdraws consent to record support needs", async () => {
    const visible = async () => ((await pull(SPECIALIST)) as unknown as { visible: { profiles: string[] } }).visible.profiles;
    expect(await visible()).toEqual([kid]);
    await as(db, PARENT, q => q("update public.learner_consent set support = false, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    expect(await visible()).toEqual([]);
    expect(await pulled(SPECIALIST)).toEqual([]);
  });
});

describe("the multidisciplinary intake", () => {
  const entry = (table: string, row: Record<string, unknown>, n: number) => [{ id: uuid(n), table, row: { id: kid, ...row } }];
  const rows = async (who: string, table: string) => ((await pull(who))[table] ?? []) as unknown as { data: Record<string, unknown> }[];
  it("is written only by the family, and reaches the team only with health access and the intake's own consent to share", async () => {
    expect((await push(SPECIALIST, entry("family_intakes", { data: { o1: "Trains" } }, 110))).rejected[0]!.reason).toMatch(/row-level security/);
    expect((await push(PARENT, entry("family_intakes", { data: { o1: "Trains", c3: "No, I do not agree" } }, 111))).applied).toHaveLength(1);
    expect((await rows(PARENT, "family_intakes"))[0]!.data.o1).toBe("Trains");
    await as(db, PARENT, q => q("update public.learner_consent set health = true, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    await as(db, PARENT, q => q("update public.learner_team set health_access = true where learner_id = $1 and user_id = $2", [kid, SPECIALIST]));
    expect(await rows(SPECIALIST, "family_intakes")).toEqual([]); // health access, but the family hasn't agreed to share the intake
    expect((await push(PARENT, entry("family_intakes", { data: { c3: "Yes, I agree" } }, 112))).applied).toHaveLength(1);
    expect((await rows(SPECIALIST, "family_intakes"))[0]!.data).toMatchObject({ o1: "Trains", c3: "Yes, I agree" }); // merged
    expect(await rows(STRANGER, "family_intakes")).toEqual([]);
  });
  it("keeps the team's part from the family, and the support profile only for the learner's family and team", async () => {
    expect((await push(SPECIALIST, entry("intake_team", { data: { f2: "Working formulation" } }, 113))).applied).toHaveLength(1);
    expect(await rows(PARENT, "intake_team")).toEqual([]);
    expect((await push(PARENT, entry("intake_team", { data: { f2: "x" } }, 114))).rejected[0]!.reason).toMatch(/row-level security/);
    expect((await push(PARENT, entry("support_profiles", { data: { name: "Brave Meerkat" }, by: "Demo Parent" }, 115))).applied).toHaveLength(1);
    expect((await push(SPECIALIST, entry("support_profiles", { data: { name: "x" } }, 116))).rejected[0]!.reason).toMatch(/row-level security/);
    expect((await rows(SPECIALIST, "support_profiles"))[0]!.data).toEqual({ name: "Brave Meerkat" });
    expect(await rows(STRANGER, "support_profiles")).toEqual([]);
  });
  it("leaves the team's devices when the family withdraws health consent", async () => {
    await as(db, PARENT, q => q("update public.learner_consent set health = false, updated_by = $2 where learner_id = $1", [kid, PARENT]));
    const v = ((await pull(SPECIALIST)) as unknown as { visible: { intakes: string[] } }).visible;
    expect(v.intakes).toEqual([]);
    expect(await rows(SPECIALIST, "family_intakes")).toEqual([]);
    expect(await rows(SPECIALIST, "intake_team")).toEqual([]);
  });
});

describe("a family adding people to their child's team", () => {
  it("adds teachers and specialists by email, invites the rest until they register, and only the family can", async () => {
    const TEACHER = "00000000-0000-4000-8000-000000000021", NEWBIE = "00000000-0000-4000-8000-000000000022", MUM = "00000000-0000-4000-8000-000000000023";
    await adult(db, TEACHER, "Team Teacher");
    const org = (await db.query<{ id: string }>("insert into public.organisations (name, kind) values ('Teacher practice', 'families') returning id")).rows[0]!.id;
    await db.query("insert into public.memberships (user_id, org_id, role) values ($1, $2, 'teacher')", [TEACHER, org]);
    const owl = (await db.query<{ id: string }>("select id from public.learners where nickname = 'Calm Owl'")).rows[0]!.id;
    const call = (who: string, sql: string, args: unknown[]) => as(db, who, q => q<{ r: unknown }>(sql, args)).then(r => r[0]?.r);
    const team = async () => (await db.query<{ user_id: string }>("select user_id from public.learner_team where learner_id = $1 order by user_id", [owl])).rows.map(r => r.user_id);
    const invites = () => call(OTHER_PARENT, "select public.team_invites_for($1) as r", [owl]) as Promise<{ email: string }[]>;

    // Someone with a teacher account joins at once, with no health access
    expect(await call(OTHER_PARENT, "select public.invite_to_team($1, $2) as r", [owl, ` ${TEACHER.toUpperCase()}@Example.org `])).toBe("added");
    expect(await team()).toEqual([TEACHER]);
    expect((await db.query("select health_access from public.learner_team where learner_id = $1", [owl])).rows).toEqual([{ health_access: false }]);
    // Only the child's family, a real email, and never a family account or yourself
    await expect(call(PARENT, "select public.invite_to_team($1, $2) as r", [owl, "x@example.org"])).rejects.toThrow(/Only the child's parent or guardian/);
    await expect(call(TEACHER, "select public.invite_to_team($1, $2) as r", [owl, "x@example.org"])).rejects.toThrow(/Only the child's parent or guardian/);
    await expect(call(OTHER_PARENT, "select public.invite_to_team($1, $2) as r", [owl, "not an email"])).rejects.toThrow(/check the email/);
    await expect(call(OTHER_PARENT, "select public.invite_to_team($1, $2) as r", [owl, `${STRANGER}@example.org`])).rejects.toThrow(/family account/);
    await expect(call(OTHER_PARENT, "select public.invite_to_team($1, $2) as r", [owl, `${OTHER_PARENT}@example.org`])).rejects.toThrow(/your own email/);
    await expect(call(PARENT, "select public.team_invites_for($1) as r", [owl])).rejects.toThrow(/Only the child's parent or guardian/);

    // Anyone else is invited, and joins when they register as a teacher or specialist; a family account never joins
    expect(await call(OTHER_PARENT, "select public.invite_to_team($1, $2) as r", [owl, "new.person@example.org"])).toBe("invited");
    expect(await call(OTHER_PARENT, "select public.invite_to_team($1, $2) as r", [owl, "a.mum@example.org"])).toBe("invited");
    expect((await invites()).map(i => i.email)).toEqual(["new.person@example.org", "a.mum@example.org"]);
    await db.query("insert into auth.users (id, email) values ($1, 'a.mum@example.org'), ($2, 'new.person@example.org')", [MUM, NEWBIE]);
    await as(db, MUM, q => q("select public.register_adult('A Mum', 'guardian')"));
    await as(db, NEWBIE, q => q("select public.register_adult('New Person', 'specialist', 'Speech-language therapist')"));
    expect(await team()).toEqual([TEACHER, NEWBIE].sort());
    expect((await invites()).map(i => i.email)).toEqual(["a.mum@example.org"]);
    await as(db, OTHER_PARENT, q => q("select public.cancel_team_invite($1, $2)", [owl, "A.Mum@example.org"]));
    expect(await invites()).toEqual([]);

    // The family takes someone off the team; nobody else can
    await as(db, NEWBIE, q => q("delete from public.learner_team where learner_id = $1 and user_id = $2", [owl, TEACHER]));
    expect(await team()).toContain(TEACHER);
    await as(db, OTHER_PARENT, q => q("delete from public.learner_team where learner_id = $1 and user_id = $2", [owl, NEWBIE]));
    expect(await team()).toEqual([TEACHER]);
  });
});

// 20261203090000_game_challenge.sql: changes merge key by key, so two adults' changes to different subjects or games both
// stay; the game challenge follows the same permissions as every setting; nothing else is touched.
describe("levels and game challenge, changed by different adults", () => {
  type Row = { id: string; levels: Record<string, unknown>; gameChallenge: Record<string, string>; adaptOff: unknown; avatar: unknown; plan: unknown; decisions: unknown; curriculum: unknown };
  const mine = async (who: string) => ((await pull(who)).learner_settings as unknown as Row[]).find(r => r.id === kid)!;
  const change = (n: number, row: object) => ({ id: uuid(900 + n), table: "learner_settings", row: { id: kid, log: [{ date: "2026-12-03", text: `change ${n}`, by: "Test" }], ...row } });
  const attempts = () => as(db, PARENT, q => q<{ n: number }>("select count(*)::int as n from public.attempts where learner_id = $1", [kid])).then(r => r[0]!.n);

  it("keeps both adults' changes to different subjects, and leaves other settings and records alone", async () => {
    const before = await mine(PARENT), attemptsBefore = await attempts();
    // Both devices last saw the same levels; each sends only the subject it changed.
    expect((await push(PARENT, [change(1, { levelChanges: { science: 4 } })])).applied).toHaveLength(1);
    expect((await push(SPECIALIST, [change(2, { levelChanges: { life: 5 } })])).applied).toHaveLength(1);
    const after = await mine(SPECIALIST);
    expect(after.levels).toMatchObject({ ...before.levels, science: 4, life: 5 });
    for (const k of ["adaptOff", "avatar", "plan", "decisions", "curriculum", "gameChallenge"] as const) expect(after[k], k).toEqual(before[k]);
    expect(await attempts()).toBe(attemptsBefore);
  });
  it("records a subject left unassigned, and takes a subject back to the main level", async () => {
    expect((await push(PARENT, [change(3, { levelChanges: { science: -100, life: "main" } })])).applied).toHaveLength(1);
    const after = await mine(PARENT);
    expect(after.levels.science).toBe(-100);
    expect("life" in after.levels).toBe(false);
  });
  it("still accepts the whole levels map from an older app, as before", async () => {
    expect((await push(PARENT, [change(4, { levels: { maths: 6 } })])).applied).toHaveLength(1);
    expect((await mine(PARENT)).levels).toEqual({ maths: 6 });
  });
  it("refuses level changes that are not levels", async () => {
    expect((await push(PARENT, [change(5, { levelChanges: { maths: "Grade 9" } })])).rejected).toHaveLength(1);
  });
  it("keeps both adults' game challenge changes, removes one on request, and refuses anything else", async () => {
    expect((await mine(PARENT)).gameChallenge).toEqual({}); // nothing set: the learner chooses
    expect((await push(PARENT, [change(6, { gameChallengeChanges: { all: "gentler" } })])).applied).toHaveLength(1);
    expect((await push(SPECIALIST, [change(7, { gameChallengeChanges: { light: "challenging" } })])).applied).toHaveLength(1);
    expect((await mine(PARENT)).gameChallenge).toEqual({ all: "gentler", light: "challenging" });
    expect((await push(PARENT, [change(8, { gameChallengeChanges: { all: "unset" } })])).applied).toHaveLength(1);
    expect((await mine(PARENT)).gameChallenge).toEqual({ light: "challenging" });
    expect((await push(PARENT, [change(9, { gameChallengeChanges: { all: "hard" } })])).rejected).toHaveLength(1);
    expect((await push(PARENT, [change(10, { gameChallengeChanges: { chess: "gentler" } })])).rejected).toHaveLength(1);
  });
  it("lets only the family and the learner's team change the game challenge", async () => {
    expect((await push(STRANGER, [change(11, { gameChallengeChanges: { all: "challenging" } })])).rejected).toHaveLength(1);
    expect((await push(OTHER_PARENT, [change(12, { levelChanges: { maths: 1 } })])).rejected).toHaveLength(1);
    expect((await mine(PARENT)).gameChallenge).toEqual({ light: "challenging" });
  });
});

describe("daily records", () => {
  it("checks teacher membership and separate health sharing, stamps authors and supports corrections", async () => {
    const teacher = uuid(800);
    await adult(db, teacher, "Daily Teacher");
    await as(db, teacher, q => q("select public.register_adult('Daily Teacher', 'teacher')"));
    const id = await as(db, PARENT, async q => (await q<{ id: string }>("select public.register_learner('Daily', 'child', 'CAPS', 'Grade 4', '" + CONSENT + "'::jsonb) as id"))[0]!.id);
    const mark = (n: number, value: string) => ({ id: uuid(n), table: "attendance", row: { learnerId: id, day: "2026-02-10", mark: value, by: STRANGER } });
    const event = (n: number) => ({ id: uuid(n), table: "behaviour", row: { learnerId: id, id: uuid(n + 100), by: "Other", at: new Date().toISOString(), before: "Bell", happened: "Asked for a pause", helped: "Quiet time" } });
    expect((await push(teacher, [mark(801, "absent")])).rejected).toHaveLength(1);
    await as(db, PARENT, async q => {
      await q("update public.learner_consent set share = true, health = true, updated_by = $2 where learner_id = $1", [id, PARENT]);
      await q("insert into public.learner_team (learner_id, user_id, granted_by) values ($1, $2, $3)", [id, teacher, PARENT]);
    });
    expect((await push(teacher, [mark(802, "absent"), event(803)])).applied).toEqual([uuid(802)]);
    expect((await push(teacher, [mark(804, "late"), mark(805, "unknown")])).applied).toEqual([uuid(804)]);
    expect((await push(PARENT, [mark(806, "present"), event(807)])).applied).toEqual([uuid(807)]);
    expect((await pull(teacher)).behaviour).toEqual([]);
    expect((await pull(PARENT)).attendance).toEqual([{ id: id + ":2026-02-10", learnerId: id, day: "2026-02-10", mark: "late", by: teacher }]);
    await as(db, PARENT, q => q("update public.learner_team set health_access = true where learner_id = $1", [id]));
    expect((await push(teacher, [event(808)])).applied).toEqual([uuid(808)]);
    expect((await pull(PARENT)).behaviour).toContainEqual(expect.objectContaining({ by: "Daily Teacher", helped: "Quiet time" }));
    await as(db, PARENT, q => q("update public.learner_consent set share = false, updated_by = $2 where learner_id = $1", [id, PARENT]));
    expect((await pull(teacher)).behaviour).toEqual([]);
    expect((await pull(teacher)).attendance).toEqual([]);
    expect((await push(teacher, [mark(809, "present"), event(810)])).rejected).toHaveLength(2);
  });
});
