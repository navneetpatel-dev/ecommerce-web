import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { categoriesApi } from "@/features/categories";
import { LABELS } from "@/shared/constants/labels";
import { AdminArchiveCategoryAction } from "../../components/categories/AdminArchiveCategoryAction.component";

const impact = {
  categoryId: "c",
  childCount: 8,
  activeChildCount: 8,
  productCount: 0,
  secondaryCount: 3,
  ownTaxRule: null,
  gstAfterRuleRemoved: null,
  archive: {
    liveListings: 800,
    waitingListings: 8,
    sellers: 100,
    subcategories: 12,
  },
};

async function openDialog() {
  render(
    <AdminArchiveCategoryAction
      category={{ id: "c", name: "Electronics", status: "ACTIVE" }}
      onDone={vi.fn()}
    />,
  );
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: LABELS.archiveCategory }));
  return screen.getByRole("dialog");
}

describe("archiving a category", () => {
  afterEach(() => vi.restoreAllMocks());

  it("asks by name and lists what the whole tree takes with it", async () => {
    vi.spyOn(categoriesApi, "impact").mockResolvedValue(impact);
    const dialog = await openDialog();

    expect(
      within(dialog).getByRole("heading", { name: "Archive Electronics?" }),
    ).toBeInTheDocument();
    await within(dialog).findByText("800");
    const figures = within(dialog)
      .getAllByRole("term")
      .map((term) => [term.textContent, term.nextSibling?.textContent]);
    expect(figures).toEqual([
      [LABELS.categoryArchiveLive, "800"],
      [LABELS.categoryArchiveWaiting, "8"],
      [LABELS.categoryArchiveSellers, "100"],
      [LABELS.categoryArchiveSubcategories, "12"],
    ]);
    expect(dialog).toHaveTextContent("secondary category: 3");
    expect(dialog).not.toHaveTextContent("Products: 0");
  });

  it("says so when the figures cannot be loaded", async () => {
    vi.spyOn(categoriesApi, "impact").mockRejectedValue(new Error("down"));
    const dialog = await openDialog();
    expect(await within(dialog).findByRole("alert")).toHaveTextContent(
      LABELS.categoryImpactFailed,
    );
  });
});
