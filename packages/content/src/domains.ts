import { COHORTS, type Cohort } from "./curriculum";

// The four learning domains of the 2to.iQ Learning Framework: the one place they are defined.
//
// Authority: "2to.iQ Learning Framework and Pilot Curriculum Concept V0.5". Framework wording below is quoted from it,
// and every piece names the section it comes from. Anything not in V0.5 is marked as a draft awaiting specialist
// validation. The domains are interconnected ways of thinking, not school subjects (V0.5, sections 5.2 and 7.5).
//
// Ages: the platform serves learners aged 3 to 25, in the four provisional bands of ./curriculum (Cohort). V0.5's pilot
// focuses on ages 8 to 12. The domains and their framework wording stay the same for every band, but that wording has
// only been framed for the pilot: it is not presented as validated for other ages. How the domains are presented to a
// learner may change by band; any such adaptation is a proposal until specialists validate it. A learner's band is set
// by the adults who know them (Learner.cohort), not worked out from a birth date, and it does not decide their level,
// abilities or preferred ways of taking part: levels and My way choices are set separately.

/** Permanent domain IDs. Stored and compared everywhere; never derived from, or changed with, a display name. */
export const DOMAIN_IDS = ["communication-expression", "logical-analytical", "inquiry-systems", "creativity-metacognition"] as const;
export type DomainId = (typeof DOMAIN_IDS)[number];

/** The official names: canonical labels for formal reports and adult screens (V0.5, sections 5.2 and 7). */
export type OfficialDomainName = "Communication and Expression" | "Logical and Analytical Thinking" | "Inquiry and Systems Thinking" | "Creativity and Metacognition";

/** The V0.5 sections this file cites. Anything else must be marked as a draft. */
export const V05_SECTIONS = ["5 (Why Ages 8–12?)", "5.2", "5.3", "5.4", "5.5", "5.6", "7", "7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "11.1"] as const;
export type Source = { doc: "V0.5"; section: (typeof V05_SECTIONS)[number] } | { draft: true; note: string };
/** A piece of framework content and where it comes from. */
export interface Sourced<T> { value: T; source: Source }
const v05 = <T,>(section: (typeof V05_SECTIONS)[number], value: T): Sourced<T> => ({ value, source: { doc: "V0.5", section } });

/** The V0.5 alignment table for one domain (section 7.6). V0.5 says the table is "illustrative, not prescriptive". */
export interface CapsAlignment {
  learningAreas: string; exampleActivity: string; whatWeObserve: string; evidenceCaptured: string; responseOptions: string[]; whatProgressLooksLike: string;
}

/** How a domain is presented to learners in one age band. Proposals only, until specialists validate them. */
export interface BandPresentation { label?: string; summary?: string; status: "proposal" }

export interface LearningDomain {
  id: DomainId;
  /** The framework's order (V0.5, section 7). */
  order: 1 | 2 | 3 | 4;
  name: OfficialDomainName;
  /** For learner-facing screens only. Never a replacement for the official name in reports or stored data. */
  shortLabel: string;
  /** The opening description of the domain. */
  description: Sourced<string>;
  /** Primary focus, from the pilot curriculum structure table. */
  primaryFocus: Sourced<string>;
  /** The purpose of the domain, in the framework's words. */
  purpose: Sourced<string[]>;
  /** What the pilot observes within the domain. */
  observes: Sourced<string[]>;
  /** The kinds of learning experiences the domain may include. */
  learningExperiences: Sourced<string[]>;
  /** How this domain contributes to the whole, alongside the other three. */
  contribution: Sourced<string>;
  caps: Sourced<CapsAlignment>;
  /**
   * Learning intentions and outcomes for the domain. V0.5 does not set these out per domain (its purpose statements,
   * what is observed and "What Progress Looks Like" in section 7.6 are the nearest), so this stays empty until the
   * framework or its specialists provide them.
   */
  learningIntentions: Sourced<string>[];
  /** Learner-facing presentation per age band. Empty: the short label is used until proposals are written and validated. */
  presentation: Partial<Record<Cohort, BandPresentation>>;
}

export const DOMAINS: readonly LearningDomain[] = [
  {
    id: "communication-expression", order: 1, name: "Communication and Expression", shortLabel: "Communication & Expression",
    description: v05("5.3", "The Communication and Expression domain focuses on how learners receive, organise, interpret, and communicate information."),
    primaryFocus: v05("5.2", "Understanding, communication, language, and expression of ideas"),
    purpose: v05("7.1", [
      "Communication and Expression is the first domain within the 2to.iQ Learning Framework because communication sits at the centre of learning.",
      "The purpose of this domain is therefore not only to develop literacy and communication skills, but also to explore how different learners choose to express understanding when given meaningful options."
    ]),
    observes: v05("7.1", [
      "How learners engage with language-based activities.",
      "Preferred modes of communication.",
      "Differences between receptive and expressive communication.",
      "How learners organise and share ideas.",
      "How alternative forms of expression influence engagement and confidence."
    ]),
    learningExperiences: v05("5.3", ["Reading and listening activities.", "Storytelling.", "Discussion and debate.", "Visual communication.", "Multimedia creation.", "Reflective communication tasks.", "Presentation activities."]),
    contribution: v05("7.5", "Communication and Expression provides insight into how learners share ideas and demonstrate understanding."),
    caps: v05("7.6", {
      learningAreas: "English Home / First Additional Language; Life Skills",
      exampleActivity: "Learner explores a short story and demonstrates understanding in their chosen format",
      whatWeObserve: "Receptive vs expressive communication; preferred mode; idea organisation",
      evidenceCaptured: "Written response, audio recording, visual storyboard, or digital presentation",
      responseOptions: ["Speaking", "drawing", "writing", "choosing", "recording", "arranging"],
      whatProgressLooksLike: "Broader vocabulary; more confident idea organisation; willingness to try new modes"
    }),
    learningIntentions: [],
    presentation: {}
  },
  {
    id: "logical-analytical", order: 2, name: "Logical and Analytical Thinking", shortLabel: "Logical & Analytical",
    description: v05("7.2", "Logical and Analytical Thinking focuses on the processes through which learners reason, identify patterns, solve problems, evaluate information, and make decisions."),
    primaryFocus: v05("5.2", "Reasoning, problem-solving, patterns, decision-making"),
    purpose: v05("7.2", [
      "The intention is not simply to assess whether learners can produce correct answers. Rather, it is to understand how learners approach problems, how they organise thinking, and how they respond to increasingly complex cognitive challenges.",
      "For the pilot, this domain provides an opportunity to observe structured thinking in action."
    ]),
    observes: v05("7.2", [
      "How do learners approach unfamiliar problems?",
      "How do learners respond to challenge and uncertainty?",
      "How much support is required before learners can proceed independently?",
      "How do different learners organise reasoning processes?",
      "How do adaptive supports influence confidence and persistence?"
    ]),
    learningExperiences: v05("5.4", ["Mathematical investigations.", "Pattern recognition activities.", "Logic puzzles.", "Data interpretation.", "Problem-solving challenges.", "Strategic decision-making exercises."]),
    contribution: v05("7.5", "Logical and Analytical Thinking helps reveal how learners reason, solve problems, and work through complexity."),
    caps: v05("7.6", {
      learningAreas: "Mathematics; Natural Sciences",
      exampleActivity: "Learner solves a real-world pattern or problem using available tools",
      whatWeObserve: "Problem-solving approach; use of supports; reasoning process; response to challenge",
      evidenceCaptured: "Step-by-step work, verbal explanation, annotated diagram, or digital output",
      responseOptions: ["Building", "arranging", "speaking", "writing", "selecting", "demonstrating"],
      whatProgressLooksLike: "Greater independence; increased persistence; ability to explain reasoning"
    }),
    learningIntentions: [],
    presentation: {}
  },
  {
    id: "inquiry-systems", order: 3, name: "Inquiry and Systems Thinking", shortLabel: "Inquiry & Systems",
    description: v05("7.3", "Inquiry and Systems Thinking focus on curiosity, investigation, exploration, and the ability to understand relationships between ideas, events, and systems."),
    primaryFocus: v05("5.2", "Curiosity, investigation, relationships, systems understanding"),
    purpose: v05("7.3", [
      "The purpose is to explore how learners make sense of complexity.",
      "The goal is not simply to teach information, but to understand how learners investigate, connect, and construct meaning."
    ]),
    observes: v05("5.5", ["The purpose is not simply to acquire information but to observe how learners ask questions, gather evidence, identify patterns, and construct understanding."]),
    learningExperiences: v05("5.5", ["Guided investigations.", "Observation activities.", "Simple experiments.", "Community-based questions.", "Research tasks.", "Cause-and-effect explorations.", "Systems mapping activities."]),
    contribution: v05("7.5", "Inquiry and Systems Thinking explores how learners investigate relationships, patterns, and interconnected systems."),
    caps: v05("7.6", {
      learningAreas: "Natural Sciences; Social Sciences; Life Skills",
      exampleActivity: "Learner investigates a community or environmental question of their choice",
      whatWeObserve: "Curiosity; question quality; use of evidence; ability to connect ideas across contexts",
      evidenceCaptured: "Investigation journal, recorded observation, visual map, or research summary",
      responseOptions: ["Drawing", "writing", "recording", "photographing", "arranging", "presenting"],
      whatProgressLooksLike: "More sophisticated questions; better evidence use; recognition of cause and effect"
    }),
    learningIntentions: [],
    presentation: {}
  },
  {
    id: "creativity-metacognition", order: 4, name: "Creativity and Metacognition", shortLabel: "Creativity & Metacognition",
    description: v05("5.6", "The Creativity and Metacognition domain focuses on innovation, reflection, self-awareness, and learning processes."),
    primaryFocus: v05("5.2", "Reflection, innovation, self-awareness, and learning strategies"),
    purpose: v05("7.4", [
      "Traditional education often focuses on what learners know. This domain focuses on how learners think about what they know.",
      "The purpose of this domain is not to assess artistic ability."
    ]),
    observes: v05("7.4", ["Reflect on their own learning.", "Evaluate progress.", "Develop self-awareness.", "Generate original ideas.", "Approach challenges creatively.", "Adapt strategies when circumstances change."]),
    learningExperiences: v05("5.6", ["Creative challenges.", "Design projects.", "Reflection journals.", "Goal-setting activities.", "Problem redesign exercises.", "Self-assessment tasks.", "Collaborative innovation activities."]),
    contribution: v05("7.5", "Creativity and Metacognition focus on innovation, reflection, self-awareness, and the ability to learn from experience."),
    caps: v05("7.6", {
      learningAreas: "Arts and Culture; Life Skills; Life Orientation",
      exampleActivity: "Learner designs a solution and reflects on their decision-making process",
      whatWeObserve: "Self-awareness; idea generation; response to feedback; ability to adapt strategies",
      evidenceCaptured: "Design prototype, reflection journal, goal record, or self-assessment response",
      responseOptions: ["Speaking", "building", "drawing", "writing", "choosing", "journaling"],
      whatProgressLooksLike: "Stronger self-awareness; more reflective responses; greater creative confidence"
    }),
    learningIntentions: [],
    presentation: {}
  }
];

/** How the four domains relate: they are interconnected, never isolated subjects. */
export const DOMAIN_RELATIONSHIP = v05("7.5", [
  "The four domains within the 2to.iQ Learning Framework should not be understood as separate subjects operating independently of one another. They are interconnected dimensions of learning that collectively provide a more complete picture of how learners engage with the world.",
  "When a learner investigates a real-world problem, they are typically required to communicate ideas, analyse information, ask questions, generate solutions, reflect on their thinking, and adapt their approach as new information emerges. These processes occur simultaneously and influence one another continuously."
]);
/** V0.5 notes that its CAPS alignment table is illustrative. */
export const CAPS_TABLE_NOTE = v05("7.6", "This table is illustrative, not prescriptive. The pilot is not bound to deliver CAPS content directly.");

/** The framework's pilot focus. V0.5's wording was framed for these ages; it is not validated for the others yet. */
export const PILOT = { fromAge: 8, toAge: 12, source: { doc: "V0.5", section: "5 (Why Ages 8–12?)" } as Source };

/** How each provisional platform age band relates to the V0.5 pilot. */
export interface AgeBand { id: Cohort; label: string; pilot: "inside" | "partly" | "outside"; note: string }
export const AGE_BANDS: readonly AgeBand[] = (Object.keys(COHORTS) as Cohort[]).map(id => {
  const [from, to] = id.split("-").map(Number) as [number, number];
  const pilot = from >= PILOT.fromAge && to <= PILOT.toAge ? "inside" : to < PILOT.fromAge || from > PILOT.toAge ? "outside" : "partly";
  const note = pilot === "outside"
    ? "Outside the V0.5 pilot (ages 8 to 12). The domains and their framework wording apply, but nothing about this band has been validated yet."
    : pilot === "partly"
      ? `Partly inside the V0.5 pilot: ages ${Math.max(from, PILOT.fromAge)} to ${Math.min(to, PILOT.toAge)}. The rest of the band has not been validated yet.`
      : "Inside the V0.5 pilot.";
  return { id, label: COHORTS[id], pilot, note };
});

const byId = new Map(DOMAINS.map(d => [d.id, d]));
const byName = new Map<string, LearningDomain>(DOMAINS.map(d => [d.name, d]));
/** The official names in the framework's order, for reports and adult screens. */
export const DOMAIN_NAMES: readonly OfficialDomainName[] = DOMAINS.map(d => d.name);
export const isDomainId = (x: unknown): x is DomainId => typeof x === "string" && byId.has(x as DomainId);
export function domainById(id: DomainId): LearningDomain {
  const d = byId.get(id);
  if (!d) throw new Error(`No learning domain with the ID ${id}.`);
  return d;
}
/** The domain with this exact official name (the form lessons store), or undefined. */
export const domainByName = (name: string): LearningDomain | undefined => byName.get(name);
export const domainIdOf = (name: string): DomainId | undefined => byName.get(name)?.id;
