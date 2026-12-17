import { DEFAULT_PREFS } from "@tl/ui";
import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { signedLines, signFor } from "../../locales/sasl";
import { CaptionBar, useSay } from "./MyWay";

afterEach(() => signedLines.clear());

it("uses only bundled SASL filenames and exact caption matches", () => {
  for (const name of ["https://example.org/video.mp4", "../clip.mp4", "clip.mp4?x", "clip.js"]) {
    signedLines.set("Listen", name);
    expect(signFor("Listen")).toBeUndefined();
  }
  signedLines.set("Listen", "listen.mp4");
  expect(signFor("Listen")).toBe("/sasl/listen.mp4");
  expect(signFor("Listen again")).toBeUndefined();
});

it("offers signing independently of speech and preserves the words if the clip fails", () => {
  signedLines.set("Listen", "listen.mp4");
  const { result } = renderHook(() => useSay({ ...DEFAULT_PREFS, sign: true }));
  act(() => result.current.say("Listen"));
  const dismiss = vi.fn();
  render(<CaptionBar text={result.current.caption} video={result.current.video} dismiss={dismiss} />);
  const video = screen.getByLabelText("South African Sign Language");
  expect(video).toHaveAttribute("controls");
  expect(video).not.toHaveAttribute("autoplay");
  fireEvent.error(video);
  expect(screen.getByRole("status")).toHaveTextContent("Listen");
  fireEvent.click(screen.getByRole("button", { name: "Close signed caption" }));
  expect(dismiss).toHaveBeenCalledOnce();
  act(() => result.current.say("Unmatched"));
  expect(result.current.video).toBeUndefined();
  expect(result.current.caption).toBe("");
});
