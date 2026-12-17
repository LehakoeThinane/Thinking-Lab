import { useState } from "react";
import "./courtyard.css";

const finds = [
  ["Pholo", "Hi, I’m Pholo. Can you find the purple arch?", "▲"],
  ["Hlompho", "I’m Hlompho. Look up in the tree!", "♥"],
  ["Tree", "A little bird is hiding in the leaves.", "🐦"],
  ["Arch", "You found the arch! Who’s sitting on the bench?", "✦"],
] as const;

export function Courtyard({ enter, adults }: { enter: () => void; adults: () => void }) {
  const [found, setFound] = useState<string[]>([]);
  const [hint, setHint] = useState("Tap a friend, the tree or the arch.");
  return <section className="yard-welcome" aria-labelledby="yard-title">
    <div className="yard-heading"><h1 id="yard-title">Come on in.</h1><p>Your way is a good way.</p></div>
    <div className="yard-actions">
      <button className="yard-enter" onClick={enter}>I'm a learner <span aria-hidden="true">→</span></button>
      <button onClick={adults}>Grown-ups: sign in</button>
    </div>
    <div className="yard-scene" role="group" aria-label="Find four surprises in the courtyard">
      {finds.map(([name, line, sticker]) => <button key={name} className={name.toLowerCase()}
        aria-label={name + (found.includes(name) ? ", found" : "")}
        onClick={() => {
          setFound(prev => prev.includes(name) ? prev : [...prev, name]);
          setHint(line);
        }}><span aria-hidden="true">{found.includes(name) ? sticker : "+"}</span></button>)}
    </div>
    <div className="yard-chat">
      <div role="status"><b>{found.length === finds.length ? "You found all four!" : "Courtyard hunt"}</b> · {found.length}/4
        <p>{hint}</p></div>
      {found.length === finds.length && <button onClick={() => { setFound([]); setHint("Where shall we look first?"); }}>Play again</button>}
    </div>
  </section>;
}
