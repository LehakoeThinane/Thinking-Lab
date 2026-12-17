import { ALL_LEVELS, AREAS, LEVEL_UNASSIGNED, levelName, subjectSetting, type Area } from "@tl/content";
import type { Account, GameChallenge, Learner } from "@tl/data";
import { Button, More } from "@tl/ui";
import { useState } from "react";
import { useServices } from "../../platform";
import { levelFromName } from "../learning";
import { GAME_LIST } from "../thinking-lab";
import { useLoad } from "./use-load";

// A learner's levels and Thinking Lab challenge, chosen by the adults who know them, never by age. Each subject can have
// its own level, follow the main level, or be left without one for now. Every change is logged with who made it.
// Changing a level only changes which lessons are offered next: attempts, goals and reports are never touched.
type Choice = "main" | "unassigned" | `${number}`;
const choiceOf = (levels: Partial<Record<string, number>>, a: Area): Choice => {
  const s = subjectSetting(levels, a);
  return s.kind === "own" ? `${s.level}` : s.kind;
};
const valueOf = (c: Choice): number | "main" => (c === "main" ? "main" : c === "unassigned" ? LEVEL_UNASSIGNED : Number(c));
const CHALLENGE: Record<GameChallenge, string> = { gentler: "Easier start", challenging: "More of a challenge" };
const day = (iso: string) => new Date(iso).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" });
const AREA_IDS = Object.keys(AREAS) as Area[];

export function Levels({ me, learner }: { me: Account; learner: Learner }) {
  const { store, syncNow } = useServices(), s = store.as(me), name = learner.nickname;
  const [settings, reload] = useLoad(() => s.settings(learner.id), [store, me, learner.id]);
  const [draft, setDraft] = useState<Partial<Record<Area, Choice>>>({}), [all, setAll] = useState<Choice | "">("");
  const [said, setSaid] = useState(""), [error, setError] = useState("");
  if (!settings) return <p>Loading…</p>;
  const main = levelFromName(learner.level), mainText = main === null ? "not chosen yet" : levelName(main);
  const describe = (c: Choice) => (c === "main" ? `same as the level when added (${mainText})` : c === "unassigned" ? "not chosen yet" : levelName(Number(c)));
  const done = (msg: string) => { setSaid(msg); setError(""); setDraft({}); setAll(""); reload(); void syncNow().catch(() => {}); };
  const failed = (e: Error) => setError(e.message);
  const changed = AREA_IDS.filter(a => draft[a] !== undefined && draft[a] !== choiceOf(settings.levels, a));
  const saveSubjects = () => {
    if (!changed.length) return;
    const text = `Levels: ${changed.map(a => `${AREAS[a][0]} ${describe(draft[a]!)}`).join(", ")}`;
    s.changeLevels(learner.id, Object.fromEntries(changed.map(a => [a, valueOf(draft[a]!)])), text).then(() => done("Levels saved."), failed);
  };
  const applyAll = () => {
    if (!all) return;
    s.changeLevels(learner.id, Object.fromEntries(AREA_IDS.map(a => [a, valueOf(all)])), `Levels: every subject ${describe(all)}`).then(() => done(`Every subject: ${describe(all)}.`), failed);
  };
  const challenge = settings.gameChallenge ?? {};
  const setChallenge = (key: string, v: GameChallenge | "", what: string) =>
    s.changeGameChallenge(learner.id, { [key]: v || "unset" }, `Thinking Lab challenge: ${what} ${v ? CHALLENGE[v].toLowerCase() : key === "all" ? `${name} chooses each time` : "same as for all games"}`)
      .then(() => done("Thinking Lab challenge saved."), failed);
  const history = settings.log.filter(e => /^Levels:|^Thinking Lab challenge:| level set to /.test(e.text));
  const options = (id: string, value: Choice, onChange: (c: Choice) => void, label: string) => (
    <div className="tl-field"><label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={e => onChange(e.target.value as Choice)}>
        <option value="main">Same as the level when added ({mainText})</option>
        <option value="unassigned">Not chosen yet</option>
        {ALL_LEVELS.map(g => <option key={g} value={`${g}`}>{levelName(g)}</option>)}
      </select></div>);

  return (
    <div className="tl-stack">
      <p role="status" className="tl-muted">{said}</p>
      {error ? <p className="tl-error" role="alert">{error}</p> : null}
      <h2>Levels</h2>
      <div className="note"><More label="About levels">Choose the level {name} works at in each subject, whatever their age. A subject can stay the same as the level when added, have its own, or wait until you choose. Changing a level only changes which lessons are offered next; {name}'s past work, goals and reports stay as they are.</More></div>
      <p className="tl-muted">Level when added: {mainText}.</p>
      {AREA_IDS.map(a => options(`lv-${a}`, draft[a] ?? choiceOf(settings.levels, a), c => setDraft(d => ({ ...d, [a]: c })), AREAS[a][0]))}
      <div className="tl-row"><Button variant="primary" disabled={!changed.length} onClick={saveSubjects}>Save levels</Button></div>
      <details><summary>Use one level for every subject</summary>
        <div className="tl-field"><label htmlFor="lv-all">Level for every subject</label>
          <select id="lv-all" value={all} onChange={e => setAll(e.target.value as Choice | "")}>
            <option value="">Choose…</option>
            <option value="main">Same as the level when added ({mainText})</option>
            <option value="unassigned">Not chosen yet</option>
            {ALL_LEVELS.map(g => <option key={g} value={`${g}`}>{levelName(g)}</option>)}
          </select></div>
        <div className="tl-row"><Button disabled={!all} onClick={applyAll}>Use for every subject</Button></div>
      </details>

      <h2>Thinking Lab challenge</h2>
      <div className="note"><More label="About the challenge">Each game has an easier start and a more challenging version. This is not a curriculum level and is never set by age. When nothing is chosen here, {name} chooses at the start of each game, and can ask a grown-up.</More></div>
      <div className="tl-field"><label htmlFor="gc-all">All games</label>
        <select id="gc-all" value={challenge.all ?? ""} onChange={e => void setChallenge("all", e.target.value as GameChallenge | "", "all games")}>
          <option value="">{name} chooses each time</option>
          <option value="gentler">{CHALLENGE.gentler}</option>
          <option value="challenging">{CHALLENGE.challenging}</option>
        </select></div>
      <details><summary>Set one game differently</summary>
        {GAME_LIST.map(g => <div key={g.id} className="tl-field"><label htmlFor={`gc-${g.id}`}>{g.name}</label>
          <select id={`gc-${g.id}`} value={challenge[g.id] ?? ""} onChange={e => void setChallenge(g.id, e.target.value as GameChallenge | "", g.name)}>
            <option value="">Same as for all games</option>
            <option value="gentler">{CHALLENGE.gentler}</option>
            <option value="challenging">{CHALLENGE.challenging}</option>
          </select></div>)}
      </details>

      <details><summary>History of changes ({history.length})</summary>
        {history.length ? <ul className="plain">{[...history].reverse().map((e, i) => <li key={i}>{day(e.date)}: {e.text} ({e.by})</li>)}</ul> : <p className="tl-muted">No changes yet.</p>}
      </details>
    </div>
  );
}
