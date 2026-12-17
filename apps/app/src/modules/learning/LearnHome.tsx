import { AREAS, curriculumShort, levelName, type Area } from "@tl/content";
import type { Learner } from "@tl/data";
import { useEffect, useRef, useState } from "react";
import { lessonsFor, type LessonChoices } from "./logic";
import "./learning.css";

interface LearnProps extends LessonChoices {
  learner: Learner;
  onPick: (unitId: string) => void;
  onBack: () => void;
  initialArea?: Area;
  onArea?: (area?: Area) => void;
}

/** The filter only narrows the list returned by the team's level and curriculum choices. */
export function LearnHome({ learner, levels, mathsSubject, curriculum, onPick, onBack, initialArea, onArea }: LearnProps) {
  const view = lessonsFor(learner, { levels, mathsSubject, curriculum });
  const [selected, setSelected] = useState(initialArea);
  const active = view.areas.find(a => a.area === selected);
  const shown = active ? [active] : view.areas;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    (document.scrollingElement ?? document.documentElement).scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, []);
  const filter = (area?: Area) => { setSelected(area); onArea?.(area); };
  return (
    <section className="card learn-home">
      <div className="tl-row">
        <p className="eyebrow">{view.level === null ? "Learn" : `Learn · ${levelName(view.level)}`}</p>
        <button className="btn quiet" onClick={onBack}>Back</button>
      </div>
      <h1 ref={heading} tabIndex={-1}>Choose a lesson</h1>
      {view.areas.length > 1 && <div role="group" aria-label="Filter by subject" className="subject-filter">
        <button aria-pressed={!active} onClick={() => filter()}>
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="2" y="2" width="8" height="8" rx="2" /><circle cx="18" cy="6" r="4" />
            <path d="M6 13 1.5 22h9Z" strokeLinejoin="round" /><rect x="14" y="14" width="8" height="8" rx="2" />
          </svg>
          All subjects
        </button>
        {view.areas.map(({ area }) => <button key={area} aria-pressed={active?.area === area} onClick={() => filter(area)}>
          <img width="96" height="96" src={`/learning/${area}.webp`} alt="" />
          {AREAS[area][0]}
        </button>)}
      </div>}
      <div aria-live="polite" className="tl-visually-hidden">{active ? AREAS[active.area][0] : "All subjects"}, {shown.reduce((n, a) => n + a.units.length, 0)} lessons</div>
      {shown.map(a => (
        <section key={a.area} className="tl-stack" aria-labelledby={`subject-${a.area}`}>
          <h2 id={`subject-${a.area}`}>{AREAS[a.area][0]}{a.level !== view.level ? <span className="tl-muted"> · {levelName(a.level)}</span> : null}</h2>
          {a.standIn ? <p className="tl-muted">{curriculumShort(view.curriculum)} lessons for this are on their way. Until then, these are the CAPS lessons for the same grade.</p> : null}
          <div className="grid">{a.units.map(u =>
            <button key={u.id} className="tile" onClick={() => onPick(u.id)}><span className="tile-t">{u.title}</span><span className="muted">{u.topic}</span></button>)}</div>
        </section>))}
      {!shown.length && !view.waiting.length && <p className="muted">No lessons at this level yet.</p>}
      {view.waiting.length ? <p className="lead" role="status">{view.areas.length
        ? "Some lessons are waiting until a level is chosen for them."
        : "Ask a grown-up to choose a level for you in Levels. You can go back and play a game in Thinking Lab while you wait."}</p> : null}
    </section>
  );
}
