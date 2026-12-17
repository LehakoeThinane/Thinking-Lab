import type { GameId } from "./catalogue";
import type { GameChallenge } from "@tl/data";
import { useEffect, useState } from "react";

// When no adult has set the challenge, the learner chooses at the start of a game. "Ask my grown-up" hands the choice to
// the adult who is there, for this time only: nothing chosen here is saved, and no setting changes.
// Every option has a picture and words, is read aloud, and is a real button (so switch scanning, resting the pointer
// and the keyboard all work).
export function ChallengeChoice({ gameName, gameId, W, say, onChoose, onBack, backLabel }: {
  gameName: string; gameId?: GameId; W: (kid: string, grown: string) => string; say: (text: string) => void; onChoose: (c: GameChallenge) => void; onBack: () => void; backLabel?: string;
}) {
  const [asking, setAsking] = useState(false);
  const ask = W("Ask my grown-up", "Ask someone to choose with me");
  useEffect(() => {
    say(asking ? "A grown-up chooses, for this time only. Easier start, or more of a challenge."
      : `${W("How do you want to start?", "How would you like to start?")} Easier start. More of a challenge. ${ask}.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read once each time the screen changes, not on every redraw
  }, [asking]);
  if (asking) return (
    <section className="card lab-choice">
      <div className="lab-title">{gameId && <img src={`/learning/${gameId}.webp`} alt="" width="96" height="96" />}<p className="eyebrow">{gameName}</p></div>
      <h1>{W("Your grown-up chooses", "Someone chooses with you")}</h1>
      <p className="lead">Choose for this time only. Settings stay as they are.</p>
      <div className="choices">
        <button className="choice" autoFocus onClick={() => onChoose("gentler")}><img src="/learning/life.webp" width="64" height="64" alt="" /><span className="lbl">Easier start</span></button>
        <button className="choice" onClick={() => onChoose("challenging")}><img src="/courtyard/modern.webp" width="96" height="64" alt="" /><span className="lbl">More of a challenge</span></button>
      </div>
      <div className="row"><button className="btn quiet" onClick={() => setAsking(false)}>Not now</button></div>
    </section>);
  return (
    <section className="card lab-choice">
      <div className="lab-title">{gameId && <img src={`/learning/${gameId}.webp`} alt="" width="96" height="96" />}<p className="eyebrow">{gameName}</p></div>
      <h1>{W("How do you want to start?", "How would you like to start?")}</h1>
      <div className="choices">
        <button className="choice" autoFocus onClick={() => onChoose("gentler")}><img src="/learning/life.webp" width="64" height="64" alt="" /><span className="lbl">Easier start</span></button>
        <button className="choice" onClick={() => onChoose("challenging")}><img src="/courtyard/modern.webp" width="96" height="64" alt="" /><span className="lbl">More of a challenge</span></button>
        <button className="choice" onClick={() => setAsking(true)}><img src="/learning/communication.webp" width="64" height="64" alt="" /><span className="lbl">{ask}</span></button>
      </div>
      <div className="row"><button className="btn quiet" onClick={onBack}>{backLabel ?? `Back to ${W("games", "activities")}`}</button></div>
    </section>);
}
