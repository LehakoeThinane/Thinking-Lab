import type { GameChallenge } from "@tl/data";
import { useState, type ComponentType } from "react";
import { GUIDES } from "./guides";
import { ChallengeChoice } from "./ChallengeChoice";
import { GAMES, type GameId } from "./catalogue";
import { DescribeGame } from "./games/describe/DescribeGame";
import { InventGame } from "./games/invent/InventGame";
import { LightGame } from "./games/light/LightGame";
import { LiteralGame } from "./games/literal/LiteralGame";
import { RuleGame } from "./games/rule/RuleGame";
import { StoryGame } from "./games/story/StoryGame";
import { SureGame } from "./games/sure/SureGame";
import { VeldGame } from "./games/veld/VeldGame";
import { BAND_OF, DrawPad, matchedFeedback, toAttempts, type GameItem, type GameProps, type GameResult, type LabRun, type LabSetup } from "./kit";

// One game from start to finish: intro, play, reflect (choose or draw), then feedback that names what the learner did.
export const PLAYABLE: Record<GameId, ComponentType<GameProps>> = { light: LightGame, rule: RuleGame, story: StoryGame, invent: InventGame, literal: LiteralGame, describe: DescribeGame, veld: VeldGame, sure: SureGame };

type Step = { at: "intro" } | { at: "play" } | { at: "reflect"; r: GameResult } | { at: "draw"; r: GameResult } | { at: "done"; items: GameItem[] };

/** backTo: where the return buttons lead, in words, when the game wasn't opened from Thinking Lab (an Explore domain). */
export function Exercise({ setup, onSave, onBack, backTo }: { setup: LabSetup; onSave: (attempts: ReturnType<typeof toAttempts>) => Promise<void>; onBack: () => void; backTo?: string }) {
  const info = GAMES[setup.id], Game = PLAYABLE[setup.id], { W } = setup;
  const back = backTo ? `Back to ${backTo}` : `Back to ${W("games", "activities")}`;
  const [step, setStep] = useState<Step>({ at: "intro" }), [saveError, setSaveError] = useState("");
  // The adult's setting for this game, else for all games; with none, the learner chooses (or asks a grown-up) each time.
  const [challenge, setChallenge] = useState<GameChallenge | null>(setup.challenge);
  const [saving, setSaving] = useState(false);
  const art = <img className="lab-object" width="240" height="240" src={`/learning/${info.id}.webp`} alt="" />;
  if (challenge === null) return <ChallengeChoice gameId={info.id} gameName={info.name} W={W} say={setup.say} onChoose={setChallenge} onBack={onBack} backLabel={back} />;
  const run: LabRun = { ...setup, band: BAND_OF[challenge], feedback: text => { if (!setup.reduceMotion) setup.say(text); } };
  const finish = (r: GameResult, reflection: string) => {
    setStep({ at: "done", items: r.items });
    setSaving(true);
    void onSave(toAttempts(run.id, r.items, reflection))
      .catch((e: Error) => setSaveError(e.message))
      .finally(() => setSaving(false));
  };
  if (step.at === "intro") return (
    <section className="card lab-intro">
      <div className="lab-feature">
        {art}
        <div className="tl-stack">
          <p className="eyebrow">{info.cat}</p>
          <h1>{info.name}</h1>
          <p className="lead">{info.intention}</p>
          <div className="row">
            <button className="btn primary" autoFocus onClick={() => { setStep({ at: "play" }); run.say(info.purpose); }}>Begin</button>
            <button className="btn quiet" onClick={onBack}>{back}</button>
          </div>
        </div>
      </div>
      <h2>How to play</h2>
      <ol className="lab-steps">{GUIDES[info.id].map(line => <li key={line}>{line}</li>)}</ol>
      <p className="muted">Take your time. You can check these steps while you play.</p>
    </section>);
  if (step.at === "play") return <div className="lab-play" data-game={run.id}>
    <Game run={run} onFinish={r => setStep({ at: "reflect", r })} />
  </div>;
  if (step.at === "reflect") return (
    <section className="card lab-reflect">
      <div className="lab-title">{art}<p className="eyebrow">{info.name} · Think back</p></div>
      <h2>{step.r.reflect.q}</h2>
      <div className="choices">{step.r.reflect.options.map((o, i) => <button key={o} className="choice" autoFocus={i === 0} onClick={() => finish(step.r, o)}><span className="lbl">{o}</span></button>)}</div>
      <div className="row"><button className="btn" onClick={() => setStep({ at: "draw", r: step.r })}><img width="40" height="40" src="/learning/creative.webp" alt="" /><span>Draw it instead</span></button></div>
    </section>);
  if (step.at === "draw") return <DrawPad title={step.r.reflect.q} note="Draw anything you like. There is no right answer." onDone={n => finish(step.r, n ? "Drew a picture" : "Chose to draw, left it blank")} />;
  if (step.at === "done") {
    const [text, achieve] = step.items.every(item => item.movedOn)
      ? ["You can come back whenever you like.", "You chose to move on."]
      : matchedFeedback(step.items);
    return (
      <section className="card lab-done">
        <div className="lab-feature">
          {art}
          <div className="tl-stack">
            <p className="eyebrow">{info.name}</p>
            <h1 className="as-h2">{achieve}</h1>
            <div className="feedback" role="status">{text}</div>
            <p>{W("Thank you for playing.", "Thank you for taking part.")}</p>
          </div>
        </div>
        {saveError ? <p className="tl-error" role="alert">Your work couldn't be saved on this device: {saveError}</p> : null}
        <div className="row"><button className="btn primary" autoFocus onClick={onBack}>{backTo ? back : `Choose another ${W("game", "activity")}`}</button>
          <button className="btn" disabled={saving} onClick={() => {
            setSaveError("");
            setChallenge(setup.challenge);
            setStep({ at: "intro" });
          }}>{W("Play again", "Try again")}</button>
        </div>
      </section>);
  }
  return null;
}
