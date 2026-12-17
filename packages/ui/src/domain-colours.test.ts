import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The learning domain colours (tokens.css), checked in every display mode: contrast with the page and cards, contrast of
// the icon on each colour, text on each soft tint, and how distinct the four stay, including under simulated colour
// vision deficiencies (Machado, Oliveira and Fernandes 2009). In greyscale they must differ in lightness. The colours never
// carry meaning alone: every domain also shows its icon and name (checked in the Explore tests).
const css = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");

const hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h: string) => { const [r, g, b] = hex(h).map(lin) as [number, number, number]; return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number]; return (x + 0.05) / (y + 0.05); };
const SIM: Record<string, number[][]> = {
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]]
};
function lab(h: string, sim?: string): [number, number, number] {
  let v = hex(h).map(lin);
  if (sim) v = SIM[sim]!.map(row => Math.min(1, Math.max(0, row.reduce((s, m, j) => s + m * v[j]!, 0))));
  const [r, g, b] = v as [number, number, number];
  const X = 0.4124 * r + 0.3576 * g + 0.1805 * b, Y = 0.2126 * r + 0.7152 * g + 0.0722 * b, Z = 0.0193 * r + 0.1192 * g + 0.9505 * b;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116), fx = f(X / 0.95047), fy = f(Y), fz = f(Z / 1.08883);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
const diff = (a: string, b: string, sim?: string) => Math.hypot(...lab(a, sim).map((x, i) => x - lab(b, sim)[i]!));

// Each block in tokens.css that sets the domain colours, read by its selector.
const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*--dom-1:[^{}]*)\}/g)].map(m => ({
  selector: m[1]!.trim().split("\n").pop()!.trim(),
  vars: Object.fromEntries([...m[2]!.matchAll(/--(dom-[\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map(v => [v[1]!, v[2]!]))
}));
// The page and card colours, and text colours, of each mode (from the same file).
const LIGHT = { bg: ["#F6F0E6", "#FFFFFF"], ink: "#2D2531", muted: "#5C5161" }, DARK = { bg: ["#211620", "#2C1F2B"], ink: "#EEE6EE", muted: "#BBAAB9" };
const MODES: { name: string; selectors: string[]; base: typeof LIGHT; sims: (string | undefined)[]; grey?: boolean }[] = [
  { name: "light", selectors: [":root"], base: LIGHT, sims: [undefined] },
  { name: "dark", selectors: [':root:not([data-theme="light"])', ':root[data-theme="dark"]'], base: DARK, sims: [undefined] },
  { name: "red-green safe", selectors: [':root[data-palette="redgreen"]'], base: LIGHT, sims: ["protan", "deutan"] },
  { name: "red-green safe, dark", selectors: [':root[data-palette="redgreen"]:not([data-theme="light"])', ':root[data-palette="redgreen"][data-theme="dark"]'], base: DARK, sims: ["protan", "deutan"] },
  { name: "blue-yellow safe", selectors: [':root[data-palette="blueyellow"]'], base: LIGHT, sims: ["tritan"] },
  { name: "blue-yellow safe, dark", selectors: [':root[data-palette="blueyellow"]:not([data-theme="light"])', ':root[data-palette="blueyellow"][data-theme="dark"]'], base: DARK, sims: ["tritan"] },
  { name: "greyscale", selectors: [":root[data-grey]"], base: { bg: ["#EFEFEF", "#FAFAFA"], ink: "#2B2B2B", muted: "#5E5E5E" }, sims: [], grey: true },
  { name: "greyscale, dark", selectors: [':root[data-grey]:not([data-theme="light"])', ':root[data-grey][data-theme="dark"]'], base: { bg: ["#1F1F1F", "#282828"], ink: "#E8E8E8", muted: "#B0B0B0" }, sims: [], grey: true }
];
const KEYS = ["dom-1", "dom-2", "dom-3", "dom-4"], pairs = (xs: string[]) => xs.flatMap((a, i) => xs.slice(i + 1).map(b => [a, b] as const));

describe("learning domain colours", () => {
  it("are set in every display mode, the same wherever a mode is set twice", () => {
    for (const m of MODES) {
      const found = m.selectors.map(s => blocks.find(b => b.selector === s)?.vars);
      expect(found.every(Boolean), m.name).toBe(true);
      for (const v of found) expect(v, m.name).toEqual(found[0]);
      expect(Object.keys(found[0]!).sort(), m.name).toEqual([...KEYS, ...KEYS.map(k => `${k}-soft`), "dom-on"].sort());
    }
  });
  for (const m of MODES) it(`are accessible and distinct in ${m.name}`, () => {
    const v = blocks.find(b => b.selector === m.selectors[0])!.vars, doms = KEYS.map(k => v[k]!);
    for (const d of doms) {
      for (const bg of m.base.bg) expect(contrast(d, bg), `${d} on ${bg}`).toBeGreaterThanOrEqual(4.5); // also covers high contrast
      expect(contrast(v["dom-on"]!, d), `icon on ${d}`).toBeGreaterThanOrEqual(4.5);
    }
    for (const k of KEYS) for (const text of [m.base.ink, m.base.muted]) expect(contrast(text, v[`${k}-soft`]!), `${text} on ${k}-soft`).toBeGreaterThanOrEqual(4.5);
    if (m.grey) for (const [a, b] of pairs(doms)) expect(Math.abs(lab(a)[0] - lab(b)[0]), `lightness ${a} ${b}`).toBeGreaterThanOrEqual(10);
    else for (const sim of m.sims) for (const [a, b] of pairs(doms)) expect(diff(a, b, sim), `${a} ${b} ${sim ?? ""}`).toBeGreaterThanOrEqual(20);
  });
});
