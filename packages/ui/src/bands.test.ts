import { describe, expect, it } from "vitest";
import { bandPresentation } from "./bands";

describe("FR-2.2 and FR-2.3", () => {
  const looks = ["playful", "adventure", "modern", "mature"] as const;
  const ages = ["early", "child", "teen", "adult"] as const;
  ages.forEach((age, i) => {
    it(`limits ${age} choices to the permitted neighbours`, () => {
      const allowed = i === 0 ? ["playful"] : looks.slice(i - 1, i + 2);
      expect(bandPresentation(age).choices).toEqual(allowed);
      expect(bandPresentation(age, "auto").look).toBe(looks[i]);
      for (const saved of looks) {
        const result = bandPresentation(age, saved);
        expect(result.selection).toBe(allowed.includes(saved) ? saved : "auto");
        expect(result.look).toBe(allowed.includes(saved) ? saved : looks[i]);
        expect(result.minTargetPx).toBe(result.look === "playful" ? 64 : 44);
      }
    });
  });
});
