import "./mail.css";
import { SymbolIcon, bandPresentation, Button, Card, motionAllowed, type Prefs } from "@tl/ui";
import { loadClips } from "@tl/voice";
import { VoiceField } from "@tl/voice/react";
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useServices, type DeviceLearner } from "../../platform";
import type { Row } from "@tl/adaptation";
import { domainById, type Area, type DomainId, type Unit, type WordHelp } from "@tl/content";
import { defaultSettings, type ConcernPlace, type ConcernRow, type LearnerSettings, type LearnerSpace, type Message, type PlanStep } from "@tl/data";
import { Buddies, type BuddyEvent, type Place } from "../buddies";
import { CaptionBar, MyWay, usePrefs, useSay } from "../my-way";
import { UNSAFE, UnsafeDialog } from "../safety";
import type { GameId, LabSetup } from "../thinking-lab";
import { PLAN_KINDS, PLAN_MAX } from "./plan";
import { Assent, Paused } from "./Assent";
import { WORDING_VERSION } from "../privacy";
import { AvatarBuilder, AvatarStage } from "../avatar";
import { BATTERY_EVERY, BatteryCheck, BreakScreen, Feelings, HelpCard, TalkBoard } from "../wellbeing";

// Lessons and games load when the learner opens them, so the app starts fast on low-end phones.
const NextStep = lazy(() => import("./NextStep"));
const LearnHome = lazy(() => import("../learning").then(m => ({ default: m.LearnHome })));
const Lesson = lazy(() => import("../learning").then(m => ({ default: m.Lesson })));
const LabHome = lazy(() => import("../thinking-lab").then(m => ({ default: m.LabHome })));
const Exercise = lazy(() => import("../thinking-lab").then(m => ({ default: m.Exercise })));
const Explore = lazy(() => import("../explore").then(m => ({ default: m.Explore })));
const DomainPage = lazy(() => import("../explore").then(m => ({ default: m.DomainPage })));
const Loading = () => <section className="card"><p role="status">Getting it ready…</p></section>;

const STICKERS = [["Thank you!", "heart"], ["That made me happy", "sun"], ["I'm proud", "flag"], ["Can you help me?", "help"]] as const;

/** The learner's own space: lessons, the Thinking Lab, and messages from their team. */

export function LearnerHome(props: { learner: DeviceLearner; onDone: () => void }) {
  const { store } = useServices();
  const [prefs, changePrefs] = usePrefs(store.kv, props.learner.learnerId), { say, caption, video, dismiss } = useSay(prefs);
  useEffect(() => { if (prefs.speak) void loadClips("common"); }, [prefs.speak]); // recorded voice for everyday lines
  return <><LearnerScreens {...props} prefs={prefs} changePrefs={changePrefs} say={say} /><CaptionBar text={caption} video={video} dismiss={dismiss} /></>;
}
function LearnerScreens({ learner, onDone, prefs, changePrefs, say }: { learner: DeviceLearner; onDone: () => void; prefs: Prefs; changePrefs: (p: Partial<Prefs>) => void; say: (t: string) => void }) {
  const { store } = useServices();
  const [sending, setSending] = useState(false);
  const [space, setSpace] = useState<LearnerSpace>(), [inbox, setInbox] = useState<Message[]>([]), [text, setText] = useState(""), [note, setNote] = useState<ReactNode>("");
  const [screen, setScreen] = useState<"home" | "lab" | "learn" | "explore" | "myway" | "avatar" | GameId>("home");
  // Explore: the open domain (none: the four domains), and whether a game was started from it, so the learner returns there.
  const [subject, setSubject] = useState<Area>();
  const [domain, setDomain] = useState<DomainId | null>(null), [fromExplore, setFromExplore] = useState(false);
  const [settings, setSettings] = useState<LearnerSettings>(defaultSettings(learner.learnerId));
  // CR-1 and CR-2: consent still in place, and the learner's own yes, before anything else.
  const [gate, setGate] = useState<"checking" | "ask" | "paused" | "open">("checking");
  const [lesson, setLesson] = useState<{ unit: Unit; words?: WordHelp; history: Row[] } | null>(null), [unsafe, setUnsafe] = useState(false);
  const [ratings, setRatings] = useState<Record<string, string>>({});
  const [plan, setPlan] = useState<{ steps: PlanStep[]; by: string | null; at: number } | null>(null);
  // Check-ins and breaks: how the learner feels shapes this session only, and is never stored.
  const [check, setCheck] = useState<"feelings" | "battery" | "break" | "help" | null>("feelings");
  const [pending, setPending] = useState<(() => void) | null>(null), [short, setShort] = useState(false);
  // Something Pholo and Hlompho react to (finishing, starting, coming back from a break).
  const [happened, setHappened] = useState<{ kind: BuddyEvent; n: number }>();
  const react = (kind: BuddyEvent) => setHappened(h => ({ kind, n: (h?.n ?? 0) + 1 }));
  const [started, setStarted] = useState(0), [asked, setAsked] = useState(0);
  /** Start a lesson or game, asking about energy every couple of activities first. */
  const begin = (run: () => void) => {
    setStarted(n => n + 1);
    if (started - asked >= BATTERY_EVERY) { setPending(() => run); setCheck("battery"); } else run();
  };
  const resume = () => { const run = pending; setPending(null); setCheck(null); run?.(); };
  // CR-5: pressed before the learner's space has loaded, the concern is kept and sent as soon as it has.
  const early = useRef<ConcernRow["where"][]>([]);
  const raiseConcern = (where: ConcernRow["where"]) => { setUnsafe(true); if (space) void space.reportConcern(where); else early.current.push(where); };
  useEffect(() => { if (space) for (const w of early.current.splice(0)) void space.reportConcern(w); }, [space]);
  const openLesson = async (id: string) => {
    if (!space) return;
    const [{ unit, words }, past] = await Promise.all([import("@tl/content").then(c => c.loadUnit(id)), space.history()]);
    setLesson({ unit, words, history: past.map((a): Row => [a.occurredAt.slice(0, 10), a.activityId, a.status, a.mode, a.hints, a.reflection, ...(a.flags ? [a.flags] : [])] as Row) });
  };
  useEffect(() => {
    void (async () => {
      const adult = await store.account(learner.adultId);
      if (!adult) return setNote("The grown-up who set up this device needs to sign in again.");
      const sp = await store.learnerSpace(adult, learner.learnerId);
      const [box, st] = await Promise.all([sp.inbox(), sp.settings()]);
      const [consented, assent] = await Promise.all([sp.consentInPlace(), sp.assent()]);
      setGate(!consented ? "paused" : assent === "yes" ? "open" : "ask");
      setSettings(st); setInbox(box); setSpace(sp); // settings first, so the learner never sees the old levels
      if (st.prefs) changePrefs(st.prefs as Partial<Prefs>); // My way, as chosen on another device
      const made = await sp.takePlan(); // an adult's plan for this session is used once
      if (made) setPlan({ steps: made.steps, by: made.by, at: 0 });
      await sp.markRead();
    })().catch((e: Error) => setNote(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per learner; changePrefs only applies the saved choices
  }, [store, learner]);
  const band = bandPresentation(space?.learner.cohort ?? "early", prefs.look);
  const older = space ? space.learner.cohort === "teen" || space.learner.cohort === "adult" : false;
  const [talk, setTalk] = useState(false), talkBtn = useRef<HTMLButtonElement>(null);
  const closeTalk = useCallback(() => { setTalk(false); talkBtn.current?.focus(); }, []);
  // Which page Pholo and Hlompho are on, so they talk about it.
  const place: Place = check === "feelings" ? "feeling" : check === "battery" || check === "break" ? "break" : check === "help" ? "help"
    : lesson ? "lesson" : screen === "explore" ? (domain ? "domain" : "explore") : screen === "home" || screen === "learn" || screen === "lab" || screen === "myway" || screen === "avatar" ? screen : "game";
  // Where "I feel unsafe" was pressed, for the safeguarding lead.
  const where: ConcernPlace = gate === "ask" ? "assent" : gate === "paused" ? "paused" : check === "feelings" || check === "battery" ? "check-in" : check === "break" ? "break" : check === "help" ? "help"
    : lesson ? "lesson" : screen === "home" ? "home" : screen === "learn" ? "learn" : screen === "lab" ? "thinking lab" : screen === "explore" ? "explore" : screen === "myway" ? "my way" : screen === "avatar" ? "character" : "game";
  const companions = space && gate === "open" && !unsafe && !talk && prefs.buddies !== false ? <Buddies place={place} cohort={space.learner.cohort} calm={prefs.calm} say={say} onHelp={() => setCheck("help")} onBreak={() => setCheck("break")} event={happened} /> : null;
  const view = ((): ReactNode => {
    if (unsafe) return <UnsafeDialog older={older} country={null} onClose={() => setUnsafe(false)} />;
    if (!space) return note ? <section className="card"><p role="alert">{note}</p><Button onClick={onDone}>Back</Button></section> : <Loading />;
    if (gate === "checking") return <Loading />;
    if (gate === "paused") return <Paused onDone={onDone} />;
    if (gate === "ask") return <Assent picture={space.learner.cohort === "early"} say={say} onDone={onDone}
      onAnswer={yes => { void space.recordAssent(yes ? "yes" : "no", space.learner.cohort === "early" ? "picture" : "words", WORDING_VERSION); if (yes) setGate("open"); }} />;
    if (check === "feelings") return <Feelings older={older} say={say} onDone={n => { setCheck(n === "start" ? null : n); if (n === "start") react("ready"); }} />;
    if (check === "battery") return <BatteryCheck say={say} onDone={c => { setAsked(started); if (c === "break") setCheck("break"); else { if (c === "short") setShort(true); resume(); } }} />;
    if (check === "break") return <BreakScreen say={say} onReady={() => { resume(); react("back"); }} />;
    if (check === "help") return <HelpCard say={say} onDone={() => setCheck(null)} />;
    if (space && screen === "avatar") return <AvatarBuilder initial={settings.avatar} older={older} calm={prefs.calm} say={say} onBack={() => setScreen("home")}
      onSave={look => { setSettings(st => ({ ...st, avatar: look })); void space.setAvatar(look); setScreen("home"); }} />;
    if (screen === "myway") return <MyWay looks={band.choices} prefs={{ ...prefs, look: band.selection }} change={p => { changePrefs(p); void space?.setPrefs({ ...prefs, ...p }); }} onDone={() => setScreen("home")} />;
    if (space && lesson) return <Suspense fallback={<Loading />}><Lesson reduceMotion={!motionAllowed(prefs)} cohort={space.learner.cohort} key={lesson.unit.id} {...lesson} say={say} adapt={{ auto: settings.adaptAuto, off: settings.adaptOff }} older={older} country={null} onSave={a => space.record(a).then(r => { react("done"); return r; })} onUnsafe={() => raiseConcern("lesson")} short={short} voiceAnswers={prefs.voiceIn} from={fromExplore ? "Explore" : undefined} onBack={() => { setLesson(null); setShort(false); setFromExplore(false); }} /></Suspense>;
    if (space && screen === "explore") {
      const choices = { levels: settings.levels, mathsSubject: settings.mathsSubject, curriculum: settings.curriculum };
      return <Suspense fallback={<Loading />}>{domain
        ? <DomainPage key={domain} learner={space.learner} choices={choices} domain={domain} chosen={band.look} calm={prefs.calm} say={say}
            onGame={id => { setFromExplore(true); begin(() => setScreen(id as GameId)); }} onLesson={id => { setFromExplore(true); begin(() => void openLesson(id)); }}
            onDomain={setDomain} onBack={() => setDomain(null)} />
        : <Explore chosen={band.look} cohort={space.learner.cohort} say={say} onOpen={setDomain} onHome={() => setScreen("home")} />}</Suspense>;
    }
    if (space && screen === "learn") return <Suspense fallback={<Loading />}><LearnHome initialArea={subject} onArea={setSubject} learner={space.learner} levels={settings.levels} mathsSubject={settings.mathsSubject} curriculum={settings.curriculum} onPick={id => begin(() => void openLesson(id))} onBack={() => setScreen("home")} /></Suspense>;
    if (space && screen !== "home") {
      // Wording follows the age band (presentation only). Difficulty follows the adults' setting for this game, else for
      // all games; with neither, the learner chooses at the start. Age never decides difficulty.
      const id = screen === "lab" ? "light" : (screen as GameId), gc = settings.gameChallenge ?? {};
      const setup: LabSetup = { id, cohort: space.learner.cohort, companionAge: prefs.buddies === false || prefs.calm ? undefined : space.learner.cohort, challenge: gc[id] ?? gc.all ?? null, learnerName: space.learner.nickname, W: (kid, grown) => (older ? grown : kid), reduceMotion: !motionAllowed(prefs), say };
      if (screen === "lab") return <Suspense fallback={<Loading />}><LabHome W={setup.W} onPick={g => begin(() => setScreen(g))} onBack={() => setScreen("home")} /></Suspense>;
      return <Suspense fallback={<Loading />}><Exercise key={screen} setup={setup} onSave={a => space.record(a).then(r => { if (a.some(item => !item.flags?.s)) react("done"); return r; })} backTo={fromExplore && domain ? domainById(domain).shortLabel : undefined} onBack={() => { setScreen(fromExplore ? "explore" : "lab"); setFromExplore(false); }} /></Suspense>;
    }
    const startStep = () => {
      const k = plan?.steps[plan.at]?.key;
      if (!plan || !k) return;
      setPlan({ ...plan, at: plan.at + 1 });
      if (k === "finish") onDone();
      else if (k === "lesson") setScreen("learn");
      else if (k === "lab") setScreen("lab");
    else if (k === "avatar") setScreen("avatar");
      else if (k.startsWith("x:")) begin(() => setScreen(k.slice(2) as GameId));
      else if (k.startsWith("u:")) begin(() => void openLesson(k.slice(2)));
    };
    const reply = async (body: string, draft = false) => {
      if (sending || !body.trim()) return;
      setSending(true);
      setNote("");
      try {
        const message = await space.reply(body);
        setInbox(previous => [...previous, message]);
        if (draft) setText(current => current === body ? "" : current);
        setNote("Sent!");
      } catch {
        setNote("I couldn’t send that. Please try again.");
      } finally {
        setSending(false);
      }
    };
    const planner = <MyPlan plan={plan} onStart={startStep} onSave={steps => { setPlan({ steps, by: null, at: 0 }); say(`Your plan: ${steps.map(x => x.label).join(", ")}.`); }} />;
    const active = !!plan?.steps[plan.at];
    return (
      <Card>
        <div className="home-heading">
          {settings.avatar ? <AvatarStage look={settings.avatar} size={90} calm={prefs.calm} say={say} /> : null}
          <h1>Hello, {learner.nickname}</h1>
          {companions}
        </div>
        {space && <Suspense fallback={active ? planner : <Loading />}>
          <NextStep learner={space.learner} settings={settings} space={space} look={band.look}
            ratings={ratings} rate={(id, value) => setRatings(previous => ({ ...previous, [id]: value }))}
            plan={active ? planner : undefined}
            lesson={id => begin(() => void openLesson(id))} game={id => begin(() => setScreen(id))} />
        </Suspense>}
        <nav aria-label="Learning" className="home-links">
          <Button onClick={() => setScreen("learn")}>Learn</Button>
          <Button onClick={() => setScreen("lab")}>Thinking Lab</Button>
          <Button onClick={() => { setDomain(null); setScreen("explore"); }}>Explore</Button>
          <Button onClick={() => setScreen("myway")}>My way</Button>
        </nav>
        <div className="tl-row home-tools">
          <Button onClick={() => setCheck("break")}>Take a break</Button>
          <Button onClick={() => setCheck("help")}>I need help</Button>
          <Button onClick={() => setScreen("avatar")}>{settings.avatar ? "Change my character" : "Make my character"}</Button>
        </div>
        {!active && planner}
        <section className="learner-mail tl-stack" aria-labelledby="mail-title">
        <h2 id="mail-title"><SymbolIcon name="message" /> Messages for you</h2>
        {inbox.length ? <ol className="tl-stack">{inbox.map(m => <li key={m.id} data-own={m.fromRole === "learner"}><p className="tl-muted"><b>{m.fromRole === "learner" ? "You" : m.fromName}</b></p><p>{m.body}</p></li>)}</ol>
          : <p className="tl-muted">No messages yet.</p>}
        <p>Tap a reply to send it to your team.</p>
        <div className="mail-replies">{STICKERS.map(([s, icon]) => <Button key={s} disabled={sending} onClick={() => void reply(s)}><SymbolIcon name={icon}/>{s}</Button>)}</div>
        <form className="tl-stack" onSubmit={e => { e.preventDefault(); void reply(text, true); }}>
          <VoiceField label="Or say something yourself" value={text} onChange={setText} kind="long" />
          <div className="tl-row"><Button type="submit" variant="primary" disabled={sending || !text.trim()}>Send</Button></div>
        </form>
        <p role="status">{note}</p>
        </section>
        <div className="tl-row"><Button onClick={onDone}>I'm done</Button></div>
      </Card>
    );
  })();
  return <>
    {/* CR-5: "I feel unsafe" on every learner screen, before and after assent, and when consent is withdrawn. */}
    {unsafe ? null : <div className="talk-fab">
      <button className="btn" onClick={() => raiseConcern(where)}><SymbolIcon name="shield" /><span>{UNSAFE}</span></button>
      {gate === "open" ? <button ref={talkBtn} className="btn" onClick={() => setTalk(true)}><SymbolIcon name="message" /><span>Talk board</span></button> : null}
    </div>}
    <div className="learner-view" data-look={band.look} data-page={place} style={{ "--target": band.minTargetPx + "px" } as React.CSSProperties}>{view}</div>
    {place !== "home" && companions}
    {talk ? <TalkBoard say={say} onClose={closeTalk} onUnsafe={() => { setTalk(false); raiseConcern("talk board"); }} /> : null}
  </>;
}

// Use the step key so plans made before the illustration update still show current artwork.
function PlanPicture({ step }: { step: string }) {
  if (step === "finish") return <SymbolIcon name="flag" />;
  const game = /^x:([a-z]+)$/.exec(step)?.[1];
  const art = game ?? (step === "avatar" ? "creative" : step === "lab" ? "rule" : "story");
  return <img src={`/learning/${art}.webp`} width="48" height="48" alt="" />;
}

function MyPlan({ plan, onStart, onSave }: { plan: { steps: PlanStep[]; by: string | null; at: number } | null; onStart: () => void; onSave: (steps: PlanStep[]) => void }) {
  const [making, setMaking] = useState(false), [pick, setPick] = useState<PlanStep[]>([]);
  if (making) return (
    <section className="tl-stack" aria-labelledby="mpH"><h2 id="mpH">Make my plan</h2>
      <p className="tl-muted">Tap the things you want to do, in order. Up to {PLAN_MAX}.</p>
      <div className="choices">{PLAN_KINDS.map(k => <button key={k.key} className="choice" disabled={pick.length >= PLAN_MAX} onClick={() => setPick([...pick, k])}><PlanPicture step={k.key} /><span className="lbl">{k.label}</span></button>)}</div>
      <ol className="plan-strip" aria-label="Your plan so far">{pick.length ? pick.map((k, i) => <li key={i}><PlanPicture step={k.key} /><span>{k.label}</span></li>) : <li className="muted">Nothing yet</li>}</ol>
      <div className="tl-row"><Button variant="primary" disabled={!pick.length} onClick={() => { onSave(pick); setMaking(false); setPick([]); }}>Save my plan</Button>
        {pick.length ? <Button onClick={() => setPick(pick.slice(0, -1))}>Take the last one off</Button> : null}<Button variant="quiet" onClick={() => setMaking(false)}>Close</Button></div>
    </section>);
  if (!plan) return <div className="tl-row"><Button onClick={() => setMaking(true)}><SymbolIcon name="calendar" />Make my plan</Button></div>;
  const next = plan.steps[plan.at];
  return (
    <section className="tl-stack" aria-labelledby="mpH"><h2 id="mpH">My plan today</h2>
      {plan.by ? <p className="note"><SymbolIcon name="school" /> {plan.by} made this plan for you.</p> : null}
      <ol className="plan-strip" aria-label="My plan today">{plan.steps.map((k, i) => <li key={i} className={i < plan.at ? "done" : i === plan.at ? "now" : ""} aria-current={i === plan.at ? "step" : undefined}>
        <PlanPicture step={k.key} /><span><span className="tl-visually-hidden">{i < plan.at ? "Done: " : i === plan.at ? "Now: " : "Later: "}</span>{k.label}</span></li>)}</ol>
      <div className="tl-row">{next ? <Button variant="primary" onClick={onStart}>Start: {next.label}</Button> : <p>You finished your plan.</p>}<Button variant="quiet" onClick={() => setMaking(true)}>Change my plan</Button></div>
    </section>);
}
