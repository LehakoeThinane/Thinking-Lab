// Levels and learning areas, carried over from the live app (js/core/profile.js).
// Age only sets wording and look; level is chosen separately, because age is not a proxy for ability.

export type Cohort = "3-6" | "7-12" | "13-18" | "19-25";
export const COHORTS: Record<Cohort, string> = { "3-6": "3 to 6 years", "7-12": "7 to 12 years", "13-18": "13 to 18 years", "19-25": "19 to 25 years" };
// Age bands guide presentation only. There are no age-based level lists or default levels: any learner can be given any
// level, and a learner without one is unassigned until an adult chooses (docs/learning-domains.md).
export const ALL_LEVELS = [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
/**
 * Stored for a subject an adult has deliberately left without a level. No lesson has this level, so every app version,
 * including older ones still open on a device, finds no lessons for that subject (rather than falling back to another level).
 */
export const LEVEL_UNASSIGNED = -100;
/** How one subject's level is set: its own level, following the main level, or deliberately unassigned. */
export type SubjectLevel = { kind: "own"; level: number } | { kind: "main" } | { kind: "unassigned" };
export function subjectSetting(levels: Partial<Record<string, number>>, area: string): SubjectLevel {
  const v = levels[area];
  return v === LEVEL_UNASSIGNED ? { kind: "unassigned" } : typeof v === "number" ? { kind: "own", level: v } : { kind: "main" };
}
/** The level a subject works at: its own, else the main level. Null when unassigned (deliberately, or with no main level). */
export function subjectLevel(levels: Partial<Record<string, number>>, area: string, main: number | null): number | null {
  const s = subjectSetting(levels, area);
  return s.kind === "own" ? s.level : s.kind === "main" ? main : null;
}
export const levelName = (g: number) => (g === -1 ? "Early years" : g === 0 ? "Grade R" : g === 13 ? "Adult learning" : `Grade ${g}`);
/** The level in a stored level name ("Grade 4" → 4, "Grade R" → 0); null when none was chosen ("" or anything else). */
export function levelFromName(name: string): number | null {
  if (/early years/i.test(name)) return -1;
  if (/grade r\b/i.test(name)) return 0;
  if (/adult/i.test(name)) return 13;
  const m = name.match(/grade\s*(\d+)/i);
  return m ? Number(m[1]) : null;
}
/** A learner's level when added, for display: the stored text, or "Level not chosen yet" when there is none. */
export const levelWhenAdded = (stored: string) => stored.trim() || "Level not chosen yet";
export const packOf = (g: number) => (g === -1 ? "early" : g === 13 ? "adult" : `grade-${g}`);
export const curriculumName = (g: number) => (g === -1 ? "NCF aligned" : g === 13 ? "GETCA and life and work skills" : "CAPS aligned");

// Learning areas group subject names that change between phases, so a learner can work at a different level in each.
export type Area = "maths" | "language" | "life" | "science" | "creative" | "inquiry";
export const AREAS: Record<Area, [string, string[]]> = {
  maths: ["Maths", ["Mathematics", "Mathematical Literacy", "Advanced Programme Mathematics", "Mathematics: Analysis and Approaches", "Mathematics: Applications and Interpretation", "Exploring Mathematics"]],
  language: ["Language", ["English Home Language", "English", "Language and Literature", "Language", "Language A: Language and Literature", "Communication"]],
  life: ["Life skills", ["Life Skills", "Life Orientation", "Life and work skills", "Identity and Belonging", "Well-being", "Personal, Social and Physical Education", "Social Studies", "Social Sciences", "History", "Geography", "Economic and Management Sciences", "Business Studies", "Accounting", "Economics"]],
  science: ["Science and technology", ["Natural Sciences and Technology", "Natural Sciences", "Life Sciences", "Combined Science", "Sciences", "Science", "Biology", "Chemistry", "Physics", "Knowledge and Understanding of the World", "Information and Communication Technology", "Physical Sciences", "Technology"]],
  creative: ["Creativity", ["Creativity", "Arts", "Creative Arts", "Visual Arts"]],
  inquiry: ["Thinking and inquiry", ["Theory of Knowledge", "Extended Essay"]]
};
export const areaOf = (subject: string): Area => (Object.keys(AREAS) as Area[]).find(a => AREAS[a][1].includes(subject)) ?? "life";
/** The platform stores age groups as words; the curriculum model uses ranges. */
export const cohortFor = (c: "early" | "child" | "teen" | "adult"): Cohort => ({ early: "3-6", child: "7-12", teen: "13-18", adult: "19-25" } as const)[c];
