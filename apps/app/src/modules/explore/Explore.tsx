import { DOMAINS, domainById, type Area, type DomainId, type LearningDomain, type Source } from "@tl/content";
import type { Learner } from "@tl/data";
import type { ExploreLook } from "@tl/ui";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { LessonChoices } from "../learning";
import { DomainIcon, ExploreArt } from "./art";
import { domainContents } from "./logic";
import { lookFor, WORDS, type Words } from "./looks";
import "./explore.css";

// Explore: the four learning domains, and a page for each with its games and lessons. One set of screens for every look;
// the look only sets the class (styles), the decorative picture and the wording.
const cite = (s: Source) => ("draft" in s ? "draft" : `V0.5, section ${s.section}`);

/** The framework's wording for a domain, quoted with its sections. Opened from the domain's "i" button. */
function AboutDomain({ d, w, say, onClose }: { d: LearningDomain; w: Words; say: (t: string) => void; onClose: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  const close = () => {
    onClose();
    document.getElementById(`info-${d.id}`)?.focus();
  };
  const read = `${d.description.value} ${d.primaryFocus.value}.`;
  return (
    <section className="ex-about" aria-labelledby={`ex-about-${d.id}`}>
      <h2 id={`ex-about-${d.id}`} tabIndex={-1} ref={heading}>{w.about(d.shortLabel)}</h2>
      <p>{d.description.value} <span className="tl-muted">({cite(d.description.source)})</span></p>
      <p><b>{d.primaryFocus.value}.</b> <span className="tl-muted">({cite(d.primaryFocus.source)})</span></p>
      <ul>{d.purpose.value.map(p => <li key={p}>{p}</li>)}</ul>
      <p className="tl-muted">({cite(d.purpose.source)}) {w.source}</p>
      <div className="row"><button className="btn" onClick={() => say(read)}>{w.readAloud}</button><button className="btn quiet" onClick={close}>{w.close}</button></div>
    </section>);
}

/** A new Explore screen (the four domains, a domain page, or a domain page again after a game or lesson) starts at the
 *  top of the page, with focus on its heading, so keyboard and screen-reader users know the screen has changed, and the
 *  floating Talk board never sits over the heading or its "i" button. */
function useStartAtTop(heading: RefObject<HTMLHeadingElement | null>) {
  useEffect(() => {
    const page = document.scrollingElement ?? document.documentElement;
    page.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [heading]);
}

function InfoButton({ d, w, open, onClick }: { d: LearningDomain; w: Words; open: boolean; onClick: () => void }) {
  return <button type="button" className="tl-more-btn ex-info" id={`info-${d.id}`} aria-label={w.more(d.shortLabel)} aria-expanded={open} onClick={onClick}><span className="tl-more-i" aria-hidden="true">i</span></button>;
}

/** chosen: the learner's Explore look from My way ("auto" matches their age group). */
export function Explore({ chosen, cohort, say, onOpen, onHome }: { chosen: ExploreLook; cohort: Learner["cohort"]; say: (t: string) => void; onOpen: (d: DomainId) => void; onHome: () => void }) {
  const look = lookFor(chosen, cohort), w = WORDS[look], [about, setAbout] = useState<DomainId | null>(null);
  const top = useRef<HTMLHeadingElement>(null);
  useStartAtTop(top);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- read once when the screen opens
  useEffect(() => { say(`${w.title} ${w.prompt}`); }, []);
  const shown = about ? domainById(about) : null;
  return (
    <section className={`card ex ex-${look}`}>
      <ExploreArt look={look} />
      <h1 ref={top} tabIndex={-1}>{w.title}</h1>
      <p className="lead">{w.prompt}</p>
      <ul className="ex-domains">{DOMAINS.map(d => (
        <li key={d.id} className={`ex-domain ex-d${d.order}`}>
          <button className="ex-open" onClick={() => onOpen(d.id)}><DomainIcon id={d.id} /><span className="ex-label">{d.shortLabel}</span></button>
          <InfoButton d={d} w={w} open={about === d.id} onClick={() => setAbout(a => (a === d.id ? null : d.id))} />
        </li>))}</ul>
      {shown ? <AboutDomain key={shown.id} d={shown} w={w} say={say} onClose={() => setAbout(null)} /> : null}
      <div className="row"><button className="btn quiet" onClick={onHome}>{w.home}</button></div>
    </section>);
}

export function DomainPage({ learner, choices, domain, chosen, calm, say, onGame, onLesson, onDomain, onBack }: {
  learner: Learner; choices: LessonChoices; domain: DomainId; chosen: ExploreLook; calm: boolean; say: (t: string) => void;
  onGame: (id: string) => void; onLesson: (id: string) => void; onDomain: (d: DomainId) => void; onBack: () => void;
}) {
  const look = lookFor(chosen, learner.cohort), w = WORDS[look], d = domainById(domain), c = domainContents(learner, choices, domain);
  const [about, setAbout] = useState(false), [expanded, setExpanded] = useState<Set<Area>>(new Set());
  const per = calm ? 3 : 4; // a few lessons per subject at first, fewer in calm mode
  const top = useRef<HTMLHeadingElement>(null);
  useStartAtTop(top);
  // The parent gives each domain its own key, so opening another domain starts this page afresh.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- read once when the page opens
  useEffect(() => { say(d.shortLabel); }, []);
  const toggle = (a: Area) => setExpanded(s => { const n = new Set(s); if (n.has(a)) n.delete(a); else n.add(a); return n; });
  const tile = (id: string, title: string, sub: string, open: () => void) =>
    <li key={id}><button className="tile ex-tile" onClick={open}><span className="tile-t">{title}</span>{sub ? <span className="muted">{sub}</span> : null}</button></li>;
  return (
    <section className={`card ex ex-${look} ex-d${d.order}`}>
      <div className="ex-head">
        <DomainIcon id={d.id} />
        <h1 ref={top} tabIndex={-1}>{d.shortLabel}</h1>
        <InfoButton d={d} w={w} open={about} onClick={() => setAbout(a => !a)} />
      </div>
      {about ? <AboutDomain d={d} w={w} say={say} onClose={() => setAbout(false)} /> : null}
      {c.subjects.length >= 3 ? <nav aria-label={w.jump} className="ex-jump"><span className="tl-muted">{w.jump}:</span>
        <ul>{c.subjects.map(s => <li key={s.area}><a href={`#ex-s-${s.area}`}>{s.label}</a></li>)}</ul></nav> : null}

      <h2>{w.games}</h2>
      <ul className="grid ex-tiles">{c.games.map(g => tile(g.id, g.title, "", () => onGame(g.id)))}</ul>

      {c.subjects.length ? <>
        <h2>{w.lessons}</h2>
        {c.subjects.map(s => {
          const open = expanded.has(s.area), list = open ? s.lessons : s.lessons.slice(0, per);
          return (
            <section key={s.area} id={`ex-s-${s.area}`} className="ex-subject" aria-labelledby={`ex-h-${s.area}`}>
              <h3 id={`ex-h-${s.area}`}>{s.label}</h3>
              <ul className="grid ex-tiles">{list.map(l => tile(l.id, l.title, l.description, () => onLesson(l.id)))}</ul>
              {s.lessons.length > per ? <button className="btn small" aria-expanded={open} onClick={() => toggle(s.area)}>{open ? w.showFewer : w.showMore(s.lessons.length)}</button> : null}
            </section>);
        })}
      </> : null}
      {c.waiting.length ? <p className="lead" role="status">{w.waiting}</p> : c.subjects.length ? null : <p className="lead">{w.noLessons}</p>}

      {c.alsoUses.length ? <>
        <h2>{w.alsoUses}</h2>
        <ul className="grid ex-tiles">{c.alsoUses.map(a => tile(a.id, a.title, a.kind === "lesson" ? a.description : "", () => (a.kind === "game" ? onGame(a.id) : onLesson(a.id))))}</ul>
      </> : null}

      <h2>{w.others}</h2>
      <ul className="ex-others">{DOMAINS.filter(o => o.id !== domain).map(o => (
        <li key={o.id} className={`ex-domain ex-d${o.order}`}><button className="ex-open" onClick={() => onDomain(o.id)}><DomainIcon id={o.id} /><span className="ex-label">{o.shortLabel}</span></button></li>))}</ul>
      <div className="row"><button className="btn" onClick={onBack}>{w.back}</button></div>
    </section>);
}
