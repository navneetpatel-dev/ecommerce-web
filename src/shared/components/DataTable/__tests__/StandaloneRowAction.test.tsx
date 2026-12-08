import { render, screen } from "@testing-library/react";
import { Images } from "lucide-react";
import { describe, expect, it } from "vitest";
import { RowActionButton } from "../RowActions/RowActionButton.component";

describe("RowActionButton outside a row menu", () => {
  it("uses the shared chip size without the caller styling it", () => {
    render(<RowActionButton icon={Images} label="Photos" />);
    const button = screen.getByRole("button", { name: "Photos" });
    expect(button).toHaveClass("h-8", "rounded-lg", "text-caption");
  });
});
