import { PictureGrid } from "../../components/PictureGrid";
import { DEMO, type Account } from "@tl/data";
import { Button, Card, Field, More, Notice, SymbolIcon } from "@tl/ui";
import { useEffect, useState, useRef } from "react";
import { PrivacyNotice } from "../privacy";
import { checkPassword, checkPictures, DEMO_CODE, deviceLearners, PASSWORD_RULE, useServices, type DeviceLearner } from "../../platform";

import { Courtyard } from "./Courtyard";

type Door = "guardian" | "specialist";
type Step = { at: "doors" } | { at: "roles" } | { at: "adult"; door: Door } | { at: "code"; door: Door; email: string } | { at: "register"; door: Door | null } | { at: "learners" } | { at: "pictures"; learner: DeviceLearner };

const DOOR_TEXT: Record<Door, [string, string]> = {
  guardian: ["Parents and guardians", "Follow your child’s progress, message their team and manage medicines."],
  specialist: ["Specialists and teachers", "Plan support, record observations and stay in touch with families."]
};

export function SignIn({ onAdult, onLearner, registering, onStep }: { onAdult: (a: Account) => void; onLearner: (l: DeviceLearner) => void; registering?: boolean; onStep?: (at: Step["at"]) => void }) {
  const { mode, store } = useServices();
  const [step, setStep] = useState<Step>(registering ? { at: "register", door: null } : { at: "doors" });
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (step.at === "roles") title.current?.focus(); }, [step.at]);
  const [learners, setLearners] = useState<DeviceLearner[]>([]);
  useEffect(() => { void deviceLearners(store.kv).then(setLearners); }, [store, step]);
  useEffect(() => { onStep?.(step.at); }, [step.at, onStep]);

  if (step.at === "adult" || step.at === "code") return <AdultSignIn step={step} setStep={setStep} onAdult={onAdult} />;
  if (step.at === "register") return <Register door={step.door} onDone={onAdult} onBack={() => setStep({ at: "doors" })} />;
  if (step.at === "learners") return (
    <Card>
      <h1>Who is learning?</h1>
      {learners.length ? <div className="door-list">{learners.map(l => <Button key={l.learnerId} onClick={() => setStep({ at: "pictures", learner: l })}><SymbolIcon name="key"/>{l.nickname}<SymbolIcon name="arrow"/></Button>)}</div>
        : <div className="tl-stack">
          <p>Ask a grown-up to sign in and choose <b>Hand over</b> next to your name.</p>
          <Button onClick={() => setStep({ at: "roles" })}>Grown-ups: sign in</Button>
        </div>}
      <div className="tl-row"><Button variant="quiet" onClick={() => setStep({ at: "doors" })}>Back</Button></div>
    </Card>);
  if (step.at === "pictures") return <PicturePassword learner={step.learner} onOk={() => onLearner(step.learner)} onBack={() => setStep({ at: "learners" })} />;

  return (
    <div className="tl-stack access-page">
      {step.at === "doors" ? <Courtyard enter={() => setStep({ at: "learners" })} adults={() => setStep({ at: "roles" })} /> :
        <section className="role-entry" aria-labelledby="role-title">
          <div className="role-copy">
            <Button variant="quiet" onClick={() => setStep({ at: "doors" })}><SymbolIcon name="back" />Back to the courtyard</Button>
            <h1 id="role-title" tabIndex={-1} ref={title}>Grown-ups</h1>
            {(["guardian", "specialist"] as const).map(door => (
              <section key={door} className="role-option" aria-labelledby={door}>
                <SymbolIcon name={door === "guardian" ? "family" : "book"} />
                <div>
                  <h2 id={door}>{DOOR_TEXT[door][0]}</h2>
                  <p className="tl-muted">{DOOR_TEXT[door][1]}</p>
                  <button type="button" aria-describedby={door} onClick={() => setStep({ at: "adult", door })}>
                    Sign in or register <SymbolIcon name="arrow" />
                  </button>
                </div>
              </section>
            ))}
          </div>
        </section>}
      {mode === "demo" ? <DemoAccounts onAdult={onAdult} /> : null}
      <div className="tl-muted"><More label="School and organisation admins">Your account is set up with us when your organisation joins.</More></div>
      <details className="privacy-box"><summary>Privacy: how we look after your information</summary><PrivacyNotice /></details>
    </div>
  );
}

function DemoAccounts({ onAdult }: { onAdult: (a: Account) => void }) {
  const { auth } = useServices();
  const demo = (id: string) => void auth.signInDemo(id).then(onAdult);
  return (
    <aside className="demo-access" aria-label="Demo accounts">
        <p><b>Demo mode</b> · Sample data stays on this device. No server is connected.</p>
        <div className="tl-row">
          <Button small onClick={() => demo(DEMO.parent)}>Demo parent</Button>
          <Button small onClick={() => demo(DEMO.teacher)}>Demo teacher</Button>
          <Button small onClick={() => demo(DEMO.specialist)}>Demo specialist</Button>
          <Button small onClick={() => demo(DEMO.therapist)}>Demo therapist</Button>
          <Button small onClick={() => demo(DEMO.admin)}>Demo school admin</Button>
        </div>
    </aside>);
}

function AdultSignIn({ step, setStep, onAdult }: { step: Extract<Step, { at: "adult" | "code" }>; setStep: (s: Step) => void; onAdult: (a: Account) => void }) {
  const { auth, mode } = useServices();
  const [email, setEmail] = useState(step.at === "code" ? step.email : ""), [password, setPassword] = useState(""), [code, setCode] = useState(""), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  const attempt = async (fn: () => Promise<void>) => { setBusy(true); setError(""); try { await fn(); } catch (e) { setError((e as Error).message); } finally { setBusy(false); } };
  return (
    <div className="sign-in-page"><Card>
      <h1>{DOOR_TEXT[step.door][0]}</h1>
      {auth.methods.google && step.at === "adult" ? <>
        <Button variant="primary" disabled={busy} onClick={() => void attempt(() => auth.signInWithGoogle())}>Continue with Google</Button>
        <p className="tl-muted">Google shares only your name and email address with 2to.iQ.</p>
        <p><b>Or use your email</b></p></> : null}
      {step.at === "adult" ? <div className="tl-stack">
        <Field label="Email address" value={email} onChange={setEmail} autoComplete="email" required />
        {auth.methods.password ? <section className="tl-stack" aria-labelledby="siHave">
          <h2 id="siHave">I already have an account</h2>
          <form className="tl-stack" onSubmit={e => { e.preventDefault(); void attempt(async () => { if (!email.trim()) throw new Error("Type your email address first."); const r = await auth.signInWithPassword(email, password); if (r === "new") setStep({ at: "register", door: step.door }); else onAdult(r); }); }}>
            <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="current-password" />
            <div className="tl-row"><Button type="submit" variant="primary" disabled={busy || !password}>Sign in</Button></div>
          </form>
        </section> : null}
        <section className="tl-stack" aria-labelledby="siNew">
          <h2 id="siNew">I'm new, or I forgot my password</h2>
          <p>Type your email above, then press the button. We'll email you a link: open it <b>on this device</b>, and you can then choose a password.</p>
          <div className="tl-row"><Button variant={auth.methods.password ? undefined : "primary"} disabled={busy} onClick={() => void attempt(async () => { if (!email.trim()) throw new Error("Type your email address first, then press the button again."); await auth.sendEmailCode(email.trim()); setStep({ at: "code", door: step.door, email: email.trim() }); })}>Email me a sign-in link</Button></div>
        </section>
      </div> : <form className="tl-stack" onSubmit={e => { e.preventDefault(); void attempt(async () => { const r = await auth.verifyEmailCode(step.email, code); if (r === "new") setStep({ at: "register", door: step.door }); else onAdult(r); }); }}>
        {mode === "demo" ? <Notice>Demo mode: no email is sent. The code is <b>{DEMO_CODE}</b>.</Notice>
          : <><p>We sent an email to <b>{step.email}</b>. Open it <b>on this device, in this browser</b>, and tap the sign-in link. Use the newest email: each link works once, within an hour.</p>
            <p className="tl-muted">Can't find it? Check your spam folder. The email comes from Supabase, the service that keeps 2to.iQ accounts. You can close this page; the link opens 2to.iQ for you.</p></>}
        <Field label="Code from the email (if it shows one)" value={code} onChange={setCode} autoComplete="one-time-code" required />
        <div className="tl-row"><Button type="submit" variant="primary" disabled={busy || !code.trim()}>Sign in</Button></div>
      </form>}
      {error ? <p className="tl-error" role="alert">{error}</p> : null}
      <div className="tl-row"><Button variant="quiet" onClick={() => setStep({ at: "roles" })}>Back</Button></div>
    </Card></div>
  );
}

const PROFESSIONS = ["Teacher", "Special-needs educator", "Occupational therapist", "Speech-language therapist", "Educational psychologist", "Physiotherapist", "Care worker", "Other"];
function Register({ door: given, onDone, onBack }: { door: Door | null; onDone: (a: Account) => void; onBack: () => void }) {
  const [door, setDoor] = useState<Door | null>(given);
  if (!door) return (
    <Card>
      <h1>Welcome! Who are you?</h1>
      <div className="door-list">{(Object.keys(DOOR_TEXT) as Door[]).map(d => <Button key={d} onClick={() => setDoor(d)}><SymbolIcon name={d === "guardian" ? "family" : "school"}/>{DOOR_TEXT[d][0]}<SymbolIcon name="arrow"/></Button>)}</div>
    </Card>);
  return <RegisterAs door={door} onDone={onDone} onBack={onBack} />;
}
function RegisterAs({ door, onDone, onBack }: { door: Door; onDone: (a: Account) => void; onBack: () => void }) {
  const { auth } = useServices();
  const [name, setName] = useState(""), [profession, setProfession] = useState(PROFESSIONS[0]!), [password, setPassword] = useState(""), [error, setError] = useState("");
  const save = async () => {
    checkPassword(password); // before anything is saved, so a short password doesn't leave a half-made account
    const me = await auth.register(name, door === "guardian" ? "guardian" : profession === "Teacher" ? "teacher" : "specialist", door === "guardian" ? undefined : profession);
    await auth.setPassword(password);
    return me;
  };
  return (
    <div className="sign-in-page"><Card>
      <h1>Welcome! Tell us who you are</h1>
      <form className="tl-stack" onSubmit={e => { e.preventDefault(); save().then(onDone, (err: Error) => setError(err.message)); }}>
        <Field label="Your name" value={name} onChange={setName} autoComplete="name" required />
        {door === "specialist" ? <div className="tl-field"><label htmlFor="prof">Your work</label>
          <select id="prof" value={profession} onChange={e => setProfession(e.target.value)}>{PROFESSIONS.map(p => <option key={p}>{p}</option>)}</select></div> : null}
        {auth.methods.password ? <Field label="Create a password" type="password" value={password} onChange={setPassword} autoComplete="new-password" hint={`${PASSWORD_RULE} Next time, sign in with your email and this password.`} /> : null}
        <div className="tl-row"><Button type="submit" variant="primary" disabled={!name.trim() || (auth.methods.password && !password)}>Continue</Button><Button variant="quiet" onClick={onBack}>Back</Button></div>
      </form>
      {error ? <p className="tl-error" role="alert">{error}</p> : null}
    </Card></div>
  );
}

function PicturePassword({ learner, onOk, onBack }: { learner: DeviceLearner; onOk: () => void; onBack: () => void }) {
  const { store } = useServices();
  const [picked, setPicked] = useState<number[]>([]), [msg, setMsg] = useState("");
  const choose = async (i: number) => {
    const next = [...picked, i];
    if (next.length < 3) { setPicked(next); return; }
    const r = await checkPictures(store.kv, learner.learnerId, next);
    setPicked([]);
    if (r === "ok") onOk();
    else setMsg(r === "wait" ? "Let's take a little break. Try again in half a minute." : "Not quite. Try your three pictures again.");
  };
  return (
    <Card>
      <h1>Hello, {learner.nickname}</h1>
      <p>Choose your three pictures, in order.</p>
      <p role="status" aria-live="polite">{picked.length ? `${picked.length} of 3 chosen.` : msg}</p>
      <PictureGrid pick={choose} />
      {picked.length > 0 && <Button variant="quiet" onClick={() => { setPicked([]); setMsg(""); }}>Start again</Button>}
      <div className="tl-row"><Button variant="quiet" onClick={onBack}>Back</Button></div>
    </Card>
  );
}

/** For adults who signed in by email and have no password yet, or want to change it. */
export function SetPassword({ onDone, change }: { onDone: () => void; change?: boolean }) {
  const { auth } = useServices();
  const [password, setPassword] = useState(""), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  return (
    <Card as="section">
      <h2>{change ? "Change your password" : "Set a password"}</h2>
      {change ? null : <p>Next time, sign in with your email and password. No waiting for emails.</p>}
      <form className="tl-stack" onSubmit={e => { e.preventDefault(); setBusy(true); auth.setPassword(password).then(onDone, (err: Error) => setError(err.message)).finally(() => setBusy(false)); }}>
        <Field label={change ? "New password" : "Create a password"} type="password" value={password} onChange={setPassword} autoComplete="new-password" hint={PASSWORD_RULE} />
        <div className="tl-row"><Button type="submit" variant="primary" disabled={busy || !password}>Save password</Button><Button variant="quiet" onClick={onDone}>{change ? "Cancel" : "Not now"}</Button></div>
      </form>
      {error ? <p className="tl-error" role="alert">{error}</p> : null}
    </Card>);
}
