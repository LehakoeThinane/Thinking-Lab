import { describe, expect, it } from "vitest";
import skills from "../data/skills.json";
import { AGE_BANDS, CATALOGUE, COHORTS, DOMAIN_IDS, DOMAIN_NAMES, DOMAIN_RELATIONSHIP, DOMAINS, domainById, domainIdOf, isDomainId, PILOT, V05_SECTIONS, type Source } from "./index";

// The four learning domains (Learning Framework V0.5). These tests guard what other parts of the platform rely on:
// permanent IDs, the official names, every lesson's current domain, and honest sourcing of the framework wording.
describe("learning domains", () => {
  it("has four domains with permanent IDs and the official names, in the framework's order", () => {
    expect(DOMAIN_IDS).toEqual(["communication-expression", "logical-analytical", "inquiry-systems", "creativity-metacognition"]);
    expect(DOMAINS.map(d => d.id)).toEqual([...DOMAIN_IDS]);
    expect(DOMAIN_NAMES).toEqual(["Communication and Expression", "Logical and Analytical Thinking", "Inquiry and Systems Thinking", "Creativity and Metacognition"]);
    expect(DOMAINS.map(d => d.order)).toEqual([1, 2, 3, 4]);
    expect(new Set(DOMAINS.map(d => d.shortLabel)).size).toBe(4);
  });
  it("keeps IDs independent of display names", () => {
    for (const d of DOMAINS) {
      expect(domainById(d.id)).toBe(d);
      expect(domainIdOf(d.name)).toBe(d.id);
      expect(domainIdOf(d.shortLabel)).toBeUndefined(); // a short label is never an identifier
      expect(isDomainId(d.id) && !isDomainId(d.name)).toBe(true);
    }
    expect(() => domainById("logic" as never)).toThrow();
  });
  it("keeps every lesson in its current primary domain", () => {
    expect(CATALOGUE.filter(u => !domainIdOf(u.domain)).map(u => u.id)).toEqual([]);
    const count = (id: string) => CATALOGUE.filter(u => domainIdOf(u.domain) === id).length;
    // Counts when the domains were introduced (2 December 2026: 94, 114, 107, 31), plus the 138 lessons written to fill curriculum
    // gaps in December 2026. A change here means lessons were added or re-tagged: check it was intended.
    expect(DOMAIN_IDS.map(count)).toEqual([127, 156, 160, 41]);
  });
  it("can place the real-world skills too, for when they are connected (a future task)", () => {
    expect(skills.list.filter(s => !domainIdOf(s.domain)).map(s => s.id)).toEqual([]);
  });
  it("names a V0.5 section for every piece of framework wording, or marks it as a draft", () => {
    const sources: Source[] = [DOMAIN_RELATIONSHIP.source, PILOT.source];
    for (const d of DOMAINS) {
      sources.push(d.description.source, d.primaryFocus.source, d.purpose.source, d.observes.source, d.learningExperiences.source, d.contribution.source, d.caps.source, ...d.learningIntentions.map(x => x.source));
      expect(d.purpose.value.length && d.observes.value.length && d.learningExperiences.value.length).toBeTruthy();
      expect(d.caps.value.responseOptions.length).toBeGreaterThan(0);
    }
    for (const s of sources) {
      if ("draft" in s) expect(s.note.length).toBeGreaterThan(0);
      else expect(V05_SECTIONS).toContain(s.section);
    }
  });
  it("covers ages 3 to 25 in four bands, without presenting the 8 to 12 pilot as validated for the others", () => {
    expect(AGE_BANDS.map(b => b.id)).toEqual(Object.keys(COHORTS));
    expect(AGE_BANDS.map(b => b.id)).toEqual(["3-6", "7-12", "13-18", "19-25"]);
    expect(PILOT).toMatchObject({ fromAge: 8, toAge: 12 });
    expect(AGE_BANDS.map(b => b.pilot)).toEqual(["outside", "partly", "outside", "outside"]);
    expect(AGE_BANDS.find(b => b.id === "7-12")!.note).toContain("ages 8 to 12");
    // Band-specific presentation is optional, and only ever a proposal until specialists validate it.
    for (const d of DOMAINS) for (const p of Object.values(d.presentation)) expect(p?.status).toBe("proposal");
  });
});
