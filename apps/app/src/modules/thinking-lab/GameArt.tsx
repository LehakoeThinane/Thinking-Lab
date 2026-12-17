/** Decorative artwork. The adjacent label always names the choice. */
export function Piece({ name }: { name: string }) {
  const src = name === "robot" ? "/learning/literal.webp" : name === "book" ? "/learning/story.webp" : `/learning/pieces/${name}.webp`;
  return <img className="game-piece" src={src} width="80" height="80" alt="" draggable={false} />;
}

// Little sprout portraits share the same silhouette, with a distinct expression for each feeling.
const mouths = {
  happy: "M19 36 Q27 48 35 36 Z", worried: "M21 41 Q24 36 27 39 T34 37",
  surprised: "M23 40a4 5 0 1 0 8 0 4 5 0 1 0-8 0", brave: "M21 40 Q28 43 34 37",
  sad: "M20 43 Q27 35 34 43", calm: "M21 38 Q27 43 33 38"
};
export type Feeling = keyof typeof mouths;
export function FeelingArt({ mood }: { mood: Feeling }) {
  const upset = mood === "sad" || mood === "worried";
  return <svg className="game-mark" aria-hidden="true" viewBox="0 0 54 54">
    <path fill="#4e946a" d="M27 15Q12 14 11 3Q25 2 27 12Q30 0 43 2Q40 15 27 15"/>
    <path fill="#d07a35" d="M5 31Q5 12 27 12T49 31Q49 52 27 52T5 31"/>
    <path fill="#f7bd68" d="M5 30Q5 12 27 12T49 30Q49 49 27 49T5 30"/>
    <g stroke="#422239" strokeWidth="2.3" fill="none" strokeLinecap="round">
      {mood === "calm" ? <path d="M13 29q4 5 8 0m12 0q4 5 8 0"/> :
        <g fill="#422239"><ellipse cx="17" cy="30" rx="1.6" ry="2.5"/><ellipse cx="37" cy="30" rx="1.6" ry="2.5"/></g>}
      <path d={upset ? "M13 25l8-4m12 0 8 4" : mood === "brave" ? "M13 21l8 4m12 0 8-4" : "M13 23q4-3 8 0m12 0q4-3 8 0"}/>
      <path d={mouths[mood]} fill={mood === "surprised" || mood === "happy" ? "#592638" : "none"}/>
    </g>
    {mood === "sad" && <path fill="#267caa" d="M14 33q-7 9 0 9t0-9"/>}
  </svg>;
}

export function Gauge({ level }: { level: number }) {
  return <svg className="game-mark" aria-hidden="true" viewBox="0 0 60 48">
    <path d="M6 36a24 24 0 0 1 48 0" stroke="var(--line)" strokeWidth="9" fill="none" strokeLinecap="round"/>
    <path d="M6 36a24 24 0 0 1 48 0" pathLength="100" strokeDasharray={`${level} 100`} stroke="var(--ok)" strokeWidth="9" fill="none" strokeLinecap="round"/>
    <path d="M26 36l4-20 4 20Z" transform={`rotate(${level * 1.8 - 90} 30 36)`} fill="currentColor"/>
    <circle cx="30" cy="36" r="5" fill="currentColor"/>
  </svg>;
}

export function Bolt({ mood }: { mood: "idle" | "oops" | "happy" }) {
  return <div className="lr-robot" aria-hidden="true">
    <Piece name={mood === "happy" ? "dance" : "robot"} />
    {mood === "oops" && <span className="bolt-question">?</span>}
  </div>;
}
