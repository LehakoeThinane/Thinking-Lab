import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Piece, FeelingArt, Gauge } from "./GameArt";
import { LITERAL_TASKS } from "./games/literal/logic";
import { SW_FEEL, SW_PROBLEMS, SW_WHO } from "./games/story/logic";
import { HS_CONF } from "./games/sure/logic";

describe("Thinking Lab illustrations", () => {
  it("gives every robot instruction and story choice a local illustration", () => {
    const names = [
      ...Object.values(LITERAL_TASKS).flatMap(tasks => tasks.flatMap(t => t.cards.map(c => c.id))),
      ...SW_WHO.map(w => w[2]), "friend", "book",
      ...Object.values(SW_PROBLEMS).flatMap(p => [p.pic, ...p.steps.flat().map(event => event[0])]),
      "rain", "grass", "buck", "cheetah", "river", "garden"
    ];
    const { container } = render(<>{names.map((name, i) => <Piece key={i} name={name} />)}</>);
    const images = [...container.querySelectorAll("img")];
    expect(images).toHaveLength(names.length);
    expect(new Set(images.map(img => img.src)).size).toBe(74);
    for (const image of images) {
      expect(image.getAttribute("src")).toMatch(/^\/learning\/(pieces\/[a-z]+|literal|story)\.webp$/);
      expect(image).toHaveAttribute("alt", "");
    }
  });
  it("distinguishes the six feelings and three confidence settings without relying on colour", () => {
    const { container } = render(<>
      {SW_FEEL.map(m => <FeelingArt key={m} mood={m} />)}
      {HS_CONF.map(([id, level]) => <Gauge key={id} level={level} />)}
    </>);
    expect(new Set([...container.querySelectorAll("svg")].map(s => s.innerHTML)).size).toBe(9);
  });
});
