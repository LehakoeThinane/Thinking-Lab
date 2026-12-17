import { SymbolIcon, type SymbolName } from "@tl/ui";
import "./wellbeing.css";
import { useEffect, useRef, useState } from "react";

// Check-ins and breaks (ported from js/screens/check-in.js and js/support/wellbeing.js). How a learner feels and how
// much energy they have shape this session only: none of it is stored or sent anywhere.

type Face = "happy" | "calm" | "unsure" | "tired" | "worried" | "cross";
export const FEELINGS: [Face, string][] = [["happy", "Happy"], ["calm", "Calm"], ["unsure", "Not sure"], ["tired", "Tired"], ["worried", "Worried"], ["cross", "Cross"]];
function Illustration({ name }: { name: string }) {
  return <img className="well-picture" width="108" height="108" alt="" draggable={false} src={`/wellbeing/${name}.webp`} />;
}

export type Need = "start" | "break" | "help";
/** At the start of a session: how are you feeling (or skip), then what would help. */
export function Feelings({ older, say, onDone }: { older: boolean; say: (t: string) => void; onDone: (need: Need) => void }) {
  const [asked, setAsked] = useState<Face | null>(null);
  const [lastChoice, setLastChoice] = useState<Face>("happy");
  useEffect(() => { say(asked ? (older ? "Thank you. What would help you right now? Start, a quiet break first, or help from someone?" : "Thank you for telling me. What would help you right now? Start playing, a quiet break first, or help from a grown-up?")
    : "How are you feeling? You can choose a picture, or skip this."); }, [asked, older, say]);
  if (asked) return (
    <section className="card wellbeing">
      <Illustration name={asked} />
      <h1>What would help you right now?</h1>
      <div className="choices">
        <button className="choice" autoFocus onClick={() => onDone("start")}><SymbolIcon name="arrow" /><span className="lbl">{older ? "Start" : "Start playing"}</span></button>
        <button className="choice" onClick={() => onDone("break")}><SymbolIcon name="leaf" /><span className="lbl">A quiet break first</span></button>
        <button className="choice" onClick={() => onDone("help")}><SymbolIcon name="help" /><span className="lbl">{older ? "Help from someone" : "Help from a grown-up"}</span></button>
      </div>
      <div className="row"><button className="btn quiet" onClick={() => setAsked(null)}>Change my choice</button></div>
    </section>);
  return (
    <section className="card wellbeing">
      <h1>How are you feeling?</h1>
      <p className="muted">Choose a picture or skip. Your answer isn’t saved.</p>
      <div className="faces">{FEELINGS.map(([k, l]) => <button key={k} className="choice" autoFocus={k === lastChoice} onClick={() => { setLastChoice(k); setAsked(k); }}><Illustration name={k} /><span className="lbl">{l}</span></button>)}</div>
      <div className="row"><button className="btn quiet" onClick={() => onDone("start")}>Skip</button></div>
    </section>);
}

export const MOVES: [string, string, string][] = [
  ["stretch", "Stretch up high", "Reach your arms up high, as tall as you can. Hold, then let them float down."],
  ["shake", "Shake your hands", "Shake your hands loosely for a count of ten, then let them rest."],
  ["push", "Push the wall", "Put your hands flat on a wall and push hard for five seconds. Then relax."],
  ["roll", "Roll your shoulders", "Roll your shoulders slowly backwards five times."],
  ["walk", "Slow walk", "Walk slowly around the room, feeling each foot touch the floor."],
  ["squeeze", "Squeeze and let go", "Make tight fists for three seconds, then open your hands wide."]
];
/** A break for as long as the learner likes: breathing, or a movement idea. */
export function BreakScreen({ text = "Take a break. Stay as long as you like.", say, onReady }: { text?: string; say: (t: string) => void; onReady: () => void }) {
  const [move, setMove] = useState<typeof MOVES[number] | null>(null);
  const [out, setOut] = useState(false);
  const [lastIndex, setLastIndex] = useState(-1);
  useEffect(() => { say(`${text} Breathe in slowly. Breathe out slowly. Press I'm ready when you want to carry on.`); }, [text, say]);
  return (
    <section className="card wellbeing rest-space" aria-labelledby="bkH">
      <h2 id="bkH">{text}</h2>
      {move ? <div className="rest-detail">
        <Illustration name={move[0]} />
        <h3>{move[1]}</h3>
        <p role="status">{move[2]}</p>
        <button className="btn" autoFocus onClick={() => setMove(null)}>Choose another movement</button>
      </div> : <>
        <button autoFocus={lastIndex < 0} className="rest-breath" onClick={() => {
          setOut(!out);
          say(out ? "Breathe in slowly." : "Breathe out slowly.");
        }}>
          <SymbolIcon name="leaf" /><span aria-live="polite">{out ? "Breathe out slowly" : "Breathe in slowly"}</span>
          <small>Tap at your own pace</small>
        </button>
        <h3>Or try a movement</h3>
        <div className="moves">{MOVES.map((item, i) =>
          <button key={item[0]} autoFocus={i === lastIndex}
            className="choice" onClick={() => { setLastIndex(i); setOut(false); setMove(item); say(item[2]); }}>
            <Illustration name={item[0]} /><span className="lbl">{item[1]}</span>
          </button>)}</div>
      </>}
      <button className="btn primary" onClick={onReady}>I'm ready</button>
    </section>);
}

/** Shown to an adult nearby. */
export function HelpCard({ say, onDone }: { say: (t: string) => void; onDone: () => void }) {
  useEffect(() => { say("I would like some help, please."); }, [say]);
  return (
    <section className="card wellbeing" style={{ textAlign: "center" }}>
      <div className="help-mark"><SymbolIcon name="help" /></div>
      <p className="eyebrow">Show this to a grown-up</p>
      <h1>I would like some help, please.</h1>
      <div className="row" style={{ justifyContent: "center" }}><button className="btn" onClick={() => say("I would like some help, please.")}>Say again</button><button className="btn primary" autoFocus onClick={onDone}>Done</button></div>
    </section>);
}

const BATTERY = ["Empty", "Low", "Good", "Full"];
function BatteryIcon({ level }: { level: number }) {
  const fill = [0, 1, 2, 4][level]!;
  return (
    <svg width="64" height="34" viewBox="0 0 64 34" aria-hidden="true">
      <rect x="2" y="4" width="54" height="26" rx="6" fill="none" stroke="var(--ink)" strokeWidth="3" /><rect x="57" y="12" width="5" height="10" rx="2" fill="var(--ink)" />
      {Array.from({ length: fill }, (_, i) => <rect key={i} x={7 + i * 12} y="9" width="9" height="16" rx="2" fill={level <= 1 ? "var(--gold)" : "var(--ok)"} />)}
    </svg>);
}
export type Energy = "go" | "break" | "short";
/** Every couple of activities: how much energy now? Low energy offers a break or a shorter lesson. */
export function BatteryCheck({ say, onDone }: { say: (t: string) => void; onDone: (choice: Energy) => void }) {
  const [low, setLow] = useState(false);
  useEffect(() => { say(low ? "Thanks for telling me. Low energy is okay. Would you like a break first?" : "How's your battery? How much energy do you have right now?"); }, [low, say]);
  if (low) return (
    <section className="card wellbeing">
      <h1 className="as-h2">Thanks for telling me.</h1><p>Low energy is okay. Would you like a break first?</p>
      <div className="choices">
        <button className="choice" autoFocus onClick={() => onDone("break")}><SymbolIcon name="leaf" /><span className="lbl">Take a break first</span></button>
        <button className="choice" onClick={() => onDone("short")}><SymbolIcon name="book" /><span className="lbl">Do a short lesson</span></button>
        <button className="choice" onClick={() => onDone("go")}><SymbolIcon name="arrow" /><span className="lbl">Keep going</span></button>
      </div>
    </section>);
  return (
    <section className="card wellbeing">
      <p className="eyebrow">Check-in</p><h1 className="as-h2">How's your battery?</h1>
      <p className="muted">How much energy do you have right now? There is no wrong answer.</p>
      <div className="choices battery">{[3, 2, 1, 0].map(l => <button key={l} className="choice" onClick={() => (l >= 2 ? onDone("go") : setLow(true))}><BatteryIcon level={l} /><span className="lbl">{BATTERY[l]}</span></button>)}</div>
      <div className="row"><button className="btn quiet" onClick={() => onDone("go")}>Skip</button></div>
    </section>);
}

/** Ask about energy before every second activity, but not before the first (the session just started with a check-in). */
export const BATTERY_EVERY = 2;

// The talk board (ported from js/support/talk-board.js): tap a picture and the device says it. Open from every
// learner screen, so a learner who doesn't speak can say "stop", "toilet" or "I feel unsafe" mid-lesson.
export const UNSAFE_WORDS = "I feel unsafe";
const TALK: [SymbolName, string][] = [
  ["yes", "Yes"], ["no", "No"], ["help", "I need help"], ["leaf", "I need a break"],
  ["again", "Again, please"], ["stop", "Stop, please"], ["unsure", "I don't know"], ["flag", "I'm finished"],
  ["water", "I need water"], ["toilet", "I need the toilet"], ["heart", "I like this"], ["audio", "It's too loud"]
];
export function TalkBoard({ say, onUnsafe, onClose }: { say: (t: string) => void; onUnsafe: () => void; onClose: () => void }) {
  const [said, setSaid] = useState("");
  const board = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = board.current!;
    if (dialog.showModal) dialog.showModal();
    else dialog.open = true;
    dialog.querySelector("button")?.focus();
    return () => dialog.close?.();
  }, []);
  const close = () => { board.current?.close?.(); onClose(); };
  return (
    <dialog ref={board} className="talk-sheet" aria-labelledby="tkH" aria-modal="true"
      onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); close(); } }}
      onCancel={e => { e.preventDefault(); close(); }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="talk-content">
        <div className="talk-title"><h2 id="tkH">Talk board</h2><button className="btn" onClick={close}>Close</button></div>
        <div className="talk-message">
          <p role="status">{said || "Tap a picture to say it."}</p>
          <button className="btn" disabled={!said} aria-label="Say again" onClick={() => say(said)}><SymbolIcon name="again" /></button>
        </div>
        <div className="talk-phrases">{TALK.map(([icon, text]) =>
          <button key={icon} className="choice" data-symbol={icon} aria-pressed={said === text} onClick={() => { setSaid(text); say(text); }}>
            <SymbolIcon name={icon} /><span className="lbl">{text}</span>
          </button>)}</div>
        <button className="btn talk-urgent" onClick={onUnsafe}><SymbolIcon name="shield" />{UNSAFE_WORDS}</button>
      </div>
    </dialog>);
}
