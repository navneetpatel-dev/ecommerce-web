import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { CategoryOptionData } from "@/features/products";
import { LABELS } from "@/shared/constants/labels";
import { ReportCategorySelect } from "../components/filters/ReportCategorySelect.component";

const category = { id: "cookware", name: "Cookware" } as CategoryOptionData;

vi.mock("@/features/products", () => ({
  CategoryPickerSelect: ({
    onSelect,
    onClear,
    noneLabel,
  }: {
    onSelect: (value: CategoryOptionData) => void;
    onClear: () => void;
    noneLabel: string;
  }) => (
    <>
      <button onClick={() => onSelect(category)}>Cookware</button>
      <button onClick={onClear}>{noneLabel}</button>
    </>
  ),
}));

describe("the report category picker", () => {
  it("passes the selected category and clears to all categories", async () => {
    const onChange = vi.fn();
    render(<ReportCategorySelect value={null} onChange={onChange} />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Cookware" }));
    expect(onChange).toHaveBeenLastCalledWith(category);
    await user.click(
      screen.getByRole("button", {
        name: LABELS.analyticsFiltersAllCategories,
      }),
    );
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
});
