import { SymbolIcon, Button, Card } from "@tl/ui";
import { useState } from "react";
import { assentText } from "../privacy";

/** CR-2: the learner says yes or no before their first session. Pictures for ages 3 to 6, plain words from 7 up.
 *  "No" is accepted kindly and the learner is not taken any further. */
export function Assent({ picture, say, onAnswer, onDone }: { picture: boolean; say: (t: string) => void; onAnswer: (yes: boolean) => void; onDone: () => void }) {
  const [saidNo, setSaidNo] = useState(false);
  const answer = (yes: boolean) => { if (!yes) { setSaidNo(true); say(assentText.noThanks); } onAnswer(yes); };
  if (saidNo) return (
    <Card as="section">
      <h1>{assentText.noThanks}</h1>
      <div className="tl-row"><Button variant="primary" onClick={onDone}>I'm done</Button></div>
    </Card>);
  if (picture) {
    const t = assentText.picture;
    return (
      <Card as="section">
        <h1>{t.question} <Button small variant="quiet" aria-label="Hear it again" onClick={() => say(t.question)}><SymbolIcon name="audio" /></Button></h1>
        <div className="choices" role="group" aria-label={t.question}>
          <button className="choice" onClick={() => answer(true)}><SymbolIcon name="yes" /><span className="lbl">{t.yes}</span></button>
          <button className="choice" onClick={() => answer(false)}><SymbolIcon name="no" /><span className="lbl">{t.no}</span></button>
        </div>
      </Card>);
  }
  const t = assentText.words;
  return (
    <Card as="section">
      <h1>{t.question}</h1>
      <p>{t.explain}</p>
      <div className="tl-row"><Button variant="primary" onClick={() => answer(true)}>{t.yes}</Button><Button onClick={() => answer(false)}>{t.no}</Button></div>
    </Card>);
}

/** CR-1: the family withdrew consent, so the learner's space is closed. "I feel unsafe" still works from here. */
export function Paused({ onDone }: { onDone: () => void }) {
  return (
    <Card as="section">
      <h1>{assentText.paused}</h1>
      <div className="tl-row"><Button variant="primary" onClick={onDone}>I'm done</Button></div>
    </Card>);
}
