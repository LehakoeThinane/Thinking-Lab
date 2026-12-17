import { Button, Card, Field } from "@tl/ui";
import { useState } from "react";
import { daily, diary as words } from "../../locales/en";

const empty = { sleep: "", eating: "", mood: "", feelings: "", helped: "", hard: "" };

export function Diary({ hasMedicine, save }: { hasMedicine: boolean; save: (entry: typeof empty) => Promise<void> }) {
  const [entry, setEntry] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof typeof empty, value: string) => setEntry(old => ({ ...old, [key]: value }));
  const submit = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await save(entry);
      setEntry(empty);
    } catch (e) {
      setError(e instanceof Error ? e.message : words.failed);
    } finally {
      setBusy(false);
    }
  };

  return <Card>
    <h2>{words.title}</h2>
    <p>{words.prompt} {words.sharing}</p>
    <form onSubmit={e => { e.preventDefault(); void submit(); }} autoComplete="off">
      <fieldset className="tl-stack" disabled={busy} style={{ padding: 0, border: 0, minWidth: 0 }}>
        {(["sleep", "eating"] as const).map(key => <label className="tl-field" key={key}>
          {words[key]}
          <select value={entry[key]} onChange={e => update(key, e.target.value)}>
            <option value="">{words.skip}</option>
            {words.change.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>)}
        {(["mood", "feelings", "helped", "hard"] as const).map(key =>
          <Field key={key} label={words[key]} value={entry[key]} onChange={v => update(key, v)} />)}
        {hasMedicine && <p className="tl-muted">{words.medicines}</p>}
        {error && <p role="alert" className="tl-error">{error}</p>}
        <div className="tl-row"><Button type="submit" variant="primary" disabled={busy || !Object.values(entry).some(v => v.trim())}>
          {busy ? words.busy : words.save}
        </Button></div>
      </fieldset>
    </form>
  </Card>;
}

export function BehaviourNote({ save }: { save: (entry: { before: string; happened: string; helped: string }) => Promise<void> }) {
  const [before, setBefore] = useState(""), [happened, setHappened] = useState(""), [helped, setHelped] = useState("");
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  async function submit() {
    setBusy(true);
    setError("");
    try {
      await save({ before, happened, helped });
      setBefore(""); setHappened(""); setHelped("");
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  return <details>
    <summary>{daily.note}</summary>
    <p>{daily.prompt} {daily.sharing}</p>
    <form onSubmit={e => { e.preventDefault(); void submit(); }} autoComplete="off">
      <fieldset className="tl-stack" disabled={busy} style={{ border: 0, padding: 0, minWidth: 0 }}>
        <Field label={words.before} value={before} onChange={setBefore} />
        <Field label={words.happened} value={happened} onChange={setHappened} required />
        <Field label={daily.helped} value={helped} onChange={setHelped} />
        {error && <p role="alert">{error}</p>}
        <Button type="submit" variant="primary" disabled={busy || !happened.trim()}>{daily.save}</Button>
      </fieldset>
    </form>
  </details>;
}
