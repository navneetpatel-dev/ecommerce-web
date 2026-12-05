import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PasswordRequirementsHint } from "../PasswordRequirementsHint.component";

describe("PasswordRequirementsHint", () => {
  it("shows neutral checklist when empty, red for unmet, and green for met", () => {
    const { rerender } = render(<PasswordRequirementsHint value="" />);
    expect(screen.getByText("At least 8 characters").closest("li")).toHaveClass(
      "text-ink-muted",
    );
    expect(screen.queryByText(/72 UTF-8 bytes/i)).not.toBeInTheDocument();

    rerender(<PasswordRequirementsHint value="short" />);
    expect(screen.getByText("At least 8 characters").closest("li")).toHaveClass(
      "text-danger",
    );
    expect(
      screen.getByText("One lowercase letter (a–z)").closest("li"),
    ).toHaveClass("text-success");
    expect(
      screen.getByText("One uppercase letter (A–Z)").closest("li"),
    ).toHaveClass("text-danger");

    rerender(<PasswordRequirementsHint value="ValidPass1!" />);
    expect(screen.getByText("Strong password")).toBeInTheDocument();
    expect(screen.getByText("At least 8 characters").closest("li")).toHaveClass(
      "text-success",
    );
    expect(
      screen.getByText("One uppercase letter (A–Z)").closest("li"),
    ).toHaveClass("text-success");
    expect(screen.getByText("One number (0–9)").closest("li")).toHaveClass(
      "text-success",
    );
    expect(
      screen.getByText("One special character (!@#$...)").closest("li"),
    ).toHaveClass("text-success");
  });
});
