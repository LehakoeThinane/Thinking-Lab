import type { SortQuestion } from "@tl/content";
import { useRef, useState, type PointerEvent } from "react";
import { sorting } from "../../locales/en";

interface Props {
  question: SortQuestion;
  places: (number | null)[];
  selected: number | null;
  select: (index: number) => void;
  place: (index: number, bin: number | null) => void;
  itemName: (text: string) => string;
}

interface Drag { pointer: number; index: number; x: number; y: number }

// A drag and a pair of button activations both make the same reversible placement.
export function SortBoard({ question, places, selected, select, place, itemName }: Props) {
  const start = useRef<Drag | null>(null);
  const bins = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const [drag, setDrag] = useState<{ index: number; x: number; y: number; target: number | null } | null>(null);
  function target(e: PointerEvent) {
    const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-bin-index]");
    return hit && bins.current?.contains(hit) ? Number(hit.dataset.binIndex) : null;
  }
  function down(e: PointerEvent<HTMLButtonElement>, index: number) {
    if (e.button !== 0 || !e.isPrimary) return;
    moved.current = false;
    start.current = { pointer: e.pointerId, index, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const origin = start.current;
    if (!origin || origin.pointer !== e.pointerId) return;
    const x = e.clientX - origin.x, y = e.clientY - origin.y;
    if (!moved.current && Math.hypot(x, y) < 8) return;
    moved.current = true;
    setDrag({ index: origin.index, x, y, target: target(e) });
  }
  function end(e: PointerEvent<HTMLButtonElement>) {
    const origin = start.current;
    if (!origin || origin.pointer !== e.pointerId) return;
    start.current = null;
    setDrag(null);
    if (e.type !== "pointerup" || !moved.current) return;
    const bin = target(e);
    if (bin !== null) place(origin.index, bin);
  }
  return <>
    <p className="muted">{sorting.instructions}</p>
    <div className="tray">{places.includes(null) ? question.items.map((t, i) => places[i] === null ?
      <button key={i} className="choice" aria-label={itemName(t)} aria-pressed={selected === i}
        style={{ touchAction: "none", userSelect: "none", ...(drag?.index === i ? {
          position: "relative", zIndex: 2, pointerEvents: "none", transition: "none", transform: `translate(${drag.x}px,${drag.y}px)`
        } : {}) }}
        onPointerDown={e => down(e, i)} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
        onClick={e => { if (!e.detail || !moved.current) select(i); }}>
        <span className="lbl">{t}</span>
      </button> : null) : <span className="muted">{sorting.complete}</span>}</div>
    <div className="bins" ref={bins}>{question.bins.map((b, bi) =>
      <div key={b} className="bin" data-bin-index={bi} style={drag?.target === bi ? { outline: "3px solid currentColor" } : undefined}>
        <button className="btn bin-head" disabled={selected === null} onClick={() => { if (selected !== null) place(selected, bi); }}>{b}</button>
        <div className="bin-items">{question.items.map((t, i) => places[i] === bi ?
          <button key={i} className="chip" style={{ fontSize: "0.95rem", padding: "0 10px" }}
            aria-label={sorting.undo(itemName(t), b)} onClick={() => place(i, null)}>{t}</button> : null)}</div>
      </div>)}</div>
  </>;
}
