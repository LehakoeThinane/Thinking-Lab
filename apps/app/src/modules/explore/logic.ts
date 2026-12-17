import { ACTIVITY_META, AREAS, lessonSummary, type ActivitySummary, type Area, type DomainId } from "@tl/content";
import type { Learner } from "@tl/data";
import { lessonsFor, type LessonChoices } from "../learning";
import { GAME_ACTIVITIES } from "../thinking-lab";

// What one learning domain contains for one learner: the only rule Explore uses, whatever its look.
// Lessons come from lessonsFor, exactly as Learn shows them (the learner's levels and curriculum; age never filters).
// Games have no curriculum level, so every domain always has its games. Activities from other domains appear under
// "also uses" only when specialists have reviewed and tagged that domain as secondary (review/activity-meta.json).
export interface SubjectGroup { area: Area; label: string; lessons: ActivitySummary[] }
export interface DomainContents {
  domain: DomainId;
  games: ActivitySummary[];
  subjects: SubjectGroup[];
  /** Subjects with no level chosen yet: their lessons are not shown anywhere until one is chosen. */
  waiting: Area[];
  /** Activities whose reviewed secondary domains include this one. */
  alsoUses: ActivitySummary[];
}

const reviewed = (id: string) => { const m = ACTIVITY_META[id]; return !!(m?.reviewedBy && m.reviewedOn); };

export function domainContents(learner: Learner, choices: LessonChoices, domain: DomainId): DomainContents {
  const view = lessonsFor(learner, choices);
  const lessons = view.areas.map(a => ({ area: a.area, label: AREAS[a.area][0], lessons: a.units.map(lessonSummary) }));
  const games: ActivitySummary[] = GAME_ACTIVITIES;
  const all = [...games, ...lessons.flatMap(g => g.lessons)];
  return {
    domain,
    games: games.filter(g => g.primaryDomain === domain),
    subjects: lessons.map(g => ({ ...g, lessons: g.lessons.filter(l => l.primaryDomain === domain) })).filter(g => g.lessons.length),
    waiting: view.waiting,
    alsoUses: all.filter(a => a.primaryDomain !== domain && a.secondaryDomains.includes(domain) && reviewed(a.id))
  };
}
