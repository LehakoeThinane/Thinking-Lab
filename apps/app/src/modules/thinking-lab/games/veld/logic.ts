// Veld Balance (Inquiry and Systems Thinking: cause and effect in a system), ported from js/activities/veld.js.
// A living veld: rain grows grass, springbok eat grass, cheetahs eat springbok. The model was tuned so the veld starts
// in balance and each change has a clear, explainable ripple.
export interface Pop { grass: number; buck: number; cheetah: number }
export type Rain = 0 | 1 | 2;
export type Trend = "more" | "fewer" | "same";
export interface VeldQ { change: string; rain: Rain; set: Partial<Pop>; ask: keyof Pop; why: string }

export const VELD_START: Pop = { grass: 24, buck: 24, cheetah: 4 };
export function veldStep(s: Pop, rain: Rain): Pop {
  const fed = s.buck ? Math.min(1, s.grass / (s.buck * 1.5)) : 1;
  const grow = [-8, 18, 30][rain]! * (rain ? 1 - s.grass / 120 : 1);
  const grass = Math.max(0, Math.min(100, Math.round(s.grass + grow - Math.min(s.grass, s.buck * 0.6))));
  const births = Math.round(s.buck * 0.25 * fed), starve = fed < 0.6 ? Math.round(s.buck * (0.6 - fed)) : 0;
  const buck = Math.max(0, s.buck + births - Math.min(s.buck, s.cheetah) - starve);
  const prey = s.buck / Math.max(1, s.cheetah);
  const cheetah = Math.max(0, s.cheetah + (prey >= 7 && s.cheetah > 0 ? 1 : 0) - (prey < 3 ? Math.ceil(s.cheetah / 3) : 0));
  return { grass, buck, cheetah };
}
export function veldRun(start: Pop, rain: Rain, n: number) { const out = [start]; for (let i = 0; i < n; i++) out.push(veldStep(out[i]!, rain)); return out; }
// More, fewer or about the same: the biggest change from the start, so a boom that settles back still counts.
export function veldTrend(series: Pop[], key: keyof Pop): Trend {
  const s0 = Math.max(1, series[0]![key]); let best = 0;
  series.forEach(s => { const d = (s[key] - series[0]![key]) / s0; if (Math.abs(d) > Math.abs(best)) best = d; });
  return best > 0.15 ? "more" : best < -0.15 ? "fewer" : "same";
}
export const VELD_NAMES: Record<keyof Pop, string> = { grass: "grass", buck: "springbok", cheetah: "cheetahs" };
export const VELD_QS: Record<"younger" | "older", VeldQ[]> = {
  younger: [
    { change: "The rain stops for a long time.", rain: 0, set: {}, ask: "buck", why: "With no rain, the grass dries up. The springbok have nothing to eat, so there are fewer of them." },
    { change: "The cheetahs move far away.", rain: 1, set: { cheetah: 0 }, ask: "buck", why: "With no cheetahs hunting them, more springbok survive, so there are more of them, until the grass runs short." }
  ],
  older: [
    { change: "The rain stops for a long time.", rain: 0, set: {}, ask: "cheetah", why: "No rain, so less grass. Fewer springbok can find food. Then the cheetahs go hungry, so there are fewer cheetahs, a few seasons later." },
    { change: "The cheetahs move far away.", rain: 1, set: { cheetah: 0 }, ask: "grass", why: "Without cheetahs, the springbok herd grows. More springbok eat more grass, so there is less grass. One change rippled two steps away." },
    { change: "Lots of rain falls every season.", rain: 2, set: {}, ask: "cheetah", why: "More rain grows more grass. More springbok can be fed, and more springbok means more food for cheetahs." }
  ]
};
export const VB_TREND: Record<Trend, [string, string]> = { more: ["M12 21V3M4 11l8-8 8 8", "More"], fewer: ["M12 3v18M4 13l8 8 8-8", "Fewer"], same: ["M3 12h18M13 4l8 8-8 8", "About the same"] };
// The veld, drawn from the numbers: grass tufts, springbok and cheetahs (each shape stands for some animals).
export function veldScene(s: Pop, rain: Rain) {
  // Stable slots keep existing groups in place as the season changes.
  const herd = (name: "grass" | "buck" | "cheetah", count: number, columns: number, width: number, x: number, y: number, size: number) =>
    Array.from({ length: count }, (_, i) => {
      const row = Math.floor(i / columns);
      const left = x + ((i % columns) + row * 0.3) * width;
      const top = y + row * (size - 2) + (i % 2) * 3;
      return `<image href="/learning/pieces/${name}.webp" x="${left}" y="${top}" width="${size}" height="${size}"/>`;
    }).join("");
  const bucks = herd("buck", Math.min(14, Math.ceil(s.buck / 3)), 7, 28, 4, 66, 28);
  const cats = herd("cheetah", Math.min(8, s.cheetah), 4, 26, 207, 66, 28);
  const tufts = herd("grass", Math.round(s.grass / 3), 17, 18, 4, 120, 15);
  const sky = rain === 0 ? '<circle cx="270" cy="29" r="19" fill="var(--gold)"/>'
    : rain === 1 ? '<circle cx="265" cy="28" r="16" fill="var(--gold)"/><image href="/learning/pieces/clouds.webp" x="47" y="4" width="52" height="42"/>'
      : [20, 118, 220].map(x => `<image href="/learning/pieces/rain.webp" x="${x}" y="0" width="60" height="50"/>`).join("");
  return `<svg class="vb-scene" viewBox="0 0 320 154" aria-hidden="true">
    <rect width="320" height="154" fill="var(--sky)"/>${sky}
    <path d="M0 65L36 36 67 59 104 45 155 68 200 33 246 57 280 40 320 60V95H0Z" fill="var(--muted)" opacity=".32"/>
    <path d="M0 60Q63 51 109 67T214 59Q250 46 320 61V154H0Z" fill="${rain === 0 ? "var(--gold-soft)" : "var(--ok-soft)"}"/>
    ${bucks}${cats}${tufts}</svg>`;
}
// One small chart per population, each with its own line style and marker, so colour is never needed.
export function veldCharts(series: Pop[], n: number) {
  const W2 = 180, H = 40, row = (key: keyof Pop, max: number, style: string, mark: string) => {
    const pts = series.map((s, i): [number, number] => [6 + i * (W2 - 12) / Math.max(1, n - 1), H - 4 - (s[key] / max) * (H - 8)]);
    const m = pts.map(([x, y]) => mark === "c" ? `<circle cx="${x}" cy="${y}" r="2.6"/>` : mark === "s" ? `<rect x="${x - 2.4}" y="${y - 2.4}" width="4.8" height="4.8"/>` : `<path d="M${x} ${y - 3} l3 5 h-6 z"/>`).join("");
    return `<div class="vb-row"><span class="vb-lbl">${{ grass: "Grass", buck: "Springbok", cheetah: "Cheetahs" }[key]}</span>
      <svg viewBox="0 0 ${W2} ${H}" aria-hidden="true"><polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="${style}"/><g fill="var(--ink)">${m}</g></svg>
      <b class="vb-num">${series[series.length - 1]![key]}</b></div>`;
  };
  return `<div class="vb-charts">${row("grass", 100, "", "c")}${row("buck", 50, "6 3", "s")}${row("cheetah", 10, "2 3", "t")}</div>`;
}
export const veldSummary = (s: Pop, season: number) => `Season ${season}: grass ${s.grass} out of 100, ${s.buck} springbok, ${s.cheetah} cheetah${s.cheetah === 1 ? "" : "s"}.`;
