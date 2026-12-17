import { AREAS, CATALOGUE, lessonsIn, levelFromName, subjectLevel, type Area, type CatalogueEntry, type ChoiceQuestion, type NumberQuestion, type Question } from "@tl/content";
import type { Learner } from "@tl/data";

// The lesson rules, ported from js/learn/lesson.js as pure functions.

/** Answers compare without spaces, case, a leading "R" for rand, or the decimal sign used. */
export const norm = (v: string | number | null | undefined) => String(v ?? "").toLowerCase().replace(/\s+/g, "").replace(/^r/, "").replace(/\./g, ",");

/** Keep at most one choice in three whenever the lesson has enough hands-on tasks. */
export function pickQuestions<T extends Question>(qs: T[], short: boolean): T[] {
  if (!short || qs.length <= 3) return qs;
  const preferred = [0, Math.floor(qs.length / 2), qs.length - 1];
  // Keep the usual spread where possible. Replace extra choices in lesson order.
  const choice = (i: number) => {
    const q = qs[i]!;
    return q.type === "mcq" || (q.type === "num" && !!q.options);
  };
  const firstChoice = preferred.find(choice);
  const selected = preferred.filter(i => !choice(i) || i === firstChoice);
  for (let i = 0; i < qs.length && selected.length < 3; i++) {
    if (!choice(i) && !selected.includes(i)) selected.push(i);
  }
  if (selected.length < 3) return preferred.map(i => qs[i]!);
  return selected.sort((a, b) => a - b).map(i => qs[i]!);
}

export const shuffle = <T,>(a: readonly T[]): T[] => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j]!, b[i]!]; } return b; };
const rightIndex = (q: ChoiceQuestion | NumberQuestion) => (q.type === "mcq" ? q.answer : (q.options ?? []).findIndex(o => norm(o) === norm(q.answer)));
/** Two choices: the right answer and one other, in a random order. */
export function twoChoices(q: ChoiceQuestion | NumberQuestion, shown: number[]): number[] {
  const right = rightIndex(q), other = shown.find(i => i !== right) ?? (q.options ?? []).findIndex((_, i) => i !== right);
  return shuffle([right, other]);
}

export interface Answer { picked: number | null; typed: string; order: number[]; sortPlace: (number | null)[] }
/** "missing" when the learner hasn't answered yet (with what to tell them), otherwise right or wrong. */
export function check(q: Question, a: Answer, typing: boolean): { missing: string } | { ok: boolean } {
  if (q.type === "mcq" || (q.type === "num" && !typing)) {
    if (a.picked === null) return { missing: "Choose an answer first." };
    return { ok: q.type === "mcq" ? a.picked === q.answer : norm(q.options?.[a.picked]) === norm(q.answer) };
  }
  if (q.type === "num") {
    if (!a.typed.trim()) return { missing: "Type your answer first." };
    return { ok: [q.answer, ...(q.accept ?? [])].some(x => norm(x) === norm(a.typed)) };
  }
  if (q.type === "order") {
    if (a.order.length < q.items.length) return { missing: "Put all of them in order first." };
    return { ok: a.order.every((v, k) => q.items[v] === q.items[k]) }; // by wording, so two identical steps can go either way
  }
  if (a.sortPlace.length !== q.items.length || a.sortPlace.some(v => v === null)) return { missing: "Sort all of them first." };
  return { ok: a.sortPlace.every((v, i) => v === q.answer[i]) };
}

/** Long texts are shown in short parts. Lesson html comes only from this repo's reviewed content. */
export function passageParts(html: string): { html: string; text: string }[] {
  const t = document.createElement("template"); t.innerHTML = html.trim();
  const box = t.content.querySelector(".passage-text");
  return box ? [...box.children].map(el => ({ html: el.outerHTML, text: (el.textContent ?? "").replace(/\s+/g, " ").trim() })).filter(p => p.text) : [];
}

/** A level name as the portal stores it ("Grade 9", "Grade R") to a level number, or null. Lives in @tl/content. */
export { levelFromName };

export interface LessonChoices { levels?: Partial<Record<string, number>>; mathsSubject?: "maths" | "lit" | null; curriculum?: string | null }
export interface AreaLessons { area: Area; level: number; units: CatalogueEntry[]; standIn: boolean }
/**
 * The lessons a learner sees, by learning area: at the level the adults chose for that area (or the main level), for
 * their curriculum. Shared by Learn and by anything else that lists lessons, so every view shows the same lessons.
 * Age never sets a level: a subject with no level chosen is listed in `waiting` and gets no lessons.
 */
export function lessonsFor(learner: Learner, c: LessonChoices = {}): { level: number | null; curriculum: string; areas: AreaLessons[]; waiting: Area[] } {
  const curriculum = c.curriculum ?? learner.curriculum, choice = { curriculum, maths: c.mathsSubject };
  const level = levelFromName(learner.level), areas: AreaLessons[] = [], waiting: Area[] = [];
  for (const area of Object.keys(AREAS) as Area[]) {
    const at = subjectLevel(c.levels ?? {}, area, level);
    if (at === null) { waiting.push(area); continue; }
    const found = lessonsIn(CATALOGUE, area, at, choice);
    if (found.units.length) areas.push({ area, level: at, units: found.units, standIn: found.standIn });
  }
  return { level, curriculum, areas, waiting };
}
