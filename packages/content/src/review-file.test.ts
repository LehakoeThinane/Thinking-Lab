import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// Reviewed additions to activity records (review/activity-meta.json) are specialists' work. The lesson export
// (tools/export-content.mjs) deletes every .json file in data/ and regenerates the lessons, so the reviewed file is kept
// elsewhere. This runs the real export, twice, as CI does, and checks the file is never deleted or changed.
const root = fileURLToPath(new URL("../../../", import.meta.url));
const review = fileURLToPath(new URL("../review/activity-meta.json", import.meta.url));
const data = fileURLToPath(new URL("../data/", import.meta.url));
const hash = (path: string) => createHash("sha256").update(readFileSync(path)).digest("hex");
const generated = () => Object.fromEntries(readdirSync(data).sort().map(f => [f, hash(data + f)]));
const exportLessons = () => execFileSync(process.execPath, ["tools/export-content.mjs"], { cwd: root, stdio: "pipe" });

describe("reviewed additions and the lesson export", () => {
  it("keeps the reviewed file outside the folder the export clears", () => {
    expect(review.startsWith(data)).toBe(false);
    expect(readdirSync(data)).not.toContain("activity-meta.json");
  });
  it("leaves the reviewed file untouched however often the export runs, and the export gives the same output each time", () => {
    const before = hash(review);
    exportLessons();
    const once = generated();
    exportLessons();
    expect(existsSync(review)).toBe(true);
    expect(hash(review)).toBe(before);
    expect(generated()).toEqual(once);
  }, 60000);
});
