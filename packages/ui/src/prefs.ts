// Display preferences (docs/system-design.md, section 6), applied as attributes on the page root exactly as the live
// app does (js/core/ui.js, js/support/my-way.js), so the shared stylesheet handles every mode.
export interface Prefs {
  theme: "system" | "light" | "dark";
  contrast: boolean;      // high contrast
  grey: boolean;          // greyscale: colour never carries meaning alone
  palette: "standard" | "redgreen" | "blueyellow";
  font: "atkinson" | "lexend";
  size: "normal" | "large" | "larger";
  spacing: boolean;       // wider letter and line spacing
  calm: boolean;          // calm mode: fewer things on screen, no movement
  motion: boolean;        // "No movement"
  plain: boolean;         // plain-language boxes
  pictures: boolean;      // pictures with key words
  speak: boolean;         // read aloud automatically
  sign: boolean;          // show available SASL clips with captions
  captions: boolean;      // show the words when it talks
  rate: "slow" | "normal";
  scan: boolean;          // single-switch scanning: the highlight moves by itself; a switch (Space or Enter) chooses
  scanSpeed: "slow" | "medium" | "fast";
  dwell: boolean;         // choose by resting the pointer (eye-gaze and head pointers)
  dwellSpeed: "slow" | "medium" | "fast";
  voiceIn: boolean;       // answer lesson questions by speaking (a grown-up turns it on)
  buddies: boolean;       // show Pholo and Hlompho in the corner of each page
  /** How Explore looks: "auto" matches the learner's age group. Presentation only: it changes nothing else. */
  look: ExploreLook;
}
export type ExploreLook = "auto" | "playful" | "adventure" | "modern" | "mature";
export const DEFAULT_PREFS: Prefs = { theme: "system", contrast: false, grey: false, palette: "standard", font: "atkinson", size: "normal", spacing: false, calm: false, motion: false, plain: false, pictures: false, speak: false, sign: false, captions: false, rate: "normal", scan: false, scanSpeed: "medium", dwell: false, dwellSpeed: "medium", voiceIn: false, buddies: true, look: "auto" };
/** Text size scales the whole page (every rem), not only body text, so headings, buttons and choices grow too. */
const SIZES = { normal: "100%", large: "112.5%", larger: "130%" };

export type TextSize = Prefs["size"];
/** The text size on its own, for adults' screens (learners set theirs in My way, with everything else). */
export function applyTextSize(size: TextSize, root: HTMLElement = document.documentElement) { root.style.fontSize = SIZES[size]; }

/** Animation only when it can't get in the way: not for "No movement", calm mode, or a device set to reduce motion. */
export const motionAllowed = (p: Prefs) => !p.motion && !p.calm && !globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function applyPrefs(p: Prefs, root: HTMLElement = document.documentElement) {
  const flag = (name: string, on: boolean) => root.toggleAttribute(name, on);
  if (p.theme === "system") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", p.theme);
  if (p.contrast) root.setAttribute("data-contrast", "high"); else root.removeAttribute("data-contrast");
  if (p.palette !== "standard") root.setAttribute("data-palette", p.palette); else root.removeAttribute("data-palette");
  if (p.motion || p.calm) root.setAttribute("data-motion", "reduce"); else root.removeAttribute("data-motion");
  root.setAttribute("data-font", p.font);
  flag("data-grey", p.grey); flag("data-calm", p.calm); flag("data-spacing", p.spacing); flag("data-plain", p.plain); flag("data-pictures", p.pictures);
  flag("data-anim", motionAllowed(p));
  root.style.fontSize = SIZES[p.size];
}
