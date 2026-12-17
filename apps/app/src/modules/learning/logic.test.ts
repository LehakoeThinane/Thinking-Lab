import { describe, expect, it } from "vitest";
import { AREAS, CATALOGUE, lessonsIn, loadPack, type Area, type Question } from "@tl/content";
import type { Learner } from "@tl/data";
import { check, lessonsFor, levelFromName, norm, passageParts, pickQuestions, twoChoices } from "./logic";

const empty = { picked: null, typed: "", order: [], sortPlace: [] };
describe("lesson rules", () => {
  it("compares answers the way the live app does", () => {
    expect(norm("R 30")).toBe(norm("30"));
    expect(norm("2.5")).toBe(norm("2,5"));
    const num: Question = { type: "num", q: "?", answer: "30", accept: ["R30"], options: ["R30", "R25"], hints: [], explain: "" };
    expect(check(num, { ...empty, typed: "r30" }, true)).toEqual({ ok: true });
    expect(check(num, { ...empty, picked: 0 }, false)).toEqual({ ok: true });
    expect(check(num, empty, true)).toEqual({ missing: "Type your answer first." });
  });
  it("accepts identical steps in either place in an order question", () => {
    const q: Question = { type: "order", q: "?", items: ["In", "Hold", "Out", "Hold"], hints: [], explain: "" };
    expect(check(q, { ...empty, order: [0, 3, 2, 1] }, false)).toEqual({ ok: true });
    expect(check(q, { ...empty, order: [0, 2, 1, 3] }, false)).toEqual({ ok: false });
  });
  it("checks sorting, shortens lessons, and makes two choices that include the answer", () => {
    const sort: Question = { type: "sort", q: "?", items: ["a", "b"], bins: ["x", "y"], answer: [0, 1], hints: [], explain: "" };
    expect(check(sort, { ...empty, sortPlace: [0, null] }, false)).toEqual({ missing: "Sort all of them first." });
    expect(check(sort, { ...empty, sortPlace: [0, 1] }, false)).toEqual({ ok: true });
    const tasks = Array.from({ length: 6 }, (_, i) => ({ ...sort, q: String(i + 1) }));
    expect(pickQuestions(tasks, true).map(q => q.q)).toEqual(["1", "4", "6"]);
    const mcq: Question = { type: "mcq", q: "?", options: ["a", "b", "c", "d"], answer: 2, hints: [], explain: "" };
    for (let k = 0; k < 20; k++) { const two = twoChoices(mcq, [0, 1, 2, 3]); expect(two).toHaveLength(2); expect(two).toContain(2); }
  });
  it.each([...new Set(CATALOGUE.map(u => u.pack))])("balances shortened %s lessons in their original order", async pack => {
    const { units } = await loadPack(pack);
    for (const { id, questions } of units) {
      const short = pickQuestions(questions, true);
      expect(short, id).toHaveLength(Math.min(3, questions.length));
      expect(short, id).toEqual(questions.filter(q => short.includes(q)));
      const choices = short.filter(q => q.type === "mcq" || (q.type === "num" && q.options));
      expect(choices.length * 2, id).toBeLessThanOrEqual(short.length);
      expect(pickQuestions(questions, false)).toBe(questions);
    }
  });
  it.each([...new Set(CATALOGUE.map(u => u.pack))])("checks complete, incomplete and incorrect %s tasks", async pack => {
    const { units } = await loadPack(pack);
    for (const { id, questions } of units) {
      for (const q of questions) {
        if (q.type !== "sort" && q.type !== "order") continue;
        expect(check(q, empty, false), id).toHaveProperty("missing");
        if (q.type === "sort") {
          const sortPlace = [...q.answer];
          expect(check(q, { ...empty, sortPlace }, false), id).toEqual({ ok: true });
          sortPlace[0] = (sortPlace[0]! + 1) % q.bins.length;
          expect(check(q, { ...empty, sortPlace }, false), id).toEqual({ ok: false });
        } else {
          const order = q.items.map((_, i) => i);
          expect(check(q, { ...empty, order }, false), id).toEqual({ ok: true });
          const other = q.items.findIndex(item => item !== q.items[0]);
          order[0] = other;
          order[other] = 0;
          expect(check(q, { ...empty, order }, false), id).toEqual({ ok: false });
        }
      }
    }
  });
  it("splits a passage into parts and reads level names", () => {
    expect(passageParts('<div class="passage-text"><p>One.</p><p>Two.</p></div>').map(p => p.text)).toEqual(["One.", "Two."]);
    expect([levelFromName("Grade 9"), levelFromName("Grade R"), levelFromName("Foundation level")]).toEqual([9, 0, null]);
  });
});

// The lessons a learner sees: one rule, shared by Learn and any other view of lessons.
describe("lessons for a learner", () => {
  const learner = (o: Partial<Learner>): Learner => ({ id: "l", orgId: "o", nickname: "Thandi", cohort: "child", curriculum: "CAPS", level: "Grade 4", guardianIds: [], team: [],
    consent: { guardian: true, support: false, share: false, health: false, law: "POPIA", updatedAt: "" }, ...o });
  it("matches the curriculum rules area by area, at each area's own level", () => {
    const L = learner({}), view = lessonsFor(L, { levels: { maths: 3 } });
    expect(view.level).toBe(4);
    for (const a of Object.keys(AREAS) as Area[]) {
      const at = a === "maths" ? 3 : 4, want = lessonsIn(CATALOGUE, a, at, { curriculum: "CAPS", maths: undefined }).units;
      expect(view.areas.find(x => x.area === a)?.units ?? [], a).toEqual(want);
    }
  });
  it("uses the curriculum chosen later, and says when CAPS lessons stand in", () => {
    const view = lessonsFor(learner({}), { curriculum: "Cambridge" });
    expect(view.curriculum).toBe("Cambridge");
    expect(view.areas.find(a => a.area === "life")?.standIn).toBe(true);
  });
  it("never hides lessons because of age: a learner's level and curriculum decide, whatever their age band", () => {
    const ids = (L: Learner) => lessonsFor(L).areas.flatMap(a => a.units.map(u => u.id));
    const child = ids(learner({ cohort: "child", level: "Grade 4" }));
    expect(child.length).toBeGreaterThan(0);
    for (const cohort of ["early", "teen", "adult"] as const) expect(ids(learner({ cohort, level: "Grade 4" })), cohort).toEqual(child);
  });
  it("never supplies a level from age: with none chosen, every subject waits and no lessons are shown", () => {
    for (const cohort of ["early", "child", "teen", "adult"] as const) {
      const v = lessonsFor(learner({ cohort, level: "" }));
      expect(v.level, cohort).toBeNull();
      expect(v.areas, cohort).toEqual([]);
      expect(v.waiting, cohort).toEqual(Object.keys(AREAS));
    }
  });
  it("keeps each subject's own level, the main level and unassigned subjects apart", () => {
    const v = lessonsFor(learner({ level: "Grade 5" }), { levels: { maths: 3, life: -100 } });
    expect(v.areas.find(a => a.area === "maths")?.level).toBe(3);
    expect(v.areas.find(a => a.area === "language")?.level).toBe(5);
    expect(v.waiting).toEqual(["life"]);
    // Any level at any age: a 19-25 learner can work at Grade 3, and a 3-6 learner at Grade 4.
    expect(lessonsFor(learner({ cohort: "adult", level: "Grade 3" })).areas.length).toBeGreaterThan(0);
    expect(lessonsFor(learner({ cohort: "early", level: "Grade 4" })).areas.map(a => a.level)).toContain(4);
  });
});
