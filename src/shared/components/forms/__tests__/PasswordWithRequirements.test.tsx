import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PasswordWithRequirements } from "../PasswordWithRequirements.component";

describe("PasswordWithRequirements", () => {
  it("opens on focus and removes checklist on blur outside", () => {
    render(
      <div>
        <PasswordWithRequirements value="Aa1">
          <input aria-label="Password" />
          <button type="button">Toggle visibility</button>
        </PasswordWithRequirements>
        <button type="button">Outside</button>
      </div>,
    );

    expect(
      screen.queryByRole("list", { name: "Password requirements" }),
    ).not.toBeInTheDocument();

    const input = screen.getByLabelText("Password");
    fireEvent.focus(input);
    expect(
      screen.getByRole("list", { name: "Password requirements" }),
    ).toBeInTheDocument();

    // Moving focus to the toggle button inside the wrapper keeps it open.
    const toggle = screen.getByRole("button", { name: "Toggle visibility" });
    fireEvent.blur(input, { relatedTarget: toggle });
    expect(
      screen.getByRole("list", { name: "Password requirements" }),
    ).toBeInTheDocument();

    // Moving focus outside the wrapper closes it.
    const outside = screen.getByRole("button", { name: "Outside" });
    fireEvent.blur(toggle, { relatedTarget: outside });
    expect(
      screen.queryByRole("list", { name: "Password requirements" }),
    ).not.toBeInTheDocument();
  });
});
