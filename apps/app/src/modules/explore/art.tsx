import type { DomainId } from "@tl/content";
import type { Look } from "./looks";

// The four domain icons, always shown with the domain's name (colour is never the only cue), and each look's
// decorative picture. Pictures are hidden from screen readers, sit behind the content, can't be focused, clicked,
// scanned or rested on, and are removed completely in calm mode (explore.css).
const OBJECT: Record<DomainId, string> = {
  "communication-expression": "communication",
  "logical-analytical": "logic",
  "inquiry-systems": "inquiry",
  "creativity-metacognition": "creative",
};
const PATHS: Record<DomainId, string> = {
  "communication-expression": "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z M9 12h.01 M13 12h.01 M17 12h.01",
  "logical-analytical": "M9 3h4v2.5a2 2 0 1 0 4 0V3h4v6h-2.5a2 2 0 1 0 0 4H21v8h-6v-2.5a2 2 0 1 0-4 0V21H3v-8h2.5a2 2 0 1 0 0-4H3V3h6z",
  "inquiry-systems": "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z M20 20l-4.8-4.8",
  "creativity-metacognition": "M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-2 0-.9-.8-1.4-.8-2.4 0-1 .9-1.6 1.9-1.6H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z M7.5 11h.01 M10 7h.01 M15 7.5h.01"
};
export function DomainIcon({ id }: { id: DomainId }) {
  return (
    <span className="ex-icon" aria-hidden="true">
      <img width="120" height="120" src={`/learning/${OBJECT[id]}.webp`} alt="" />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={PATHS[id]} /></svg>
    </span>);
}

export function ExploreArt({ look }: { look: Look }) {
  if (look === "mature") return null; // calm and understated: no decorative picture
  return (
    <div className="ex-art" aria-hidden="true">
      {look === "playful" ? <svg viewBox="0 0 400 120" preserveAspectRatio="none">
        <circle cx="350" cy="30" r="20" className="ex-art-sun" />
        <path d="M0 100 Q 100 60 200 90 T 400 80 V120 H0Z" className="ex-art-hill" />
      </svg> : null}
      {look === "adventure" ? <svg viewBox="0 0 400 120" preserveAspectRatio="none">
        <path d="M10 100 C 90 40, 170 120, 250 70 S 360 40, 390 60" className="ex-art-path" />
        <path d="M320 100 V60 M300 62 H350 L360 70 L350 78 H300Z" className="ex-art-sign" />
        <path d="M60 30 l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" className="ex-art-star" />
      </svg> : null}
      {look === "modern" ? <svg viewBox="0 0 400 120" preserveAspectRatio="none">
        <rect x="300" y="10" width="60" height="60" rx="12" className="ex-art-shape" transform="rotate(12 330 40)" />
        <circle cx="370" cy="95" r="16" className="ex-art-dot" />
      </svg> : null}
    </div>);
}
