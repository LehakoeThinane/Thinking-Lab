import "@tl/ui/tokens.css";
import "./rig-lab.css";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { DEFAULT_PREFS, motionAllowed } from "@tl/ui";
import type { Timeline, loadPholo } from "./pholo-player";
import { pivots as rivePivots } from "./rive-pivots";
import { loadPaintedPholo, PaintedPholo, paintedPivots } from "./PaintedPholo";

const useRive = new URLSearchParams(location.search).get("rig") === "rive";
const pivots = useRive ? rivePivots : paintedPivots;

const preferenceKey = "thinking-lab:rig-motion";
const levels = ["Still", "Gentle", "Lively"] as const;
type Level = typeof levels[number];
type Player = Awaited<ReturnType<typeof loadPholo>>;

const clips = [
  { label: "Idle", lively: "idle", gentle: "blink", still: "thinkingPose", caption: "Taking a quiet moment." },
  { label: "Wave", lively: "greeting", gentle: "gentleWave", still: "wavePose", caption: "Hello, I’m Pholo!" },
  { label: "Look", lively: "look", gentle: "gentleLook", still: "thinkingPose", caption: "I see it." },
  { label: "Talk", lively: "talk", gentle: "talk", still: "thinkingPose", caption: "Your way is a good way." },
  { label: "Celebrate", lively: "celebrate", gentle: "thumbsPose", still: "thumbsPose", caption: "You did it!" },
  { label: "Point", lively: "point", gentle: "pointPose", still: "pointPose", caption: "Try over here." },
] as const satisfies ReadonlyArray<{ label: string; lively: Timeline; gentle: Timeline; still: Timeline; caption: string }>;
type Clip = typeof clips[number];
const wave = clips[1];
const poses: readonly Timeline[] = ["wavePose", "pointPose", "thumbsPose", "thinkingPose"];

function savedLevel(): Level {
  try {
    const stored = localStorage.getItem(preferenceKey);
    if (stored === "Still" || stored === "Gentle" || stored === "Lively") return stored;
  } catch { /* Storage can be unavailable in private contexts. */ }
  return "Gentle";
}

function RigLab() {
  const stage = useRef<SVGSVGElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef<Player>(null);
  const [choice, setChoice] = useState(savedLevel);
  const [systemAllows, setSystemAllows] = useState(() => motionAllowed(DEFAULT_PREFS));
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [speed, setSpeed] = useState(1);
  const [guides, setGuides] = useState(false);
  const [caption, setCaption] = useState("Choose an action or tap Pholo.");
  const activePose = useRef(0);
  const level = systemAllows ? choice : "Still";

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemAllows(motionAllowed(DEFAULT_PREFS));
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const loading = useRive
      ? import("./pholo-player").then(module => module.loadPholo(canvas.current!, controller.signal))
      : loadPaintedPholo(stage.current!, controller.signal);
    void loading.then(instance => {
      if (controller.signal.aborted) { instance.dispose(); return; }
      player.current = instance;
      setStatus("ready");
    }).catch(error => {
      if (!controller.signal.aborted) {
        console.error(error);
        setStatus("error");
      }
    });
    return () => {
      controller.abort();
      player.current?.dispose();
      player.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = level === "Still" ? "reduce" : level.toLowerCase();
    player.current?.show();
    activePose.current = 0;
    return () => { delete document.documentElement.dataset.motion; };
  }, [level]);

  function chooseLevel(next: Level) {
    setChoice(next);
    setCaption("Choose an action or tap Pholo.");
    try { localStorage.setItem(preferenceKey, next); } catch { /* The choice still applies for this visit. */ }
  }

  function run(clip: Clip) {
    const timeline = level === "Lively" ? clip.lively : level === "Gentle" ? clip.gentle : clip.still;
    player.current?.show(timeline, !poses.includes(timeline));
    setCaption(clip.caption);
  }

  function tapPholo() {
    if (level !== "Still") { run(wave); return; }
    const options = [wave, clips[5], clips[4], clips[2]];
    run(options[activePose.current % options.length]!);
    activePose.current += 1;
  }

  return (
    <main className="rig-lab">
      <header className="rig-header">
        <a href="../../">2to.iQ</a>
        <h1>Pholo motion lab</h1>
      </header>
      <fieldset className="rig-levels">
        <legend>Motion</legend>
        {levels.map(option => (
          <label className="rig-level" key={option}>
            <input type="radio" name="motion" checked={level === option}
              disabled={!systemAllows && option !== "Still"} onChange={() => chooseLevel(option)} />
            {option}
          </label>
        ))}
        {!systemAllows && <p className="rig-system">Your device asks for reduced motion.</p>}
      </fieldset>
      <div className="rig-layout">
        <section className="rig-stage" aria-label="Pholo preview">
          <button type="button" className="rig-character" aria-label="Tap Pholo" disabled={status !== "ready"} onClick={tapPholo}>
            {useRive ? <canvas ref={canvas} aria-hidden="true" /> : <PaintedPholo stage={stage} />}
            {guides && pivots.map(pivot => (
              <span key={pivot.name} aria-hidden="true" className="rig-pivot"
                style={{ left: `${pivot.x / 5.7}%`, top: `${pivot.y / 5.7}%` }} />
            ))}
          </button>
          <p className="rig-caption" role="status">
            {status === "loading" ? "Loading Pholo…" : status === "error" ? "Pholo could not load. Reload to retry." : caption}
          </p>
        </section>
        <div className="rig-controls">
          <h2>Actions</h2>
          <div className="rig-actions">
            {clips.map(clip => (
              <button key={clip.label} type="button" disabled={status !== "ready"} onClick={() => run(clip)}>{clip.label}</button>
            ))}
          </div>
          <details>
            <summary>Rig controls</summary>
            <div className="rig-speed">
              <label htmlFor="rig-playback-speed">Playback speed</label> <span aria-hidden="true">{speed}×</span>
              <input id="rig-playback-speed" type="range" min="0.5" max="1.5" step="0.25" value={speed}
                disabled={status !== "ready" || level === "Still"} onChange={event => {
                  const next = event.currentTarget.valueAsNumber;
                  setSpeed(next);
                  player.current?.setSpeed(next);
                }} />
            </div>
            <label className="rig-guides"><input type="checkbox" checked={guides} onChange={event => setGuides(event.currentTarget.checked)} /> Show rest-pose pivots</label>
            {guides && <ul>{pivots.map(pivot => <li key={pivot.name}>{pivot.name} ({pivot.x}, {pivot.y})</li>)}</ul>}
          </details>
        </div>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<RigLab />);
