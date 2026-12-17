import { levelWhenAdded } from "@tl/content";
import { DEMO, type Account } from "@tl/data";
import { SymbolIcon, Button, Card, TabPanel, Tabs, type Tab } from "@tl/ui";
import { lazy, Suspense, useState } from "react";
import { useServices } from "../../platform";
import { Attendance } from "./Attendance";
import { daily, together } from "../../locales/en";
import { Health } from "./Health";
import { Messages } from "./Messages";
import { curriculumOf, School } from "./School";
import { Goals, Notes } from "./Plan";
// Reports and adaptation bring the games and lesson catalogue with them, so they load when opened.
const Together = lazy(() => import("./Together").then(m => ({ default: m.Together })));
const Adapting = lazy(() => import("./Adapting").then(m => ({ default: m.Adapting })));
const Progress = lazy(() => import("./Progress").then(m => ({ default: m.Progress })));
const NextSession = lazy(() => import("./NextSession").then(m => ({ default: m.NextSession })));
const Levels = lazy(() => import("./Levels").then(m => ({ default: m.Levels })));
const Report = lazy(() => import("./Report").then(m => ({ default: m.Report })));
// The school profile brings the pack's 268 observations and strategies catalogue with it.
const IntakeView = lazy(() => import("../intake").then(m => ({ default: m.IntakeView })));
const SchoolProfileView = lazy(() => import("../school-profile").then(m => ({ default: m.SchoolProfileView })));
import { Sharing } from "./Sharing";
import { useLoad } from "./use-load";
import { LearnerFace } from "./Home";

export function LearnerPage({ me, learnerId, onBack }: { me: Account; learnerId: string; onBack: () => void }) {
  const { store, mode } = useServices();
  // Review only. Do not release these pairings to families until the programme has cleared them.
  const reviewTogether = mode === "demo" && me.id === DEMO.parent && me.role === "guardian" && learnerId === DEMO.kid;
  const [learner, reload, error] = useLoad(() => store.as(me).learner(learnerId), [store, me, learnerId]);
  const [tab, setTab] = useState("messages");
  const [settings, reloadSettings] = useLoad(() => store.as(me).settings(learnerId), [store, me, learnerId]);
  const [concerns] = useLoad(() => store.as(me).concernsOnDevice(learnerId), [store, me, learnerId]);
  if (error) return <Card><p className="tl-error">{error}</p><Button onClick={onBack}>Back</Button></Card>;
  if (!learner) return <Card><p>Loading…</p></Card>;
  const team = me.role === "teacher" || me.role === "specialist";
  const tabs: Tab[] = [
    { id: "messages", label: "Messages", icon: <SymbolIcon name="message" /> }, { id: "goals", label: "Goals", icon: <SymbolIcon name="goal" /> },
    ...(team ? [{ id: "notes", label: "Notes", icon: <SymbolIcon name="notes" /> }, { id: "profile", label: "School profile", icon: <SymbolIcon name="school" /> }] : []),
    { id: "intake", label: "Intake", icon: <SymbolIcon name="intake" /> }, { id: "progress", label: "Progress", icon: <SymbolIcon name="chart" /> }, { id: "next", label: "Next session", icon: <SymbolIcon name="calendar" /> }, { id: "levels", label: "Levels", icon: <SymbolIcon name="levels" /> },
    ...(reviewTogether ? [{ id: "together", label: together.title, icon: <SymbolIcon name="leaf" /> }] : []),
    { id: "attendance", label: daily.attendance, icon: <SymbolIcon name="calendar" /> },
    { id: "adapting", label: "Adapting", icon: <SymbolIcon name="adapt" /> }, { id: "report", label: "Report", icon: <SymbolIcon name="report" /> }, { id: "health", label: "Health", icon: <SymbolIcon name="health" /> },
    { id: "sharing", label: team ? "Team" : "Sharing", icon: <SymbolIcon name="team" /> }];
  return (
    <div className="tl-stack" style={{ gap: 18 }}>
      <div className="tl-row"><Button small variant="quiet" onClick={onBack}><SymbolIcon name="back" />All learners</Button></div>
      <section className="tl-hero">
        <LearnerFace name={learner.nickname} look={settings?.avatar} size={80} />
        <div className="tl-stack" style={{ gap: 4 }}>
          <h1>{learner.nickname}</h1>
          <p className="tl-muted">{curriculumOf(learner, settings?.curriculum)}, {levelWhenAdded(learner.level)}</p>
          <details className="tl-inline"><summary>School and curriculum</summary><School me={me} learner={learner} onChanged={reloadSettings} /></details>
        </div>
      </section>
      {concerns?.length ? <div className="safety-alert" role="alert">
        <h2><SymbolIcon name="shield" /> Safeguarding: {learner.nickname} said they feel unsafe</h2>
        <ul className="plain">{concerns.map(c => <li key={c.id}>{new Date(c.at).toLocaleString("en-ZA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} · from the {c.where}</li>)}</ul>
        <p>Stay calm and listen. Don't ask leading questions or promise to keep a secret. Follow your organisation's child protection policy and tell its designated safeguarding lead today.</p>
      </div> : null}
      <div className="tl-layout">
      <Tabs label={`${learner.nickname}'s sections`} tabs={tabs} current={tab} onChange={setTab} variant="nav" />
      <Card><TabPanel id={tab}>
        {tab === "together" && reviewTogether ? <Suspense fallback={<p>Loading…</p>}><Together /></Suspense>
          : tab === "attendance" ? <Attendance key={learner.id} me={me} learner={learner} /> : tab === "messages" ? <Messages me={me} learner={learner} /> : tab === "goals" ? <Goals me={me} learner={learner} /> : tab === "notes" ? <Notes me={me} learner={learner} /> : tab === "profile" ? <Suspense fallback={<p>Loading…</p>}><SchoolProfileView me={me} learner={learner} /></Suspense> : tab === "progress" ? <Suspense fallback={<p>Loading…</p>}><Progress me={me} learner={learner} /></Suspense> : tab === "next" ? <Suspense fallback={<p>Loading…</p>}><NextSession me={me} learner={learner} /></Suspense> : tab === "levels" ? <Suspense fallback={<p>Loading…</p>}><Levels me={me} learner={learner} /></Suspense> : tab === "adapting" ? <Suspense fallback={<p>Loading…</p>}><Adapting me={me} learner={learner} /></Suspense> : tab === "report" ? <Suspense fallback={<p>Loading…</p>}><Report me={me} learner={learner} /></Suspense> : tab === "health" ? <Health key={learner.id} me={me} learner={learner} /> : tab === "intake" ? <Suspense fallback={<p>Loading…</p>}><IntakeView me={me} learner={learner} /></Suspense> : <Sharing me={me} learner={learner} onChanged={reload} onDeleted={onBack} />}
      </TabPanel></Card>
      </div>
    </div>
  );
}
