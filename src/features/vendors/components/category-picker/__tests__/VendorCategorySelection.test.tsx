import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { VendorCategorySelection } from "../VendorCategorySelection.component";

const makeItems = (count: number) =>
  Array.from({ length: count }, (_, idx) => ({
    id: `cat-${idx + 1}`,
    loading: false,
    failed: false,
    item: {
      id: `cat-${idx + 1}`,
      name: `Category ${idx + 1}`,
      path: `Root > Category ${idx + 1}`,
      imageUrl: null,
      childrenCount: 0,
      depth: 1,
      gstPercentage: 18,
      priceBandThreshold: null,
      gstPercentageAbove: null,
    },
  }));

describe("VendorCategorySelection overflow modal", () => {
  it("shows up to 4 selected categories inline and opens a modal for all when > 4", () => {
    const remove = vi.fn();
    render(<VendorCategorySelection items={makeItems(6)} remove={remove} />);

    expect(screen.getByText("Category 1")).toBeInTheDocument();
    expect(screen.getByText("Category 4")).toBeInTheDocument();
    expect(screen.queryByText("Category 5")).not.toBeInTheDocument();

    const viewAllBtn = screen.getByRole("button", { name: /view all \(6\)/i });
    fireEvent.click(viewAllBtn);

    expect(
      screen.getByRole("dialog", {
        name: /selected selling categories \(6\)/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Category 5")).toBeInTheDocument();
    expect(screen.getByText("Category 6")).toBeInTheDocument();
  });
});
