import "./my-way.css";
import { signs } from "../../locales/en";
import { signedLines, signFor } from "../../locales/sasl";
import type { Kv } from "@tl/data";
import { applyPrefs, type ExploreLook, DEFAULT_PREFS, SymbolIcon, More, type Prefs } from "@tl/ui";
import { speak, stopSpeaking } from "@tl/voice";
import { useVoice } from "@tl/voice/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { startDwell, startScanning } from "./access";

// My way (ported from js/support/my-way.js): how the learner wants things to look and sound. Saved on the device for
// each learner. Age never sets these: the learner, or an adult with them, chooses.

const key = (learnerId: string) => `prefs:${learnerId}`;
export async function loadPrefs(kv: Kv, learnerId: string): Promise<Prefs> {
  try { return { ...DEFAULT_PREFS, ...(JSON.parse((await kv.getMeta(key(learnerId))) ?? "{}") as Partial<Prefs>) }; } catch { return DEFAULT_PREFS; }
}

/** The learner's preferences: loaded, applied to the page, saved on change, and put back when they leave. */
export function usePrefs(kv: Kv, learnerId: string) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const early = useRef<Partial<Prefs>>({}); // changes made before this device's saved choices finished loading win
  useEffect(() => { void loadPrefs(kv, learnerId).then(p => setPrefs({ ...p, ...early.current })); }, [kv, learnerId]);
  useEffect(() => { applyPrefs(prefs); }, [prefs]);
  useEffect(() => () => applyPrefs(DEFAULT_PREFS), []); // the next person on a shared device starts fresh
  useEffect(() => (prefs.scan ? startScanning(prefs.scanSpeed) : undefined), [prefs.scan, prefs.scanSpeed]);
  useEffect(() => (prefs.dwell ? startDwell(prefs.dwellSpeed) : undefined), [prefs.dwell, prefs.dwellSpeed]);
  const change = (patch: Partial<Prefs>) => {
    early.current = { ...early.current, ...patch };
    setPrefs(p => { const n = { ...p, ...patch }; void kv.setMeta(key(learnerId), JSON.stringify(n)); return n; });
  };
  return [prefs, change] as const;
}

/** Reads text aloud when the learner wants it, and shows it as a caption when they want captions. */
export function useSay(prefs: Prefs) {
  const [caption, setCaption] = useState("");
  const generation = useRef(0);
  useEffect(() => () => { generation.current++; stopSpeaking(); }, []);
  const say = useCallback((text: string) => {
    const id = ++generation.current;
    const signed = prefs.sign && signFor(text);
    setCaption(prefs.captions || signed ? text : "");
    if (prefs.speak) void speak(text, "en-ZA", prefs.rate === "slow" ? 0.8 : 0.95).then(() => {
      if (id === generation.current && !signed) setCaption("");
    });
  }, [prefs.captions, prefs.sign, prefs.speak, prefs.rate]);
  const video = prefs.sign ? signFor(caption) : undefined;
  return { say, caption: prefs.captions || video ? caption : "", video, dismiss: () => setCaption("") };
}

export function CaptionBar({ text, video, dismiss }: { text: string; video?: string; dismiss?: () => void }) {
  const [failed, setFailed] = useState("");
  if (!text) return null;
  if (!video) return <div className="captions" role="status" aria-live="polite">{text}</div>;
  return <div className="captions signed-caption">
    <span role="status">{text}</span>
    {failed === video ? <span>{signs.unavailable}</span> :
      <video key={video} aria-label={signs.video} src={video} controls muted playsInline preload="none" onError={() => setFailed(video)} />}
    <button className="btn" onClick={dismiss}>{signs.dismiss}</button>
  </div>;
}

type Choice<K extends keyof Prefs> = [Prefs[K], string];
function Group<K extends keyof Prefs>({ label, k, prefs, change, options }: { label: string; k: K; prefs: Prefs; change: (p: Partial<Prefs>) => void; options: Choice<K>[] }) {
  return (
    <fieldset className="tl-stack" style={{ border: 0, padding: 0, margin: 0 }}>
      <legend className="eyebrow">{label}</legend>
      <div className="my-options">{options.map(([v, l]) => <button key={String(v)} className="btn" aria-pressed={prefs[k] === v} onClick={() => change({ [k]: v } as Partial<Prefs>)}><span className="lbl">{l}</span></button>)}</div>
    </fieldset>
  );
}
function Toggle({ k, label, prefs, change }: { k: keyof Prefs; label: string; prefs: Prefs; change: (p: Partial<Prefs>) => void }) {
  return <label className="consent"><input type="checkbox" checked={!!prefs[k]} onChange={e => change({ [k]: e.target.checked } as Partial<Prefs>)} /><span>{label}</span></label>;
}

const sections = [
  ["Hearing", "audio"], ["Seeing", "eye"], ["Feeling calm", "leaf"],
  ["Understanding", "book"], ["Choosing", "keyboard"]
] as const;

/** The My way screen. Every change shows straight away. */
export function MyWay({ looks, prefs, change, onDone }: { looks: readonly ExploreLook[]; prefs: Prefs; change: (p: Partial<Prefs>) => void; onDone: () => void }) {
  const t = { prefs, change };
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  const section = (i: number) => <h2 id={sections[i]![1]} tabIndex={-1}><SymbolIcon name={sections[i]![1]} />{sections[i]![0]}</h2>;
  return (
    <section className="my-way">
      <header className="tl-row">
        <div><p className="eyebrow">My way</p>
          <h1 tabIndex={-1} ref={heading}>How I like it</h1></div>
        <button className="btn primary" onClick={onDone}>Done</button>
      </header>
      <nav aria-label="Go to a setting">{sections.map(([label, icon]) =>
        <button key={icon} className="btn" onClick={() => {
          const target = document.getElementById(icon);
          target?.focus();
          target?.scrollIntoView?.({ block: "start" });
        }}><SymbolIcon name={icon}/>{label}</button>)}</nav>
      <section className="tl-stack">{section(0)}
      <Toggle k="speak" label="Read things aloud to me" {...t} />
      {signedLines.size > 0 && <Toggle k="sign" label={signs.choice} {...t} />}
      <Toggle k="captions" label="Show the words when it talks" {...t} />
      <Group label="Voice speed" k="rate" options={[["normal", "Usual speed"], ["slow", "Slower"]]} {...t} />
      <div className="tl-row"><button className="btn" onClick={() => void speak("This is how I sound.", "en-ZA", prefs.rate === "slow" ? 0.8 : 0.95)}>Try the voice</button></div>
      </section>
      <section className="tl-stack">{section(1)}
      <Group label="Colours" k="theme" options={[["system", "Like my device"], ["light", "Light"], ["dark", "Dark"]]} {...t} />
      <Group label="Colour help" k="palette" options={[["standard", "Usual colours"], ["redgreen", "Red-green safe colours"], ["blueyellow", "Blue-yellow safe colours"]]} {...t} />
      <Toggle k="contrast" label="Strong contrast" {...t} />
      <Toggle k="grey" label="Grey only (no colours)" {...t} />
      <Group label="Text size" k="size" options={[["normal", "Usual"], ["large", "Bigger"], ["larger", "Biggest"]]} {...t} />
      <Group label="Letters" k="font" options={[["atkinson", "Easy-to-read letters"], ["lexend", "Rounder letters"]]} {...t} />
      <Toggle k="spacing" label="More space between letters and lines" {...t} />
      <Group label="Explore look" k="look" options={[["auto", "Match my age group"], ...looks.map(v => [v, v.charAt(0).toUpperCase() + v.slice(1)] as [ExploreLook, string])]} {...t} />
      <div className="note"><More label="About Explore look">How Explore looks. It doesn't change what you can do or how you take part.</More></div>
      </section>
      <section className="tl-stack">{section(2)}
      <Toggle k="calm" label="Calm mode: fewer things on the screen" {...t} />
      <Toggle k="motion" label="No movement" {...t} />
      <Toggle k="buddies" label="Show Pholo and Hlompho" {...t} />
      </section>
      <section className="tl-stack">{section(3)}
      <Toggle k="plain" label="Plain words for tricky phrases" {...t} />
      <Toggle k="pictures" label="Pictures with key words" {...t} />
      </section>
      <section className="tl-stack">{section(4)}
      <Toggle k="scan" label="Switch scanning: the highlight moves by itself, and I press my switch to choose" {...t} />
      {prefs.scan ? <Group label="Scanning speed" k="scanSpeed" options={[["slow", "Slow"], ["medium", "Medium"], ["fast", "Fast"]]} {...t} /> : null}
      <Toggle k="dwell" label="Choose by resting the pointer (for eye-gaze and head pointers)" {...t} />
      {prefs.dwell ? <Group label="How long to rest" k="dwellSpeed" options={[["slow", "Longer"], ["medium", "Medium"], ["fast", "Shorter"]]} {...t} /> : null}
      <p className="note">A switch that sends Space or Enter works with scanning. Touch screens aren't affected by resting: a tap still chooses.</p>
      <VoiceAnswers {...t} />
      </section>
      <button className="btn" onClick={() => heading.current?.focus()}>Back to the top</button>
    </section>
  );
}

/** Answering by speaking: off until a grown-up turns it on, because some browsers send the sound away to turn it into words. */
function VoiceAnswers({ prefs, change }: { prefs: Prefs; change: (p: Partial<Prefs>) => void }) {
  const voice = useVoice();
  const [asking, setAsking] = useState(false);
  if (!voice.engine) return null;
  if (asking) return (
    <div className="obs-item tl-stack" role="group" aria-labelledby="vaH">
      <h3 id="vaH">For a grown-up</h3>
      <p>{voice.engine.sendsAudioAway ? "This browser sends what is said to Google or Apple to turn it into words. They don't keep it for 2to.iQ, but it does leave this device." : "This device turns what is said into words. Some older phones use their maker's online service to do this."} 2to.iQ never records or keeps the sound. Tapping and typing always work too.</p>
      <div className="tl-row"><button className="btn primary" onClick={() => { voice.agree(); change({ voiceIn: true }); setAsking(false); }}>I'm a grown-up, and I agree</button><button className="btn quiet" onClick={() => setAsking(false)}>Not now</button></div>
    </div>);
  return <label className="consent"><input type="checkbox" checked={prefs.voiceIn} onChange={e => (e.target.checked && !voice.consent ? setAsking(true) : change({ voiceIn: e.target.checked }))} /><span>Answer questions by speaking</span></label>;
}
