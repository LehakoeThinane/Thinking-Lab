import type { Learner } from "@tl/data";
import { describe, expect, it, vi } from "vitest";

// Secondary-domain connections appear only once reviewed and approved: an entry needs a named reviewer and date.
vi.mock("@tl/content", async importOriginal => {
  const real = await importOriginal<typeof import("@tl/content")>();
  return { ...real, ACTIVITY_META: {
    light: { secondaryDomains: ["communication-expression"], reviewedBy: "Specialist", reviewedOn: "2027-01-10" }, // reviewed
    rule: { secondaryDomains: ["communication-expression"] } // not reviewed: never shown
  } };
});
const { domainContents } = await import("./logic");
const learner: Learner = { id: "l", orgId: "o", nickname: "Thandi", cohort: "child", curriculum: "CAPS", level: "Grade 4", guardianIds: [], team: [],
  consent: { guardian: true, support: false, share: false, health: false, law: "POPIA", updatedAt: "" } };

describe("reviewed secondary domains in Explore", () => {
  it("lists an activity under another domain only when its secondary domain was reviewed", () => {
    expect(domainContents(learner, {}, "communication-expression").alsoUses.map(a => a.id)).toEqual(["light"]);
    expect(domainContents(learner, {}, "logical-analytical").games.map(g => g.id)).toContain("light"); // still in its primary domain
    expect(domainContents(learner, {}, "inquiry-systems").alsoUses).toEqual([]);
  });
});
