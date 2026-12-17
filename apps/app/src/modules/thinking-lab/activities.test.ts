import { CATALOGUE, domainIdOf, metaProblems } from "@tl/content";
import { describe, expect, it } from "vitest";
import { GAME_ACTIVITIES, RESPONSE_BASIS } from "./activities";
import { GAME_LIST } from "./catalogue";

// The games as activity records, beside the lessons.
describe("game activity records", () => {
  it("has one record per game, with the game's own ID (the one its saved attempts carry) and its primary domain", () => {
    expect(GAME_ACTIVITIES.map(a => a.id)).toEqual(GAME_LIST.map(g => g.id));
    for (const a of GAME_ACTIVITIES) {
      expect(a.primaryDomain).toBe(GAME_LIST.find(g => g.id === a.id)!.domainId);
      expect(a.secondaryDomains).toEqual([]);
      expect(a.responseModes.length + a.responseModesToConfirm.length).toBeGreaterThan(0);
      expect(a.observations.every(Boolean)).toBe(true);
      expect(a.awaiting).toContain("Secondary domains (to be tagged after review)");
    }
    // Confirmed by the brief, and seen in the game but still to confirm (kept apart, never presented as verified).
    const modes = Object.fromEntries(GAME_ACTIVITIES.map(a => [a.id, [a.responseModes, a.responseModesToConfirm]]));
    expect(modes).toEqual({ light: [["arranging"], []], rule: [["building"], ["choosing"]], story: [["choosing", "writing", "drawing", "speaking"], []],
      invent: [["building"], ["choosing", "writing"]], literal: [["arranging"], []], veld: [[], ["choosing"]], describe: [["choosing"], []], sure: [[], ["choosing"]] });
    for (const a of GAME_ACTIVITIES) expect(a.awaiting.includes("Ways of responding to confirm in the activity's documentation")).toBe(a.responseModesToConfirm.length > 0);
    for (const a of GAME_ACTIVITIES) expect(RESPONSE_BASIS[a.id as keyof typeof RESPONSE_BASIS]).toBeTruthy();
  });
  it("keeps age suitability unknown and says plainly that no game adaptation rules exist yet", () => {
    for (const a of GAME_ACTIVITIES) {
      expect(a.ageSuitability.reviewedBands).toEqual([]);
      expect(a.awaiting).toContain("Age suitability (not reviewed for any age band)");
      expect(a.adaptation.rules).toBe("none implemented yet");
      expect(a.adaptation.note).toContain("does not mean a game is unsuitable");
    }
  });
  it("never clashes with a lesson ID, and the metadata file names only real activities", () => {
    const lessons = new Set(CATALOGUE.map(u => u.id));
    expect(GAME_ACTIVITIES.filter(a => lessons.has(a.id))).toEqual([]);
    const ids = new Set([...lessons, ...GAME_ACTIVITIES.map(a => a.id)]);
    const primary = (id: string) => GAME_ACTIVITIES.find(a => a.id === id)?.primaryDomain ?? domainIdOf(CATALOGUE.find(u => u.id === id)?.domain ?? "");
    expect(metaProblems(ids, primary)).toEqual([]);
  });
});
