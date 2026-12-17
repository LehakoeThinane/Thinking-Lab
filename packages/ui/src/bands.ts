import type { ExploreLook } from "./prefs";

export type AgeBand = "early" | "child" | "teen" | "adult";
type Look = Exclude<ExploreLook, "auto">;

// PRD F2. Only presentation can move. Target size always respects the learner's actual age.
const profiles = {
  early: { look: "playful", choices: ["playful"] },
  child: { look: "adventure", choices: ["playful", "adventure", "modern"] },
  teen: { look: "modern", choices: ["adventure", "modern", "mature"] },
  adult: { look: "mature", choices: ["modern", "mature"] },
} as const satisfies Record<AgeBand, { look: Look; choices: readonly Look[] }>;

export function bandPresentation(age: AgeBand, saved?: ExploreLook) {
  const profile = profiles[age];
  const choices: readonly Look[] = profile.choices;
  // Ignore a stale or out-of-band preference without overwriting it on a shared device.
  const selection: ExploreLook = saved && saved !== "auto" && choices.includes(saved) ? saved : "auto";
  const look = selection === "auto" ? profile.look : selection;
  return { choices, selection, look, minTargetPx: age === "early" || look === "playful" ? 64 : 44 };
}
