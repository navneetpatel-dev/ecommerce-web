import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { productsApi } from "@/features/products";
import { LABELS } from "@/shared/constants/labels";
import { CashbackCategoryMultiSelect } from "../../components/cashback-offers/CashbackCategoryMultiSelect.component";

const category = (id: string, name: string, depth: number) => ({
  id,
  name,
  depth,
  imageUrl: `/images/${id}.jpg`,
  path: null,
  gstPercentage: 18,
  priceBandThreshold: null,
  gstPercentageAbove: null,
});

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Cashback category picker", () => {
  it("shows all three levels in order with category thumbnails and keeps existing selections", async () => {
    vi.spyOn(productsApi, "categoryPicker").mockResolvedValue({
      items: [
        category("home", "Home", 0),
        category("kitchen", "Kitchen", 1),
        category("pans", "Pans", 2),
      ],
      page: 1,
      limit: 20,
      totalPages: 1,
      total: 3,
    });
    const onChange = vi.fn();
    render(
      <CashbackCategoryMultiSelect value={["pans"]} onChange={onChange} />,
    );

    const checkboxes = await screen.findAllByRole("checkbox");
    expect(checkboxes).toHaveLength(3);
    expect(checkboxes[0]).toHaveAccessibleName("Home");
    expect(checkboxes[1]).toHaveAccessibleName("Kitchen");
    expect(checkboxes[2]).toHaveAccessibleName("Pans");
    expect(checkboxes[2]).toBeChecked();

    const rows = checkboxes.map((checkbox) => checkbox.closest("label")!);
    expect(
      rows.map(
        (row) => row.querySelectorAll('span[aria-hidden="true"]').length,
      ),
    ).toEqual([0, 1, 2]);
    expect(
      within(screen.getByRole("group"))
        .getAllByAltText("")
        .map((img) => img.getAttribute("src")),
    ).toEqual(
      ["home", "kitchen", "pans"].map((id) =>
        expect.stringContaining(encodeURIComponent(`/images/${id}.jpg`)),
      ),
    );

    await userEvent.click(checkboxes[1]);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(["pans", "kitchen"]);
  });

  it("shows the ancestor breadcrumb when searching for a nested category", async () => {
    const picker = vi.spyOn(productsApi, "categoryPicker").mockResolvedValue({
      items: [category("home", "Home", 0)],
      page: 1,
      limit: 20,
      totalPages: 1,
      total: 1,
    });
    render(<CashbackCategoryMultiSelect value={[]} onChange={vi.fn()} />);
    await screen.findByRole("checkbox", { name: "Home" });
    picker.mockResolvedValue({
      items: [{ ...category("pans", "Pans", 0), path: "Home › Kitchen" }],
      page: 1,
      limit: 20,
      totalPages: 1,
      total: 1,
    });

    await userEvent.type(
      screen.getByRole("textbox", {
        name: LABELS.searchCategories,
      }),
      "pans",
    );

    expect(
      await screen.findByRole("checkbox", {
        name: "Home › Kitchen › Pans",
      }),
    ).toBeVisible();
    expect(screen.getByText("Home › Kitchen")).toBeVisible();
    expect(picker).toHaveBeenLastCalledWith(
      expect.objectContaining({
        page: 1,
        search: "pans",
      }),
    );
  });
});
