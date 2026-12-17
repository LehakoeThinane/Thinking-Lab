# The four learning domains

The 2to.iQ Learning Framework organises learning into four interconnected domains. They are ways of thinking, not school subjects. The authoritative source is **2to.iQ Learning Framework and Pilot Curriculum Concept V0.5**.

| Permanent ID | Official name (reports, stored data) | Short label (learner screens only) |
|---|---|---|
| `communication-expression` | Communication and Expression | Communication & Expression |
| `logical-analytical` | Logical and Analytical Thinking | Logical & Analytical |
| `inquiry-systems` | Inquiry and Systems Thinking | Inquiry & Systems |
| `creativity-metacognition` | Creativity and Metacognition | Creativity & Metacognition |

The domains are defined once, in `packages/content/src/domains.ts`. Everything else (lessons, Thinking Lab games, goal areas, reports) refers to that list.

## Rules

- **IDs are permanent.** They never change and never depend on a display name. Lessons store the official name; the ID is looked up from it.
- **Framework wording is quoted, not rewritten.** Each piece names the V0.5 section it comes from. Anything not in V0.5 must be marked as a draft awaiting specialist validation.
- **Learning intentions and outcomes are empty.** V0.5 does not set them out per domain. They stay empty until they are developed and reviewed by specialists. Nothing is invented in their place.
- **Every activity has one primary domain.** At the time the domains were introduced (2 December 2026): 94 lessons in Communication and Expression, 114 in Logical and Analytical Thinking, 107 in Inquiry and Systems Thinking and 31 in Creativity and Metacognition, plus two Thinking Lab games in each. Tests guard these associations.

## Activity records

Every activity, whatever its kind, has one record (`packages/content/src/activities.ts`): a short summary for lists, and a full record with the fields the domains brief asks for.

| Field | Lessons | Thinking Lab games |
|---|---|---|
| Title and description | Lesson title and topic | Game name and purpose |
| Primary domain | From the lesson | From the game catalogue |
| Secondary domains | Empty until reviewed | Empty until reviewed |
| Learning intention | The lesson's intention | The game's intention |
| Curriculum level | The levels it is written for | None |
| Age suitability | Not reviewed for any band | Not reviewed for any band |
| Ways of responding | From the question types (choosing, arranging, writing) | Those the game brief states; ways seen only on the game's screens are kept apart as "to confirm" |
| Instructions and prompts | The lesson prompt | What the learner does, and the thinking prompt |
| Hints and support | Hints per question, worked example, word help, make it easier (only where a question has more than two choices), move on, spoken answers | Hints, move on, nothing timed, a gentler and a more challenging version |
| Reflection | The lesson's question, answered by choosing or drawing | Asked at the end, by choosing or drawing |
| Feedback | Explanation after each answer, and a closing message | A closing message naming what the learner did |
| What it shows | The lesson's note for teachers | What the game records, from the brief |
| Automatic adaptation rules | The lesson rules (`docs/adaptation-rules.md`) | None implemented yet |
| What is saved | One record per question | One record per round |
| Developmental considerations, accessibility requirements, learner profile contributions | Empty, listed as awaiting review | Empty, listed as awaiting review |

**Curriculum level is not age.** A lesson's curriculum level is never converted into an age, and age suitability is never worked out from it. Suitability is unknown for every activity until specialists review it, band by band, and that is recorded as awaiting review. Age never hides an activity: the lessons a learner sees depend only on their level and curriculum (a test checks that learners in every band at the same level see the same lessons).

**"None implemented yet" (game adaptation)** means no automatic adaptation rules have been built or validated for games. It does not mean a game is unsuitable for learners who need different support; the game's own supports and the platform's still apply.

Every activity also gets the platform's own supports: read aloud, text size, calm screen, switch scanning, choosing by resting the pointer, the talk board, breaks and asking for help.

Game records use the game's own ID (for example `light`), the same ID its saved attempts already carry, so past records link up without any change.

### Adding to a record after review

Reviewed additions go in `packages/content/review/activity-meta.json`, keyed by activity ID, never in the lesson packs. It is deliberately kept out of `packages/content/data/`, which the lesson export tool (`tools/export-content.mjs`) clears and regenerates; a test runs the export and checks that this file is left untouched. Secondary domains must name who reviewed them and when (`reviewedBy`, `reviewedOn`). A test rejects unknown activities, unknown domains, a primary domain repeated as secondary, and secondary domains without a review.

## Ages

The platform serves learners aged **3 to 25** in four provisional bands: **3–6, 7–12, 13–18 and 19–25**. The V0.5 pilot focuses on **ages 8 to 12**.

- The four domains and their framework wording are the same for every band.
- That wording was framed for the 8–12 pilot. It is not presented as validated for other ages. The 7–12 band is only partly inside the pilot; the other bands are outside it.
- Language, presentation, complexity and ways of taking part may adapt by band. Any band-specific wording is a proposal until specialists validate it. None has been written yet.
- A learner's band is chosen by the adults who know them. It does not decide their level, abilities or preferred ways of taking part, which are set separately.

**Age, level and difficulty (resolved 3 December 2026).** The principle: *age can guide presentation and design, but it must not determine a learner's ability, curriculum level or support needs.* Three earlier behaviours broke it and have been changed:

| Before | Now |
|---|---|
| Thinking Lab games were harder for learners aged 13 to 25 and gentler for 3 to 12 | Difficulty comes from the adults' setting for that game, else for all games; with neither, the learner chooses at the start: **Easier start**, **More of a challenge**, or **Ask my grown-up** (an adult chooses for that time only, and nothing is saved). Age only sets the wording, so a 22-year-old can play the easier version with grown-up wording, and a 6-year-old the harder one with child-friendly wording. |
| When adding a child, the level list was limited to their age band | Every level is offered at every age, plus **Not sure yet**. Nothing is pre-selected. The curriculum is never chosen by age; for ages 3 to 6 the form only notes that many early-years settings use NCF. |
| A learner with no level got their band's default level | No level is invented. A subject without a level shows no lessons ("waiting until a level is chosen"), gets no level suggestions, and is skipped when a new session plan is made. Adults see "Levels to choose" on the child's card. Lessons already in a plan stay. |

### Levels

Each subject has one of three states: **its own level**, **following the level when added** (the level chosen when the child was added, which cannot be edited afterwards), or **not chosen yet**. The family and the learner's team set them in the child's **Levels** section: one subject at a time, one level for every subject, or left unassigned. Every change is logged with who made it and when, and the section shows that history. Changing a level only changes which lessons are offered next; attempts, goals and reports are never touched.

"Not chosen yet" is stored as level `-100` (`LEVEL_UNASSIGNED`). No lesson has that level, so every app version, including older ones still open on a device, shows no lessons for that subject instead of falling back to another level. Choosing **Not sure yet** when adding a child records every subject this way.

**Learners whose stored level the app cannot read** (for example "Foundation level") have no readable level when added, so their subjects wait until an adult chooses. Before, they silently got their age band's default.

### Changes from different adults

Level and game-challenge changes are sent as only what changed, and the server applies them key by key (`supabase/migrations/20261203090000_game_challenge.sql`). If a parent sets Maths and a team member sets Language at the same time on different devices, both changes stay. Other settings are never overwritten by these changes.

### Rollout

1. **Apply the database migration first**: `supabase/migrations/20261203090000_game_challenge.sql`, in the Supabase SQL editor. It adds one column with an empty default and replaces the two settings sync functions. It changes no existing row and deletes nothing. Current app versions keep working after it.
2. **Then publish the app** (push the `platform` branch).
3. **Devices still running an older version** (a tab left open, an app not yet updated):
   - They read "not chosen yet" as a level with no lessons, so they never show lessons for an unassigned subject.
   - They still choose game difficulty by age band, and ignore the adults' game setting, until they reload or update. That is how they behave today.
   - If such a device accepts a level suggestion, it sends the whole levels map, and the server applies it as before (the last save wins). New versions send only what changed.
   - Learners in the middle of a session are not affected; a planned lesson still opens.
4. **If the app is published before the migration**, nothing breaks: level changes are sent both ways, and the old server uses the whole map as it does today. Game-challenge settings are not kept by the old server: they stay on the device that set them until its next download, and games fall back to the learner's choice.

## Explore

**Explore** is the learner's third way in, after **Learn** (by school subject) and the **Thinking Lab** (by game). It shows the same activities, organised by learning domain, and adds none of its own (`apps/app/src/modules/explore/`).

- **The Explore screen** shows the four domains with their short label and icon. An "i" button opens the domain's framework wording, quoted from V0.5 with its sections. No other descriptions of the domains are shown, and the pilot note stays in adult-facing places.
- **A domain page** shows the domain's two Thinking Lab games first, then its lessons at the learner's levels, grouped by subject, using exactly the same rule as Learn (`lessonsFor`). A subject shows a few lessons (fewer in calm mode), with "Show all" when there are more; a jump list appears when three or more subjects have lessons. Activities from other domains appear under "also uses" only when a specialist has reviewed and tagged that domain as secondary. The other three domains are linked at the end.
- **Empty states:** every domain always has its games, so no page is empty. With no lessons at the learner's levels, a welcoming line points to the games; with subjects waiting for a level, the page says "Some lessons are waiting until a level is chosen." The Explore screen shows no counts.
- **Back** from a lesson or game opened in Explore returns to that domain's page.

### Looks

Explore has four looks: **Playful**, **Adventure**, **Modern** and **Mature**. "Match my age group" (the default in My way) picks one by age group (3–6, 7–12, 13–18, 19–25); a learner can choose any look instead, and a chosen look never resets when their age group or other settings change. A look changes only presentation: styles, a decorative picture (hidden from screen readers, removed in calm mode) and the screen's wording (`explore/looks.ts`). It never changes which activities appear, their order, levels, difficulty or how a learner takes part; a test checks that all four looks show the same activities in the same order. My way always comes first: calm mode, no movement, high contrast, greyscale, colour-vision palettes, text size, font, spacing, read-aloud, captions, switch scanning and resting the pointer apply in every look.

### Domain colours

Purple (Communication and Expression), green (Logical and Analytical Thinking), orange (Inquiry and Systems Thinking) and blue (Creativity and Metacognition), with variants for dark mode, greyscale and the red-green and blue-yellow palettes (`packages/ui/src/tokens.css`). `packages/ui/src/domain-colours.test.ts` checks, in every mode, at least 4.5:1 against the page and cards (which also covers high contrast), the icon on each colour and text on each tint, and that the four stay distinct under the matching simulated colour-vision deficiency (in greyscale, by lightness). In the usual palette, purple and blue are less distinct for people with protanopia; the red-green safe palette is for them. A colour never identifies a domain on its own: the icon and name are always shown.

## Curriculum development: Creativity and Metacognition

Creativity and Metacognition has far fewer lessons than the other domains: 41 of 484 (Creative Arts lessons for every phase, early-years feelings and IB Visual Arts were added in December 2026). At most levels a learner finds 1 to 4 lessons in it, and at **Adult learning there are none** in every curriculum except CAPS for SID. IB has none at Grades 2 and 5, and CAPS for SID has none at Early years, Grade R and Grade 1. Its two Thinking Lab games (Invention Workshop, How Sure Am I?) are always available. No lessons have been invented to fill the gap: new lessons for this domain are a curriculum development task.

## Future integration: real-world skills

`packages/content/data/skills.json` holds 13 real-world skills (156 activities across the age bands), carried over from the live app. Each already names a learning domain, and a test checks that all of them map to the four domains. They are **not yet connected to the new app**. Connecting them is a planned task, not an exclusion.

## Ways of responding still to confirm

The game brief (`docs/thinking-lab-games.md`) does not yet say how learners respond in five places. The records keep these as "to confirm", apart from the confirmed ways:

- The Secret Rule Machine: how learners predict (the game offers choices).
- Veld Balance: how learners predict and run experiments (choices).
- Describe It: how learners follow Bolt's clues (choices).
- Invention Workshop: how learners name and judge their invention (a choice of names or typing one; choices for judging).
- How Sure Am I?: how learners answer and say how sure they are (choices).

## Notes for the next revision of V0.5

These were found while implementing the domains. The implementation does not change the framework or use the inconsistent wording.

1. **Section 6.2 uses different domain names.** It lists "Communication & Expression, Analytical Thinking, Inquiry & Exploration, Creativity & Innovation". Sections 5.2 and 7 use the official names: Communication and Expression, Logical and Analytical Thinking, Inquiry and Systems Thinking, Creativity and Metacognition. Section 6.2 should be brought in line.
2. **A heading number repeats.** "5.3 Conceptual Learning Model" sits inside section 6, after 6.2. Section 5 already has a 5.3 (Communication and Expression Learning Experiences).
3. **"Why Ages 8–12?" has no number.** It sits in section 5 before 5.2, so it is cited as section 5.
4. **No per-domain learning intentions or outcomes.** The framework gives purposes, what is observed, and "What Progress Looks Like" (section 7.6, marked illustrative), but no learning intentions or outcomes for each domain.
5. **Typo in section 7.6:** "complementaty" should be "complementary".
