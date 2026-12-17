import type { Account, Attendance as Row, Learner } from "@tl/data";
import { Button } from "@tl/ui";
import { useState } from "react";
import { daily } from "../../locales/en";
import { useServices } from "../../platform";
import { useLoad } from "./use-load";

function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

// Only the pseudonymous roster ID, school day and mark leave the device.
export function attendanceCsv(rows: Row[]) {
  return ["learner_id,school_day,attendance", ...rows.map(r => [r.learnerId, r.day, r.mark].join(","))].join("\r\n") + "\r\n";
}

export function Attendance({ me, learner }: { me: Account; learner: Learner }) {
  const { store, syncNow } = useServices();
  const [day, setDay] = useState(today);
  const [rows, reload, error] = useLoad(() => store.as(me).attendance(learner.id), [store, me, learner.id]);
  const [busy, setBusy] = useState(false), [failure, setFailure] = useState(""), [status, setStatus] = useState("");
  const current = rows?.find(r => r.day === day)?.mark;
  async function save(mark: Row["mark"]) {
    setBusy(true);
    setFailure("");
    setStatus("");
    try {
      await store.as(me).markAttendance(learner.id, day, mark);
      setStatus(daily.saved + " " + day + " · " + daily[mark]);
      reload();
      void syncNow().catch(() => {});
    } catch (e) { setFailure((e as Error).message); }
    finally { setBusy(false); }
  }
  if (error) return <p role="alert">{error}</p>;
  return <div className="tl-stack">
    <h2>{daily.attendance}</h2>
    {me.role === "teacher" && <>
      <label className="tl-field">{daily.date}
        <input type="date" value={day} max={today()} disabled={busy} onChange={e => { setDay(e.target.value); setStatus(""); }} />
      </label>
      <div className="tl-row">{(["present", "late", "absent"] as const).map(mark =>
        <Button key={mark} disabled={busy || !day || day > today() || !rows} aria-pressed={current === mark}
          variant={current === mark ? "primary" : "quiet"} onClick={() => void save(mark)}>{daily[mark]}</Button>)}</div>
      <p role="status">{status}</p>
      {failure && <p role="alert">{failure}</p>}
    </>}
    {rows && (rows.length ? <>
      {me.role === "teacher" && <a href={"data:text/csv;charset=utf-8," + encodeURIComponent(attendanceCsv(rows))}
        download="attendance.csv">{daily.export}</a>}
      <ul>{rows.map(row => <li key={row.id}><time dateTime={row.day}>{row.day}</time> · {daily[row.mark]}</li>)}</ul>
    </> : <p>{daily.empty}</p>)}
  </div>;
}
