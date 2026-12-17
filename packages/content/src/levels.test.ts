import { describe, expect, it } from "vitest";
import * as content from "./index";
import { ALL_LEVELS, AREAS, CATALOGUE, CURRICULA, LEVEL_UNASSIGNED, lessonsIn, levelFromName, levelWhenAdded, subjectLevel, subjectSetting, type Area } from "./index";

// Age never decides a level. A subject's level is its own, follows the main level, or is deliberately unassigned.
describe("levels", () => {
  it("has no age-based level lists or default levels", () => {
    expect("DEFAULT_LEVEL" in content).toBe(false);
    expect("COHORT_LEVELS" in content).toBe(false);
  });
  it("tells the three states apart", () => {
    const levels = { maths: 3, life: LEVEL_UNASSIGNED };
    expect(subjectSetting(levels, "maths")).toEqual({ kind: "own", level: 3 });
    expect(subjectSetting(levels, "language")).toEqual({ kind: "main" });
    expect(subjectSetting(levels, "life")).toEqual({ kind: "unassigned" });
    expect([subjectLevel(levels, "maths", 5), subjectLevel(levels, "language", 5), subjectLevel(levels, "life", 5)]).toEqual([3, 5, null]);
    expect(subjectLevel({}, "language", null)).toBeNull(); // no main level chosen: nothing is assumed
  });
  it("shows 'Level not chosen yet' when no level was chosen when the child was added, and the stored text otherwise", () => {
    expect([levelWhenAdded(""), levelWhenAdded("  ")]).toEqual(["Level not chosen yet", "Level not chosen yet"]);
    expect([levelWhenAdded("Grade 4"), levelWhenAdded("Foundation level")]).toEqual(["Grade 4", "Foundation level"]);
  });
  it("reads no level from an empty level name", () => {
    expect(levelFromName("")).toBeNull();
    expect([levelFromName("Grade 4"), levelFromName("Grade R"), levelFromName("Early years"), levelFromName("Adult learning")]).toEqual([4, 0, -1, 13]);
  });
  it("stores 'unassigned' as a level no lesson has, so older app versions also show no lessons for it", () => {
    expect(ALL_LEVELS).not.toContain(LEVEL_UNASSIGNED);
    for (const curriculum of CURRICULA) for (const maths of [undefined, "maths", "lit"] as const) for (const area of Object.keys(AREAS) as Area[])
      expect(lessonsIn(CATALOGUE, area, LEVEL_UNASSIGNED, { curriculum, maths }).units, `${curriculum} ${area}`).toEqual([]);
  });
});
