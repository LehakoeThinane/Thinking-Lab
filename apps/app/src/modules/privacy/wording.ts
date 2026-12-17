// Consent and assent wording (Platform PRD v1.2, CR-1 and CR-2).
//
// PLACEHOLDER: Milisa is writing the final wording. Replace the text below when it arrives, and change WORDING_VERSION
// so every record shows which wording the family or learner saw. Families who agreed to placeholder wording are asked
// to re-confirm (see Sharing), because their record carries this version.
export const WORDING_VERSION = "placeholder-2026-12-17";
export const WORDING_IS_PLACEHOLDER = WORDING_VERSION.startsWith("placeholder");

/** The relationships that can give consent for a child (POPIA section 35: a competent person). */
export const RELATIONSHIPS = [
  ["parent", "Parent"],
  ["legal guardian", "Legal guardian"],
  ["foster parent", "Foster parent"],
  ["court-appointed caregiver", "Caregiver appointed by a court"]
] as const;
export type Relationship = (typeof RELATIONSHIPS)[number][0];

/** What the consent covers. Sharing with a team, support needs and health are asked for separately, in Sharing. */
export const CONSENT_PURPOSES = ["learning records"];

export const consentText = {
  heading: "Your consent",
  relationship: "Your relationship to the child",
  agree: "[Placeholder consent wording] I am this child's parent or guardian. I have read how 2to.iQ looks after their information, and I agree to it keeping their learning records. I can withdraw this consent at any time in Sharing, and ask for their records to be deleted.",
  withdrawHeading: "Withdraw consent",
  withdrawIntro: "[Placeholder wording] Withdrawing consent stops 2to.iQ keeping new records about your child, and takes everyone else off their team. Their existing records stay until you delete them, so you can change your mind or keep a copy first.",
  withdrawReason: "Why are you withdrawing? (optional)",
  withdrawButton: "Withdraw consent",
  withdrawConfirm: "Yes, withdraw consent",
  withdrawn: "Consent withdrawn. No new records are kept about your child. You can give consent again, or delete their profile.",
  giveAgain: "Give consent again",
  reconfirm: "Please confirm your consent with the current wording.",
  confirm: "Confirm consent"
};

/** Learner assent, in each age band's format: pictures for ages 3 to 6, plain words from 7 up. */
export const assentText = {
  picture: { question: "[Placeholder] Do you want to play and learn here?", yes: "Yes", no: "Not now" },
  words: {
    question: "[Placeholder] Do you want to use 2to.iQ?",
    explain: "[Placeholder assent wording] 2to.iQ keeps what you do here so the grown-ups helping you can see how you're doing. You can say no, and you can stop any time.",
    yes: "Yes, I want to",
    no: "No, not now"
  },
  noThanks: "That's OK. You don't have to. Tell your grown-up when you want to try.",
  paused: "2to.iQ is resting for now. Your grown-up can tell you more."
};
