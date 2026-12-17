import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { dailyPair, Together } from "./Together";

it.each(["focus", "transitions", "feelings", "screens"] as const)("keeps %s stable until the next local day", concern => {
  const first = dailyPair(concern, new Date(2026, 11, 31, 0, 1));
  expect(first).toEqual(dailyPair(concern, new Date(2026, 11, 31, 23, 59)));
  expect(first).not.toEqual(dailyPair(concern, new Date(2027, 0, 1)));
  expect(first.prompt).toBeTruthy();
  expect(first.activity).toBeTruthy();
});

it("supports skipping a movement, finishing and returning without storing the concern", async () => {
  const user = userEvent.setup();
  const before = localStorage.length;
  render(<Together />);
  await user.click(screen.getByRole("button", { name: "Big feelings" }));
  const title = screen.getByRole("heading", { level: 3 }).textContent;
  await user.click(screen.getByRole("button", { name: "Show the home activity" }));
  expect(screen.getByText("An activity away from the screen")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Finish for now" }));
  await user.click(screen.getByRole("button", { name: "Return to today’s card" }));
  expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(title);
  expect(localStorage.length).toBe(before);
});
