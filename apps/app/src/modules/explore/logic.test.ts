import { CURRICULA, DOMAIN_IDS, LEVEL_UNASSIGNED, levelName, type DomainId } from "@tl/content";
import type { Learner } from "@tl/data";
import { describe, expect, it } from "vitest";
import { lessonsFor } from "../learning";
import { domainContents } from "./logic";

// What a domain contains: the same lessons as Learn, each in its primary domain only; every domain's two games; and
// nothing ever filtered by age.
const learner = (o: Partial<Learner>): Learner => ({ id: "l", orgId: "o", nickname: "Thandi", cohort: "child", curriculum: "CAPS", level: "Grade 4", guardianIds: [], team: [],
  consent: { guardian: true, support: false, share: false, health: false, law: "POPIA", updatedAt: "" }, ...o });
const all = (L: Learner, levels = {}) => DOMAIN_IDS.map(d => domainContents(L, { levels }, d));
const lessonIds = (cs: ReturnType<typeof all>) => cs.flatMap(c => c.subjects.flatMap(s => s.lessons.map(l => l.id)));

describe("Explore's domain contents", () => {
  it("shows every lesson Learn shows, each once, under its primary domain, for every level and curriculum", () => {
    for (const curriculum of CURRICULA) for (let g = -1; g <= 13; g++) {
      const L = learner({ curriculum, level: levelName(g) }), cs = all(L);
      const learn = lessonsFor(L).areas.flatMap(a => a.units.map(u => u.id));
      expect(lessonIds(cs).sort(), `${curriculum} ${levelName(g)}`).toEqual([...learn].sort());
      for (const c of cs) for (const s of c.subjects) for (const l of s.lessons) expect(l.primaryDomain).toBe(c.domain);
    }
  });
  it("gives every domain its two games, whatever the learner's levels", () => {
    const expected: Record<DomainId, string[]> = { "communication-expression": ["story", "describe"], "logical-analytical": ["light", "literal"], "inquiry-systems": ["rule", "veld"], "creativity-metacognition": ["invent", "sure"] };
    for (const L of [learner({}), learner({ level: "" }), learner({ curriculum: "CAPS-SID", level: "Early years" })])
      for (const c of all(L)) expect(c.games.map(g => g.id).sort()).toEqual([...expected[c.domain]].sort());
  });
  it("never filters by age: learners at the same level and curriculum get the same contents in every band", () => {
    const base = all(learner({ cohort: "child", level: "Grade 3" }));
    for (const cohort of ["early", "teen", "adult"] as const) expect(all(learner({ cohort, level: "Grade 3" })), cohort).toEqual(base);
  });
  it("reports subjects waiting for a level, and shows no lessons for them", () => {
    const cs = all(learner({ level: "Grade 5" }), { maths: LEVEL_UNASSIGNED });
    for (const c of cs) {
      expect(c.waiting).toEqual(["maths"]);
      expect(c.subjects.some(s => s.area === "maths")).toBe(false);
    }
    expect(all(learner({ level: "" })).every(c => c.subjects.length === 0 && c.waiting.length === 6)).toBe(true);
  });
  it("shows no secondary-domain connections until specialists have reviewed some (none yet)", () => {
    for (const c of all(learner({}))) expect(c.alsoUses).toEqual([]);
  });
});
