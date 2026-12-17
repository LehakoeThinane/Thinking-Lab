import { ALL_LEVELS, AREAS, COHORTS, CURRICULA, CURRICULUM_NAME, LEVEL_UNASSIGNED, levelName } from "@tl/content";
import type { Account, Learner } from "@tl/data";
import { SymbolIcon, Button, Card, Field } from "@tl/ui";
import { useState } from "react";
import { useServices } from "../../platform";
import { CONSENT_PURPOSES, consentText, PrivacyNotice, RELATIONSHIPS, WORDING_VERSION, type Relationship } from "../privacy";

// A parent or guardian adds their child (the server links them as guardian and records their consent).
// Children are known by a nickname: no real name, birthday or school is asked for.
// Age guides presentation only: every level is offered at every age, nothing is pre-selected, and the adult may say
// "Not sure yet" (every subject then waits until a level is chosen in Levels). The curriculum is never set by age.
const AGES: [Learner["cohort"], string][] = [["early", COHORTS["3-6"]], ["child", COHORTS["7-12"]], ["teen", COHORTS["13-18"]], ["adult", COHORTS["19-25"]]];


export function AddChild({ me, first, onAdded }: { me: Account; first: boolean; onAdded: () => void }) {
  const { registerLearner, store, syncNow } = useServices();
  const [open, setOpen] = useState(first), [nickname, setNickname] = useState(""), [cohort, setCohort] = useState<Learner["cohort"]>("child");
  const [level, setLevel] = useState(""), [curriculum, setCurriculum] = useState("");
  const [relationship, setRelationship] = useState<Relationship | "">("");
  const [agree, setAgree] = useState(false), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  if (!open) return <div className="tl-row"><Button onClick={() => setOpen(true)}><SymbolIcon name="plus" />Add a child</Button></div>;
  const notSure = level === "not-sure";
  const save = async () => {
    if (!nickname.trim()) return setError("Please give your child a nickname.");
    if (!level) return setError("Please choose a level, or Not sure yet.");
    if (!curriculum) return setError("Please choose a curriculum.");
    if (!agree) return setError("Please tick the box to agree, so we can keep your child's learning records.");
    if (!relationship) return setError("Please choose your relationship to the child.");
    setBusy(true); setError("");
    try {
      const id = await registerLearner(me, { nickname: nickname.trim(), cohort, curriculum, level: notSure ? "" : levelName(Number(level)),
        consent: { relationship, purposes: CONSENT_PURPOSES, wording: WORDING_VERSION } });
      // Not sure yet: every subject is recorded as waiting, so no app version falls back to another level.
      if (notSure) { await store.as(me).changeLevels(id, Object.fromEntries(Object.keys(AREAS).map(a => [a, LEVEL_UNASSIGNED])), "Levels: not chosen yet when added"); void syncNow().catch(() => {}); }
      setNickname(""); setAgree(false); setRelationship(""); setLevel(""); setCurriculum(""); setOpen(false); onAdded();
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };
  return (
    <Card as="section">
      <h2>Add a child</h2>
      <form className="tl-stack" onSubmit={e => { e.preventDefault(); void save(); }}>
        <Field label="Nickname" value={nickname} onChange={setNickname} hint="A made-up name like Brave Meerkat keeps your child private. They can use their first name if you prefer." error={error && !nickname.trim() ? error : ""} />
        <div className="tl-field"><label htmlFor="acAge">Age</label>
          <select id="acAge" value={cohort} onChange={e => setCohort(e.target.value as Learner["cohort"])}>{AGES.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></div>
        <div className="tl-field"><label htmlFor="acLevel">Level *</label>
          <select id="acLevel" value={level} onChange={e => setLevel(e.target.value)}>
            <option value="">Choose…</option>
            <option value="not-sure">Not sure yet</option>
            {ALL_LEVELS.map(g => <option key={g} value={`${g}`}>{levelName(g)}</option>)}</select>
          <p className="tl-muted">The level your child works at, whatever their age. You, or your child's teachers, can set each subject separately later, in Levels.</p></div>
        <div className="tl-field"><label htmlFor="acCurr">Curriculum *</label>
          <select id="acCurr" value={curriculum} onChange={e => setCurriculum(e.target.value)}>
            <option value="">Choose…</option>
            {CURRICULA.map(c => <option key={c} value={c}>{CURRICULUM_NAME[c]}</option>)}</select>
          {cohort === "early" ? <p className="tl-muted">Many early-years settings use NCF. Choose what fits your child.</p> : null}</div>
        <details className="privacy-box"><summary>How we look after your child's information (please read)</summary><PrivacyNotice /></details>
        <h3>{consentText.heading}</h3>
        <div className="tl-field"><label htmlFor="acRel">{consentText.relationship} *</label>
          <select id="acRel" value={relationship} onChange={e => setRelationship(e.target.value as Relationship)}>
            <option value="">Choose…</option>
            {RELATIONSHIPS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></div>
        <label className="consent"><input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />
          <span>{consentText.agree} Only you can see their records until you choose to share them with a teacher or therapist.</span></label>
        {error && nickname.trim() ? <p className="tl-error" role="alert">{error}</p> : null}
        <div className="tl-row"><Button type="submit" variant="primary" disabled={busy}>{busy ? "Adding…" : "Add child"}</Button>{first ? null : <Button variant="quiet" onClick={() => setOpen(false)}>Cancel</Button>}</div>
      </form>
    </Card>
  );
}
