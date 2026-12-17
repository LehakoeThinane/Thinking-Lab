import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Buddies } from "./Buddies";

for (const cohort of ["early", "child", "teen", "adult"] as const) {
  it(`keeps both companions still and interactive for the ${cohort} band`, async () => {
    const user = userEvent.setup();
    const { container } = render(<Buddies place="home" cohort={cohort} />);
    const guide = screen.getByRole("button", { name: /what's this page/i });
    const friend = screen.getByRole("button", { name: "Talk to Hlompho" });
    expect(guide.querySelector("img")).toHaveAttribute("src", `/companions/pholo-${cohort}.webp`);
    expect(friend.querySelector("img")).toHaveAttribute("src", `/companions/hlompho-${cohort}-body.webp`);
    await user.click(guide);
    await user.click(screen.getByRole("button", { name: "Tell me more" }));
    await user.keyboard("{Escape}");
    expect(guide).toHaveFocus();
    await user.click(friend);
    await user.click(screen.getByRole("button", { name: "What should I try?" }));
    expect(container.querySelector("[data-move]")).toBeNull();
  });
}
