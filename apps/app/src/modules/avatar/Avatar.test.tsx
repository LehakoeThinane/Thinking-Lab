import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { AvatarBuilder } from "./Avatar";

it("keeps the typed nickname while undoing edits across sections and only saves on request", async () => {
  const user = userEvent.setup(), save = vi.fn();
  const click = (name: string) => user.click(screen.getByRole("button", { name }));
  render(<AvatarBuilder older={false} onSave={save} onBack={vi.fn()} say={vi.fn()} />);
  await click("Face");
  await click("Big smile");
  await click("Character");
  await click("Robot");
  expect(screen.queryByRole("button", { name: "Face" })).toBeNull();
  const input = screen.getByLabelText("Name for your character");
  await user.clear(input);
  await user.type(input, "Nova");
  await click("Undo");
  expect(input).toHaveValue("Nova");
  await click("Face");
  expect(screen.getByRole("button", { name: "Big smile" })).toHaveAttribute("aria-pressed", "true");
  expect(save).not.toHaveBeenCalled();
  await click("I like it");
  expect(save).toHaveBeenCalledWith(expect.objectContaining({ name: "Nova", base: "person", mouth: "grin" }));
});
