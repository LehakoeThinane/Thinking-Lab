import { practice, paths, reflections, invitation } from "../../locales/en";
import { useEffect, useState, type ReactNode } from "react";
import { domainById, lessonSummary } from "@tl/content";
import type { Attempt, Learner, LearnerSettings, LearnerSpace } from "@tl/data";
import { Button, type ExploreLook } from "@tl/ui";
import { lessonsFor } from "../learning";
import { GAME_LIST, type GameId } from "../thinking-lab";

type Look = Exclude<ExploreLook, "auto">;
type Visit = Pick<Attempt, "activityId" | "occurredAt">;

interface Props {
  learner: Learner; settings: LearnerSettings; lesson: (id: string) => void; game: (id: GameId) => void;
  space: Pick<LearnerSpace, "history">; look: Look; plan?: ReactNode;
  ratings: Record<string, string>; rate: (id: string, response: string) => void;
}

// Order eligible activities by least recent use, keeping catalogue order for unseen activities.
// Several responses from one session have the same activity ID. Never count them as separate visits.
function leastRecent<T extends { id: string }>(items: readonly T[], seen: Map<string, string>) {
  return [...items].sort((a, b) => (seen.get(a.id) ?? "").localeCompare(seen.get(b.id) ?? ""));
}

export default function NextStep({ learner, settings, lesson, game, space, look, plan, ratings, rate }: Props) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(look === "playful" ? 1 : 3);
  const [visits, setVisits] = useState<Visit[] | null>();
  useEffect(() => {
    let current = true;
    void space.history().then(rows => {
      if (current) setVisits(rows.map(({ activityId, occurredAt }) => ({ activityId, occurredAt })));
    }, () => { if (current) setVisits(null); });
    return () => { current = false; };
  }, [space]);

  const seen = new Map<string, string>();
  for (const { activityId, occurredAt } of visits ?? []) {
    if (occurredAt > (seen.get(activityId) ?? "")) seen.set(activityId, occurredAt);
  }
  const units = leastRecent(lessonsFor(learner, settings).areas.flatMap(area => area.units), seen);
  const unit = units.length ? units[index % units.length] : undefined;
  const domain = unit && lessonSummary(unit).primaryDomain;
  const games = leastRecent(GAME_LIST, seen);
  const matches = games.filter(g => !domain || g.domainId === domain);
  const linked = matches[matches.length ? index % matches.length : 0];
  const recent = [
    ...units.filter(u => seen.has(u.id)).map(u => ({
      id: u.id, title: u.title, skill: lessonSummary(u).primaryDomain, start: () => lesson(u.id)
    })),
    ...games.filter(g => seen.has(g.id)).map(g => ({
      id: g.id, title: g.name, skill: g.domainId, start: () => game(g.id)
    })),
  ].sort((a, b) => seen.get(b.id)!.localeCompare(seen.get(a.id)!));
  const first = linked ?? games[0];
  const [title, action] = paths[look];
  return (
    <section className="path-hero" aria-label={title}>
      <button className="path-art" aria-expanded={open} aria-controls="practice-path" onClick={() => setOpen(!open)}>
        <img src={`/courtyard/${look}.webp`} width="768" height="512" alt="" />
        <span>{title} <span aria-hidden="true">{open ? "−" : "+"}</span></span>
        <small>{open ? practice.close : action}{recent.length ? ` · ${recent.length}` : ""}</small>
      </button>
      <section id="practice-path" hidden={!open} className="practice-path" aria-label={practice.recent}>
        <h2>{look === "playful" ? practice.tried : practice.recent}</h2>
        {visits === undefined ? <p>{practice.loading}</p> : visits === null ? <p>{practice.unavailable}</p>
          : !recent.length ? <>
            <p>{plan ? practice.plan : invitation[look]}</p>
            {first && !plan && <Button onClick={() => game(first.id)}>{practice.start(first.name)}</Button>}
          </> : <>
            <p>{practice.reflection}</p>
            {recent.slice(0, limit).map(item => <article key={item.id}>
              {(look === "mature" || look === "modern") && <p className="tl-muted">{domainById(item.skill).shortLabel} · {seen.get(item.id)?.slice(0, 10)}</p>}
              <div className="tl-row"><h3>{item.title}</h3><Button onClick={item.start}>{practice.replay}<span className="tl-visually-hidden"> · {item.title}</span></Button></div>
              <div className="tl-row" role="group" aria-label={practice.feeling(item.title)}>
                {reflections.map(r => <Button key={r} aria-pressed={ratings[item.id] === r} onClick={() => rate(item.id, ratings[item.id] === r ? "" : r)}>{r}</Button>)}
              </div>
            </article>)}
            {limit < recent.length && <Button onClick={() => setLimit(n => n + 3)}>{practice.more}</Button>}
          </>}
      </section>
      <div className="next-step">
        {plan ?? (visits === undefined ? <p role="status">{practice.finding}</p> : <>
          <h2>{practice.next}</h2>
          <div className="step-pair" aria-live="polite">
            {unit && <Button variant="primary" onClick={() => lesson(unit.id)}><span>{practice.learn}</span>{unit.title}</Button>}
            {linked && <Button variant={unit ? undefined : "primary"} onClick={() => game(linked.id)}><span>{unit ? practice.lab : practice.game}</span>{linked.name}</Button>}
          </div>
          <Button variant="quiet" onClick={() => setIndex(i => i + 1)}>{practice.choose}</Button>
        </>)}
      </div>
    </section>
  );
}
