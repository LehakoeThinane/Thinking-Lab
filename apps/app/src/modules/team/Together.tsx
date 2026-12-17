import { Button, Card } from "@tl/ui";
import { useState } from "react";
import { together as words } from "../../locales/en";
import { GAMES, HOME_IDEA, type GameId } from "../thinking-lab";
import { MOVES } from "../wellbeing";

type Concern = keyof typeof words.concerns;
const pairs: Record<Concern, [string, GameId][]> = {
  transitions: [["walk", "story"], ["stretch", "rule"]],
  focus: [["roll", "describe"], ["walk", "rule"]],
  feelings: [["shake", "story"], ["roll", "describe"]],
  screens: [["stretch", "describe"], ["walk", "veld"]]
};

// The same local calendar day always gives the same pairing, including across daylight saving changes.
export function dailyPair(concern: Concern, date: Date) {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  const choices = pairs[concern];
  const [movement, game] = choices[day % choices.length]!;
  const [picture, title, prompt] = MOVES.find(([id]) => id === movement)!;
  return { picture, title, prompt, game: GAMES[game].name, activity: HOME_IDEA[game] };
}

export function Together() {
  const [concern, choose] = useState<Concern | null>(null);
  const [side, show] = useState<"move" | "activity" | "done">("move");
  const card = concern && dailyPair(concern, new Date());
  return <div className="tl-stack">
    <h2>{words.title}</h2>
    <p className="tl-muted">{words.review}</p>
    <fieldset className="tl-stack">
      <legend>{words.choose}</legend>
      <div className="tl-row">{(Object.keys(pairs) as Concern[]).map(key =>
        <Button key={key} aria-pressed={key === concern} variant={key === concern ? "primary" : "quiet"}
          onClick={() => { choose(key); show("move"); }}>{words.concerns[key]}</Button>)}</div>
    </fieldset>
    {card && <Card>
      <div aria-live="polite" aria-atomic="true">
        {side === "move" ? <>
          <p>{words.move}</p>
          <img src={`/wellbeing/${card.picture}.webp`} alt="" width="108" height="108" />
          <h3>{card.title}</h3><p>{card.prompt}</p><p>{words.choice}</p>
        </> : side === "activity" ? <>
          <p>{words.activity}</p><h3>{card.game}</h3><p>{card.activity}</p>
        </> : <p>{words.done}</p>}
      </div>
      <div className="tl-row">
        <Button variant="primary" onClick={() => show(side === "move" ? "activity" : "move")}>
          {side === "move" ? words.flip : side === "activity" ? words.back : words.again}
        </Button>
        {side !== "done" && <Button variant="quiet" onClick={() => show("done")}>{words.finish}</Button>}
      </div>
    </Card>}
  </div>;
}
