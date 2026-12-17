import { useEffect, useRef } from "react";
import { GAME_LIST, type GameId } from "./catalogue";
import type { LabRun } from "./kit";
import "./lab.css";

export function LabHome({ W, onPick, onBack }: { W: LabRun["W"]; onPick: (id: GameId) => void; onBack: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    (document.scrollingElement ?? document.documentElement).scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, []);
  return (
    <section className="card lab-home">
      <div className="lab-bar"><p className="eyebrow">Thinking Lab</p>
        <button className="btn quiet" onClick={onBack}>Back</button></div>
      <h1 ref={heading} tabIndex={-1}>{W("Choose a game", "Choose an activity")}</h1>
      <div className="lab-library">
        {GAME_LIST.map(g => (
          <button key={g.id} className="tile" onClick={() => onPick(g.id)} aria-label={`${g.name}. ${g.cat}. ${g.domain}`}>
            <img src={`/learning/${g.id}.webp`} alt="" width="144" height="144" />
            <span className="tile-t">{g.name}</span>
            <span className="muted">{g.cat}</span>
          </button>))}
      </div>
    </section>
  );
}
