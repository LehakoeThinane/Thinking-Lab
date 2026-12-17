import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DEMO_LEARNERS } from "@tl/data";
import { expect, it, vi } from "vitest";
import { LearnHome } from "./LearnHome";
import { lessonsFor } from "./logic";

it("filters real lessons by keyboard and restores the selected subject on return", async () => {
  const learner = DEMO_LEARNERS.find(l => l.cohort === "teen")!;
  const maths = lessonsFor(learner).areas.find(a => a.area === "maths")!;
  const user = userEvent.setup(), onPick = vi.fn(), onArea = vi.fn();
  const props = { learner, onPick, onArea, onBack: vi.fn() };
  const view = render(<LearnHome {...props} />);
  const group = screen.getByRole("group", { name: "Filter by subject" });
  within(group).getByRole("button", { name: "Maths" }).focus();
  await user.keyboard("{Enter}");
  expect(onArea).toHaveBeenCalledWith("maths");
  expect(screen.getAllByRole("region")).toHaveLength(1);
  await user.click(screen.getByText(maths.units[0]!.title));
  expect(onPick).toHaveBeenCalledWith(maths.units[0]!.id);
  view.unmount();
  render(<LearnHome {...props} initialArea="maths" />);
  expect(screen.getByRole("button", { name: "Maths" })).toHaveAttribute("aria-pressed", "true");
  await user.click(screen.getByRole("button", { name: "All subjects" }));
  expect(screen.getAllByRole("region")).toHaveLength(lessonsFor(learner).areas.length);
});
