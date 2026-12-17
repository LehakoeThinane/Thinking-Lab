import { describe, expect, it } from "vitest";
import { ACTIVITY_META, CATALOGUE, domainIdOf, lessonDetail, lessonSummary, loadPack, metaProblems, type ResponseMode } from "./index";

// The activity records: every lesson keeps its primary domain, secondary domains stay empty until reviewed, and
// nothing is filled in that the lesson does not hold.
const MODES: ResponseMode[] = ["choosing", "arranging", "building", "writing", "drawing", "speaking"];

describe("activity records", () => {
  it("gives every lesson a record with its current primary domain and no secondary domains", () => {
    for (const e of CATALOGUE) {
      const s = lessonSummary(e);
      expect(s.primaryDomain, e.id).toBe(domainIdOf(e.domain));
      expect(s.secondaryDomains, e.id).toEqual([]);
      expect(s.levels!.from).toBe(e.grade);
    }
  });
  it("builds each lesson's full record from the lesson itself", async () => {
    for (const pack of new Set(CATALOGUE.map(u => u.pack))) for (const u of (await loadPack(pack)).units) {
      const d = lessonDetail(CATALOGUE.find(e => e.id === u.id)!, u);
      expect(d.learningIntention, u.id).toBe(u.intention);
      expect(d.responseModes.length, u.id).toBeGreaterThan(0);
      expect(d.responseModes.every(m => MODES.includes(m)), u.id).toBe(true);
      expect(d.responseModesToConfirm, u.id).toEqual([]); // a lesson's question types are its ways of responding
      expect(d.reflection.question, u.id).toBe(u.reflect.q);
      expect(d.supports[0], u.id).toMatch(/^Up to [123] hints?/);
      // Not in the lessons yet, so nothing is filled in: each is listed as awaiting review.
      expect(d.developmental.length + d.accessibility.length + d.profileContributions.length, u.id).toBe(0);
      expect(d.awaiting, u.id).toHaveLength(5);
      // Curriculum level is not an age: age suitability stays unknown, band by band, until reviewed.
      expect(d.ageSuitability.reviewedBands, u.id).toEqual([]);
      expect(d.awaiting, u.id).toContain("Age suitability (not reviewed for any age band)");
      expect(d.adaptation.rules, u.id).toBe("lesson rules");
    }
  });
  it("only offers 'make it easier' where a question has more than two choices", async () => {
    const pack = await loadPack(CATALOGUE[0]!.pack), u = pack.units[0]!;
    const many = { ...u, questions: [{ type: "mcq" as const, q: "?", options: ["a", "b", "c"], answer: 0, hints: ["h"], explain: "e" }] };
    const two = { ...u, questions: [{ type: "mcq" as const, q: "?", options: ["a", "b"], answer: 0, hints: ["h"], explain: "e" }] };
    expect(lessonDetail(CATALOGUE[0]!, many).supports).toContain("Make it easier (two choices)");
    expect(lessonDetail(CATALOGUE[0]!, two).supports).not.toContain("Make it easier (two choices)");
  });
  it("has no secondary domains or other additions yet, and checks any that are added", () => {
    expect(ACTIVITY_META).toEqual({});
    const ids = new Set(["a", "b"]), primary = (id: string) => (id === "a" ? "logical-analytical" as const : "inquiry-systems" as const);
    expect(metaProblems(ids, primary, { a: { secondaryDomains: ["communication-expression"], reviewedBy: "Specialist", reviewedOn: "2027-01-10" } })).toEqual([]);
    expect(metaProblems(ids, primary, { a: { secondaryDomains: ["communication-expression"] } })).toEqual(["a: reviewed additions need reviewedBy and reviewedOn"]);
    expect(metaProblems(ids, primary, { a: { ageBandsReviewed: ["7-12"] } })).toEqual(["a: reviewed additions need reviewedBy and reviewedOn"]);
    expect(metaProblems(ids, primary, { a: { ageBandsReviewed: ["8-12" as never], reviewedBy: "S", reviewedOn: "2027-01-10" } })).toEqual(["a: an age band that is not one of the four"]);
    expect(metaProblems(ids, primary, { a: { secondaryDomains: ["logical-analytical"], reviewedBy: "S", reviewedOn: "2027-01-10" } })).toEqual(["a: its primary domain is also listed as secondary"]);
    expect(metaProblems(ids, primary, { zz: {} })).toEqual(["zz: no such activity"]);
  });
});
