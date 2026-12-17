import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BatteryCheck, BreakScreen, Feelings, TalkBoard } from "./Wellbeing";

describe("battery check-in", () => {
  it("carries on when energy is good", async () => {
    const user = userEvent.setup(), onDone = vi.fn();
    render(<BatteryCheck say={() => {}} onDone={onDone} />);
    await user.click(screen.getByRole("button", { name: "Full" }));
    expect(onDone).toHaveBeenCalledWith("go");
  });
  it("offers a break or a short lesson when energy is low", async () => {
    const user = userEvent.setup(), onDone = vi.fn();
    render(<BatteryCheck say={() => {}} onDone={onDone} />);
    await user.click(screen.getByRole("button", { name: "Low" }));
    expect(screen.getByText("Low energy is okay. Would you like a break first?")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Do a short lesson" }));
    expect(onDone).toHaveBeenCalledWith("short");
  });
});

const button = (name: string | RegExp) => screen.getByRole("button", { name });

it("allows changing a feeling without passing the choice to the session", async () => {
  const user = userEvent.setup(), done = vi.fn();
  render(<Feelings older={false} say={vi.fn()} onDone={done} />);
  await user.click(button("Tired"));
  await user.click(button("Change my choice"));
  expect(button("Tired")).toHaveFocus();
  expect(done).not.toHaveBeenCalled();
  await user.click(button("Worried"));
  await user.click(button("Help from a grown-up"));
  expect(done).toHaveBeenCalledWith("help");
});

it("keeps the breathing pace under learner control and restores the movement choice", async () => {
  const user = userEvent.setup(), say = vi.fn(), ready = vi.fn();
  render(<BreakScreen onReady={ready} say={say} />);
  await user.click(button(/Breathe in slowly/));
  expect(say).toHaveBeenLastCalledWith("Breathe out slowly.");
  await user.click(button("Slow walk"));
  expect(screen.getByRole("status")).toHaveTextContent("Walk slowly");
  await user.click(button("Choose another movement"));
  expect(button("Slow walk")).toHaveFocus();
  expect(ready).not.toHaveBeenCalled();
  await user.click(button("I'm ready"));
  expect(ready).toHaveBeenCalledOnce();
});

it("repeats a message without opening the safety flow and keeps help direct", async () => {
  const user = userEvent.setup(), say = vi.fn(), unsafe = vi.fn();
  render(<TalkBoard say={say} onClose={vi.fn()} onUnsafe={unsafe} />);
  expect(button("Close")).toHaveFocus();
  expect(button("Say again")).toBeDisabled();
  await user.click(button("Stop, please"));
  await user.click(button("Say again"));
  expect(say.mock.calls).toEqual([["Stop, please"], ["Stop, please"]]);
  expect(unsafe).not.toHaveBeenCalled();
  await user.click(button("I feel unsafe"));
  expect(unsafe).toHaveBeenCalledOnce();
});
