import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { adult, as, freshDb } from "./db";

// Consent, assent and safety (Platform PRD v1.2, section 5), enforced by the database.
const PARENT = "00000000-0000-4000-8000-000000000101", SPECIALIST = "00000000-0000-4000-8000-000000000103";
const ADMIN = "00000000-0000-4000-8000-000000000104", TEACHER = "00000000-0000-4000-8000-000000000105";
const uuid = (n: number) => `20000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const CONSENT = JSON.stringify({ relationship: "parent", purposes: ["learning records"], wording: "placeholder-2026-12-17" });
let db: PGlite, kid = "";

const push = (who: string, entries: unknown[]) => as(db, who, q => q<{ r: { applied: string[]; rejected: { id: string; reason: string }[] } }>("select public.sync_push($1::jsonb) as r", [JSON.stringify(entries)])).then(r => r[0]!.r);
const pull = (who: string) => as(db, who, q => q<{ r: { changes: Record<string, Record<string, unknown>[]> } }>("select public.sync_pull(null) as r")).then(r => r[0]!.r.changes);
const register = (who: string, nickname: string, consent: string | null, org: string | null = null) =>
  as(db, who, async q => (await q<{ id: string }>("select public.register_learner($1, 'child', 'CAPS', 'Grade 3', $2::jsonb, $3) as id", [nickname, consent, org]))[0]!.id);
const attempt = (n: number, learnerId: string) => ({ id: uuid(n), table: "attempts", row: { id: uuid(n + 1), learnerId, activityId: "light", status: "alone", mode: "placed mirrors", hints: 0, flags: null, reflection: "", occurredAt: new Date().toISOString() } });

beforeAll(async () => {
  db = await freshDb();
  await adult(db, PARENT, "Consent Parent"); await adult(db, SPECIALIST, "Consent Specialist");
  await adult(db, ADMIN, "School Admin"); await adult(db, TEACHER, "School Teacher");
  kid = await register(PARENT, "Quiet Heron", CONSENT);
  await as(db, PARENT, async q => {
    await q("update public.learner_consent set share = true, health = true, updated_by = $2 where learner_id = $1", [kid, PARENT]);
    await q("insert into public.learner_team (learner_id, user_id, granted_by, health_access) values ($1, $2, $3, true)", [kid, SPECIALIST, PARENT]);
  });
});

describe("CR-1 guardian consent", () => {
  it("is required to register a learner, from a parent or legal guardian", async () => {
    await expect(register(PARENT, "No Consent", null)).rejects.toThrow(/parent or legal guardian/);
    await expect(register(PARENT, "Wrong Person", JSON.stringify({ relationship: "teacher", purposes: ["learning records"], wording: "x" }))).rejects.toThrow(/parent or legal guardian/);
    await expect(register(PARENT, "No Wording", JSON.stringify({ relationship: "parent", purposes: [], wording: "" }))).rejects.toThrow(/wording version/);
  });
  it("records who gave it, their relationship, what for, which wording and when", async () => {
    const rows = await as(db, PARENT, q => q<{ given_by: string; relationship: string; purposes: string[]; wording: string; withdrawn_at: string | null }>(
      "select given_by, relationship, purposes, wording, withdrawn_at from public.consent_records where learner_id = $1", [kid]));
    expect(rows).toEqual([{ given_by: PARENT, relationship: "parent", purposes: ["learning records"], wording: "placeholder-2026-12-17", withdrawn_at: null }]);
  });
  it("reaches the family's devices through sync", async () => {
    const recs = (await pull(PARENT)).consent_records!;
    expect(recs.map(r => [r.learnerId, r.wording, r.givenBy])).toEqual([[kid, "placeholder-2026-12-17", "Consent Parent"]]);
  });
  it("can't be written directly, only through the functions", async () => {
    await expect(as(db, PARENT, q => q("insert into public.consent_records (learner_id, relationship, purposes, wording) values ($1, 'parent', '{x}', 'x')", [kid]))).rejects.toThrow(/permission denied/);
  });
});

describe("CR-1 withdrawal", () => {
  let child = "";
  beforeAll(async () => {
    child = await register(PARENT, "Withdrawn Wren", CONSENT);
    await as(db, PARENT, async q => {
      await q("update public.learner_consent set share = true, updated_by = $2 where learner_id = $1", [child, PARENT]);
      await q("insert into public.learner_team (learner_id, user_id, granted_by) values ($1, $2, $3)", [child, SPECIALIST, PARENT]);
    });
  });
  it("only by the family", async () => {
    await expect(as(db, SPECIALIST, q => q("select public.withdraw_consent($1, '')", [child]))).rejects.toThrow(/Only the child's parent or guardian/);
  });
  it("stops new records, ends team access and is kept in the history", async () => {
    expect((await push(PARENT, [attempt(1, child)])).applied).toEqual([uuid(1)]);
    await as(db, PARENT, q => q("select public.withdraw_consent($1, 'Moving schools')", [child]));
    expect(await as(db, SPECIALIST, q => q("select id from public.learners where id = $1", [child]))).toEqual([]);
    const res = await push(PARENT, [attempt(3, child)]);
    expect(res.applied).toEqual([uuid(3)]); // accepted, so the device's outbox clears ...
    expect(await as(db, PARENT, q => q("select id from public.attempts where learner_id = $1", [child]))).toHaveLength(1); // ... but not kept
    const [rec] = await as(db, PARENT, q => q<{ withdrawal_reason: string; withdrawn_by: string }>("select withdrawal_reason, withdrawn_by from public.consent_records where learner_id = $1", [child]));
    expect(rec).toEqual({ withdrawal_reason: "Moving schools", withdrawn_by: PARENT });
    const c = (await as(db, PARENT, q => q<{ share: boolean; health: boolean; support: boolean }>("select share, health, support from public.learner_consent where learner_id = $1", [child])))[0];
    expect(c).toEqual({ share: false, health: false, support: false });
  });
  it("never stops a safeguarding concern (CR-5)", async () => {
    const res = await push(PARENT, [{ id: uuid(5), table: "concerns", row: { id: uuid(6), learnerId: child, at: new Date().toISOString(), where: "paused" } }]);
    expect(res.applied).toEqual([uuid(5)]);
    expect((await db.query("select id from safeguarding.concerns where learner_id = $1", [child])).rows).toHaveLength(1);
  });
  it("can be given again by the family, and records start again", async () => {
    await as(db, PARENT, q => q("select public.give_consent($1, $2::jsonb)", [child, CONSENT]));
    await push(PARENT, [attempt(7, child)]);
    expect(await as(db, PARENT, q => q("select id from public.attempts where learner_id = $1", [child]))).toHaveLength(2);
    expect(await as(db, PARENT, q => q("select id from public.consent_records where learner_id = $1 and withdrawn_at is null", [child]))).toHaveLength(1);
  });
});

describe("CR-2 learner assent", () => {
  const assent = (n: number, answer: string) => ({ id: uuid(n), table: "assent", row: { id: uuid(n + 1), learnerId: kid, answer, format: "words", wording: "placeholder-2026-12-17", at: new Date().toISOString() } });
  it("is recorded by the adult's device and synced to the family and team", async () => {
    expect((await push(PARENT, [assent(20, "no"), assent(22, "yes")])).applied).toEqual([uuid(20), uuid(22)]);
    expect((await pull(SPECIALIST)).assent!.map(a => a.answer).sort()).toEqual(["no", "yes"]);
  });
  it("can't be recorded for a learner the adult can't see", async () => {
    expect((await push(TEACHER, [assent(24, "yes")])).rejected).toHaveLength(1);
  });
});

describe("CR-4 deletion", () => {
  it("removes consent records and assent with the learner", async () => {
    const child = await register(PARENT, "Gone Gecko", CONSENT);
    await push(PARENT, [{ id: uuid(30), table: "assent", row: { id: uuid(31), learnerId: child, answer: "yes", format: "picture", wording: "x", at: new Date().toISOString() } }]);
    await as(db, PARENT, q => q("select public.delete_learner($1)", [child]));
    expect((await db.query("select 1 from public.consent_records where learner_id = $1 union all select 1 from public.learner_assent where learner_id = $1", [child])).rows).toEqual([]);
  });
});

describe("CR-6 safeguarding lead", () => {
  it("a school adds learners only after naming one", async () => {
    const org = (await db.query<{ id: string }>("insert into public.organisations (name, kind) values ('Lead Test School', 'school') returning id")).rows[0]!.id;
    await db.query("insert into public.memberships (user_id, org_id, role) values ($1, $3, 'org_admin'), ($2, $3, 'teacher')", [ADMIN, TEACHER, org]);
    await expect(register(TEACHER, "Early Egret", CONSENT, org)).rejects.toThrow(/needs a safeguarding lead/);
    await as(db, ADMIN, q => q("select public.set_safeguarding_lead($1, $2, true)", [org, TEACHER]));
    expect(await register(TEACHER, "Early Egret", CONSENT, org)).toMatch(/-/);
  });
});

describe("CR-7 audit", () => {
  const view = (n: number) => ({ id: uuid(n), table: "health_views", row: { id: uuid(n + 1), learnerId: kid, what: "health records", at: new Date().toISOString() } });
  it("logs every view of health data synced from a device", async () => {
    expect((await push(SPECIALIST, [view(40)])).applied).toEqual([uuid(40)]);
    const rows = (await db.query<{ actor: string; action: string }>("select actor, action from public.audit_log where learner_id = $1 and action = 'view'", [kid])).rows;
    expect(rows).toEqual([{ actor: SPECIALIST, action: "view" }]);
  });
  it("refuses a view log from someone without health access", async () => {
    expect((await push(TEACHER, [view(42)])).rejected).toHaveLength(1);
  });
  it("logs safeguarding alerts", async () => {
    await push(PARENT, [{ id: uuid(44), table: "concerns", row: { id: uuid(45), learnerId: kid, at: new Date().toISOString(), where: "game" } }]);
    expect((await db.query("select 1 from public.audit_log where table_name = 'safeguarding.concerns' and row_id = $1 and action = 'insert'", [uuid(45)])).rows).toHaveLength(1);
  });
});
