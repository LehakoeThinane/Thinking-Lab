import metaFile from "../review/activity-meta.json";
import type { Cohort } from "./curriculum";
import { domainIdOf, isDomainId, type DomainId } from "./domains";
import type { CatalogueEntry, Question, Unit } from "./types";

// One activity record for every kind of activity (lessons now, Thinking Lab games through the thinking-lab module, the
// real-world skills later), so activities can be listed, filtered and linked to the learning domains in one way.
//
// Rules: the record is built from what each activity already holds; nothing is guessed. A field with nothing behind it
// yet stays empty and is listed in `awaiting`. Facts added after review (secondary domains, accessibility requirements,
// developmental considerations, learner profile contributions) live in review/activity-meta.json, keyed by activity ID,
// so the lesson packs are never rewritten. It is kept out of data/, which tools/export-content.mjs clears and regenerates
// (it deletes every .json file there); src/review-file.test.ts runs the export and checks it leaves the file untouched.

export type ActivityKind = "lesson" | "game";

/**
 * Ways a learner responds, in the verbs of V0.5 section 7.6 ("Learner Response Options"): only those an activity
 * actually offers today.
 */
export type ResponseMode = "choosing" | "arranging" | "building" | "writing" | "drawing" | "speaking";

/** What is known about an activity once reviewed, kept apart from the lesson packs. */
export interface ActivityMeta {
  /** Other domains the activity also develops. Empty until specialists have reviewed and tagged it. */
  secondaryDomains?: DomainId[];
  accessibility?: string[];
  developmental?: string[];
  profileContributions?: string[];
  /** Age bands specialists have reviewed this activity for. Unset: not reviewed for any band (suitability unknown). */
  ageBandsReviewed?: Cohort[];
  /** Required whenever secondary domains or reviewed age bands are set: who reviewed them, and when (YYYY-MM-DD). */
  reviewedBy?: string;
  reviewedOn?: string;
}
interface MetaFile { about: string; activities: Record<string, ActivityMeta> }
export const ACTIVITY_META = (metaFile as MetaFile).activities;
const metaOf = (id: string): ActivityMeta => ACTIVITY_META[id] ?? {};

/** Enough to list an activity and place it in its domains. Built without loading the full lesson. */
export interface ActivitySummary {
  id: string;
  kind: ActivityKind;
  title: string;
  description: string;
  primaryDomain: DomainId;
  secondaryDomains: DomainId[];
  /**
   * Lessons: the curriculum levels they are written for (see levelName). A curriculum level is not an age and is never
   * converted into one. Games: null, they have no curriculum level.
   */
  levels: { from: number; to: number } | null;
  subject?: string;
  curriculum?: string;
}

/** The full record (Phase 3 of the domains brief). Lessons need their pack loaded first. */
export interface ActivityDetail extends ActivitySummary {
  learningIntention: string;
  instructions: string[];
  /**
   * Age suitability. Unknown until specialists review it, band by band (3-6, 7-12, 13-18, 19-25). It is never worked
   * out from the curriculum level, and it never hides an activity from a learner: which lessons a learner sees depends
   * on their level and curriculum, set by the adults who know them.
   */
  ageSuitability: { reviewedBands: Cohort[]; note: string };
  /** Ways of responding the activity's own documentation confirms. */
  responseModes: ResponseMode[];
  /** Ways seen in the activity but not yet confirmed by its documentation: unresolved, not verified facts. */
  responseModesToConfirm: ResponseMode[];
  /** Hints and other support offered inside the activity, plain words. */
  supports: string[];
  reflection: { question: string | null; ways: ResponseMode[] };
  feedback: string;
  /** What the activity shows about how the learner works, as its authors described it. */
  observations: string[];
  /**
   * Automatic adaptation rules (@tl/adaptation, docs/adaptation-rules.md). "none implemented yet" means no rules have
   * been built or validated for this kind of activity. It says nothing about whether the activity suits a learner who
   * needs different support: every activity keeps its own supports and the platform's (PLATFORM_SUPPORTS).
   */
  adaptation: { rules: "lesson rules" | "none implemented yet"; note: string };
  /** What is saved when the learner takes part. */
  outputs: string;
  accessibility: string[];
  developmental: string[];
  profileContributions: string[];
  /** Fields with nothing behind them yet, awaiting specialist input. */
  awaiting: string[];
}

/** Supports every activity gets from the platform, whatever its kind (My way and the talk board). */
export const PLATFORM_SUPPORTS = [
  "Read aloud", "Text size", "Calm screen and no movement", "Switch scanning", "Choosing by resting the pointer", "Talk board", "Take a break", "I need help"
];

const MODE_OF: Record<Question["type"], ResponseMode> = { mcq: "choosing", num: "writing", order: "arranging", sort: "arranging" };
const modeOf = (q: Question): ResponseMode => (q.type === "num" && q.options?.length ? "choosing" : MODE_OF[q.type]);

function primaryOf(entry: Pick<CatalogueEntry, "id" | "domain">): DomainId {
  const id = domainIdOf(entry.domain);
  if (!id) throw new Error(`${entry.id} names a domain that is not one of the four: ${entry.domain}`);
  return id;
}

/** A lesson's summary, from the catalogue that ships with the app. */
export function lessonSummary(e: CatalogueEntry): ActivitySummary {
  const meta = metaOf(e.id);
  return {
    id: e.id, kind: "lesson", title: e.title, description: e.topic, primaryDomain: primaryOf(e), secondaryDomains: meta.secondaryDomains ?? [],
    levels: { from: e.grade, to: e.upTo ?? e.grade }, subject: e.subject, ...(e.curriculum ? { curriculum: e.curriculum } : {})
  };
}

/** A lesson's full record, from its pack. */
export function lessonDetail(e: CatalogueEntry, u: Unit): ActivityDetail {
  const meta = metaOf(e.id), modes = [...new Set(u.questions.map(modeOf))];
  const hints = Math.max(0, ...u.questions.map(q => q.hints.length));
  const easier = u.questions.some(q => (q.type === "mcq" || q.type === "num") && (q.options?.length ?? 0) > 2); // as the lesson player offers it
  return finish({
    ...lessonSummary(e),
    learningIntention: u.intention,
    instructions: [u.prompt].filter(Boolean),
    ageSuitability: { reviewedBands: meta.ageBandsReviewed ?? [], note: "Written for a curriculum level, which is not an age. Suitability for each age band has not been reviewed." },
    responseModes: modes,
    responseModesToConfirm: [],
    supports: [
      `Up to ${hints} hint${hints === 1 ? "" : "s"} for each question`, "A worked example, one step at a time", "Word help with pictures",
      ...(easier ? ["Make it easier (two choices)"] : []), "Move on without answering", "Answer by speaking, when it is switched on in My way"
    ],
    reflection: { question: u.reflect.q, ways: ["choosing", "drawing"] },
    feedback: "An explanation after each answer, and a closing message that names what the learner did.",
    observations: [u.teacher].filter(Boolean),
    adaptation: { rules: "lesson rules", note: "The lesson rules apply: help sooner, shorter lessons, fewer choices to start, break offers, a take-your-time reminder, and level suggestions for an adult to decide." },
    outputs: "One record for each question: shown without support, with support, not yet shown, or idea shared; how it was answered; hints used; support chosen; and the reflection.",
    accessibility: meta.accessibility ?? [], developmental: meta.developmental ?? [], profileContributions: meta.profileContributions ?? [], awaiting: []
  });
}

/** Lists the fields that have nothing behind them yet. */
export function finish(d: ActivityDetail): ActivityDetail {
  const awaiting = [
    ...(d.secondaryDomains.length ? [] : ["Secondary domains (to be tagged after review)"]),
    ...(d.ageSuitability.reviewedBands.length ? [] : ["Age suitability (not reviewed for any age band)"]),
    ...(d.responseModesToConfirm.length ? ["Ways of responding to confirm in the activity's documentation"] : []),
    ...(d.developmental.length ? [] : ["Developmental considerations"]),
    ...(d.accessibility.length ? [] : ["Accessibility requirements beyond the platform's supports"]),
    ...(d.profileContributions.length ? [] : ["Learner profile contributions"])
  ];
  return { ...d, awaiting };
}

/** Problems with the activity metadata file: unknown activities, unknown domains, or tagging without a review. */
export function metaProblems(knownIds: ReadonlySet<string>, primaryOfId: (id: string) => DomainId | undefined, meta: Record<string, ActivityMeta> = ACTIVITY_META): string[] {
  const out: string[] = [];
  for (const [id, m] of Object.entries(meta)) {
    if (!knownIds.has(id)) out.push(`${id}: no such activity`);
    const sec = m.secondaryDomains ?? [];
    if (sec.some(d => !isDomainId(d))) out.push(`${id}: a secondary domain that is not one of the four`);
    if (sec.includes(primaryOfId(id) as DomainId)) out.push(`${id}: its primary domain is also listed as secondary`);
    if (new Set(sec).size !== sec.length) out.push(`${id}: a secondary domain listed twice`);
    if ((sec.length || m.ageBandsReviewed?.length) && !(m.reviewedBy && /^\d{4}-\d{2}-\d{2}$/.test(m.reviewedOn ?? ""))) out.push(`${id}: reviewed additions need reviewedBy and reviewedOn`);
    if ((m.ageBandsReviewed ?? []).some(b => !["3-6", "7-12", "13-18", "19-25"].includes(b))) out.push(`${id}: an age band that is not one of the four`);
  }
  return out;
}
