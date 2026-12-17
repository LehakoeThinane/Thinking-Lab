import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Courtyard } from "./Courtyard";

it("lets keyboard users find all four surprises, replay, and enter independently", async () => {
  const user = userEvent.setup(), enter = vi.fn(), adults = vi.fn();
  render(<Courtyard enter={enter} adults={adults} />);
  const button = (name: string) => screen.getByRole("button", { name });
  for (const name of ["Pholo", "Pholo, found", "Hlompho", "Tree", "Arch"]) {
    button(name).focus();
    await user.keyboard("{Enter}");
  }
  expect(screen.getByRole("status")).toHaveTextContent("4/4");
  await user.click(button("Play again"));
  expect(screen.getByRole("status")).toHaveTextContent("0/4");
  expect(enter).not.toHaveBeenCalled();
  expect(adults).not.toHaveBeenCalled();
  await user.click(button("I'm a learner"));
  await user.click(button("Grown-ups: sign in"));
  expect(enter).toHaveBeenCalledOnce();
  expect(adults).toHaveBeenCalledOnce();
});
