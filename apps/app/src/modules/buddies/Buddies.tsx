import { SymbolIcon } from "@tl/ui";
import { speak } from "@tl/voice";
import { useEffect, useRef, useState } from "react";
import { BUDDY, CHAT, GUIDE, POINT, REACT, type BuddyEvent, type Cohort, type Place, type Target } from "./lines";
import "./buddies.css";

// Still companions follow actual age, even when a different presentation is selected.
const pholo = (age: Cohort = "adult") => `/companions/pholo-${age}.webp`;

type Open = null | { who: "pholo"; more: boolean } | { who: "hlompho"; said: string; offer?: "stuck" };
type Bubble = null | { who: "pholo" | "hlompho"; text: string };
/** The part of the page a target names, outside Pholo and Hlompho themselves; the page heading if there's no match. */
function find(t: Target | undefined): HTMLElement | null {
  const all = t ? [...document.querySelectorAll<HTMLElement>(t.sel)].filter(e => !e.closest(".buddies") && (!t.text || t.text.test((e.textContent ?? "").trim()))) : [];
  const first = all[0], last = all[all.length - 1];
  if (!first || !last) return document.querySelector<HTMLElement>("main h1");
  if (!t?.group || first === last) return first;
  let box: HTMLElement | null = first.parentElement; // the smallest area holding the first and last match
  while (box && !box.contains(last)) box = box.parentElement;
  return box && box.tagName !== "MAIN" ? box : first;
}

export function Buddies({ place, cohort, calm, say, onHelp, onBreak, event }: {
  place: Place;
  /** The learner's age group; without one (adults), only Pholo appears. */
  cohort?: Cohort;
  calm?: boolean;
  /** The app's own read-aloud and captions, so lines also follow My way. */
  say?: (t: string) => void;
  onHelp?: () => void;
  onBreak?: () => void;
  /** Something that just happened, for them to react to; `n` changes each time. */
  event?: { kind: BuddyEvent; n: number };
}) {
  const [open, setOpen] = useState<Open>(null), [bubble, setBubble] = useState<Bubble>(null);
  const pholoBtn = useRef<HTMLButtonElement>(null), hlomphoBtn = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null), spot = useRef<HTMLElement | null>(null);
  const buddy = cohort ? BUDDY[place] : undefined, guide = GUIDE[place];
  const unspot = () => { spot.current?.classList.remove("buddy-spot"); spot.current = null; };

  const point = (target?: Target) => {
    unspot();
    const el = find(target);
    if (!el) return;
    el.scrollIntoView?.({ block: "nearest", behavior: "instant" });
    el.classList.add("buddy-spot");
    spot.current = el;
  };

  const [at, setAt] = useState<Place | null>(null);
  if (at !== place) {
    setAt(place); setOpen(null); setBubble(null);
  }
  useEffect(() => { unspot(); }, [place]);
  // Something happened: the one it suits reacts, unless a chat is open or the learner wants things calm. Only what
  // happens while they're on screen counts, not something from before they appeared.
  const [seen, setSeen] = useState(event?.n);
  if (event && event.n !== seen) {
    setSeen(event.n);
    if (!calm && !open) {
      const r = REACT[event.kind], who = r.who === "hlompho" && !cohort ? "pholo" : r.who;
      setBubble({ who, text: r.say[cohort ?? "adult"] });
    }
  }
  // A message bubble goes away by itself after a few seconds.
  useEffect(() => {
    if (!bubble) return;
    const t = setTimeout(() => setBubble(null), 6000);
    return () => clearTimeout(t);
  }, [bubble]);
  useEffect(() => { if (open) panel.current?.querySelector<HTMLElement>("h2")?.focus(); }, [open]);
  useEffect(() => () => unspot(), []);

  const close = () => { const who = open?.who; setOpen(null); unspot(); (who === "hlompho" ? hlomphoBtn : pholoBtn).current?.focus(); };
  const read = (t: string) => { say?.(t); void speak(t, "en-ZA", 0.95); };
  const show = (o: Open) => {
    setBubble(null); setOpen(o);
    if (o?.who === "pholo") point(o.more ? POINT[place]?.more ?? POINT[place]?.say : POINT[place]?.say);
    else unspot();
  };
  const text = open?.who === "pholo" ? (open.more ? `${guide.say} ${guide.more}` : guide.say) : open?.who === "hlompho" ? open.said : "";

  const inside = (kind: "pholo" | "hlompho", label: string) => <>
    <span className="buddy-body">
      {kind === "pholo" ? <img src={pholo(cohort)} alt="" /> : <>
        <img src={`/companions/hlompho-${cohort}-body.webp`} alt="" />
        {cohort === "child" || cohort === "early" ? <img className="buddy-hand" src={`/companions/hlompho-${cohort}-hand-a.webp`} alt="" /> : null}
      </>}
    </span>
    <span className="buddy-label">{label}</span>
  </>;

  const panelFor = (who: "pholo" | "hlompho") => open?.who !== who ? null : (
    <div ref={panel} className={`buddy-panel ${who}`} role="group" aria-labelledby="buddyName">
      <div className="buddy-head">
        <img src={who === "pholo" ? pholo(cohort) : `/companions/hlompho-${cohort}.webp`} alt="" />
        <h2 id="buddyName" tabIndex={-1}>{who === "pholo" ? "Pholo" : "Hlompho"}</h2>
        <button className="buddy-x" aria-label="Close" onClick={close}>×</button>
      </div>
      <p className="buddy-says" aria-live="polite">{text}</p>
      <div className="buddy-replies">
        <button className="buddy-chip" onClick={() => read(text)}><SymbolIcon name="audio" />Read it to me</button>
        {open.who === "pholo" ? <>
          {!open.more ? <button className="buddy-chip" onClick={() => show({ who: "pholo", more: true })}>Tell me more</button> : null}
          {buddy ? <button className="buddy-chip" onClick={() => show({ who: "hlompho", said: buddy.hi[cohort!] })}>Talk to Hlompho</button> : null}
        </> : <>
          <button className="buddy-chip" onClick={() => show({ who: "hlompho", said: buddy?.tip[cohort!] ?? CHAT.bored.answer[cohort!] })}>What should I try?</button>
          <button className="buddy-chip" onClick={() => show({ who: "hlompho", said: CHAT.stuck.answer[cohort!], offer: "stuck" })}>{CHAT.stuck.ask}</button>
          <button className="buddy-chip" onClick={() => { show({ who: "hlompho", said: CHAT.proud.answer[cohort!] }); }}>{CHAT.proud.ask}</button>
          {open.offer === "stuck" && onBreak ? <button className="buddy-chip go" onClick={() => { setOpen(null); onBreak(); }}><SymbolIcon name="leaf" />Take a break</button> : null}
          {open.offer === "stuck" && onHelp ? <button className="buddy-chip go" onClick={() => { setOpen(null); onHelp(); }}><SymbolIcon name="team" />I need help</button> : null}
          <button className="buddy-chip" onClick={() => show({ who: "pholo", more: false })}>Ask Pholo</button>
        </>}
      </div>
    </div>
  );
  const bubbleFor = (who: "pholo" | "hlompho") => open || bubble?.who !== who ? null : (
    <p className={`buddy-peek ${who}`} aria-live="polite"><span>{bubble.text}</span>
      <button className="buddy-x" aria-label={`Hide ${who === "pholo" ? "Pholo" : "Hlompho"}'s message`} onClick={() => setBubble(null)}>×</button></p>
  );

  return (
    <aside className="buddies" aria-label="Pholo and Hlompho"
      onKeyDown={e => { if (e.key === "Escape" && open) close(); }}>
      <div className="buddy-corner left">
        {panelFor("pholo")}{bubbleFor("pholo")}
        <button ref={pholoBtn} className="buddy-fig pholo" aria-expanded={open?.who === "pholo"} onClick={() => (open?.who === "pholo" ? close() : show({ who: "pholo", more: false }))}>
          {inside("pholo", "Pholo: what's this page?")}</button>
      </div>
      {buddy ? <div className="buddy-corner right">
        {panelFor("hlompho")}{bubbleFor("hlompho")}
        <button ref={hlomphoBtn} className="buddy-fig hlompho" aria-expanded={open?.who === "hlompho"} onClick={() => (open?.who === "hlompho" ? close() : show({ who: "hlompho", said: buddy.hi[cohort!] }))}>
          {inside("hlompho", "Talk to Hlompho")}</button>
      </div> : null}
    </aside>
  );
}
