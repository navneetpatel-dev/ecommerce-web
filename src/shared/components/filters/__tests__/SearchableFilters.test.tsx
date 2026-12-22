import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { SearchableFilters } from "../SearchableFilters.component";

it("keeps search and filter callbacks separate for adjacent workspaces", () => {
  const platform = vi.fn(),
    shop = vi.fn(),
    reset = vi.fn();
  render(
    <>
      <SearchableFilters
        id="platform"
        search=""
        placeholder="Platform orders"
        onSearchChange={platform}
        onClear={reset}
        activeFilterCount={0}
      >
        <span>Platform filters</span>
      </SearchableFilters>
      <SearchableFilters
        id="shop"
        search=""
        placeholder="Shop orders"
        onSearchChange={shop}
        onClear={reset}
        activeFilterCount={1}
      >
        <span>Shop filters</span>
      </SearchableFilters>
    </>,
  );
  fireEvent.change(screen.getByPlaceholderText("Shop orders"), {
    target: { value: "SKU-1" },
  });
  expect(shop).toHaveBeenCalledWith("SKU-1");
  expect(platform).not.toHaveBeenCalled();
  expect(reset).not.toHaveBeenCalled();
});
