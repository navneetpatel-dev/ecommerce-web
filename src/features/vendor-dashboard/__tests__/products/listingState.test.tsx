import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getStatusBadgeVariant } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import type { ProductStatus } from "@/shared/constants/statuses";
import { ProductStatusSummary } from "@/features/products";
import { ProductActions } from "../../components/products/ProductsTable/ProductActions.component";
import { ProductsTableView } from "../../components/products/ProductsTableView.component";

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

const product = {
  id: "p1",
  name: "Cotton Apron",
  sku: "APR-1",
  stock: 4,
  lowStockAt: 5,
  basePrice: 100,
  status: "LIVE",
};

const openMenu = () =>
  fireEvent.click(screen.getByRole("button", { name: LABELS.moreActions }));
const action = (name: string) => screen.queryByRole("button", { name });

describe("pausing a listing", () => {
  afterEach(() => vi.restoreAllMocks());

  it("is offered for a listing on sale, after a confirmation", async () => {
    const onPause = vi.fn().mockResolvedValue(undefined);
    render(
      <ProductActions product={product} onPause={onPause} onResume={vi.fn()} />,
    );
    openMenu();
    expect(action(LABELS.resumeListing)).toBeNull();
    const user = userEvent.setup();
    await user.click(action(LABELS.pauseListing)!);
    expect(onPause).not.toHaveBeenCalled();
    await user.click(
      screen.getAllByRole("button", { name: LABELS.pauseListing }).at(-1)!,
    );
    expect(onPause).toHaveBeenCalledWith(product);
  });

  it("offers resume for a paused one, and shows why it was refused", async () => {
    const onResume = vi
      .fn()
      .mockRejectedValue(new Error("Its category is archived."));
    render(
      <ProductActions
        product={{ ...product, status: "PAUSED" }}
        onPause={vi.fn()}
        onResume={onResume}
      />,
    );
    openMenu();
    expect(action(LABELS.pauseListing)).toBeNull();
    const user = userEvent.setup();
    await user.click(action(LABELS.resumeListing)!);
    await user.click(
      screen.getAllByRole("button", { name: LABELS.resumeListing }).at(-1)!,
    );
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("is not offered for a draft", () => {
    render(
      <ProductActions
        product={{ ...product, status: "DRAFT" }}
        onPause={vi.fn()}
        onResume={vi.fn()}
      />,
    );
    openMenu();
    expect(action(LABELS.pauseListing)).toBeNull();
    expect(action(LABELS.resumeListing)).toBeNull();
  });
});

/** The page hands the actions to the table: each layer between must pass them on. */
describe("the vendor's product table", () => {
  it.each([
    ["LIVE", LABELS.pauseListing],
    ["PAUSED", LABELS.resumeListing],
  ])("offers it on a %s row: %s", async (status, label) => {
    const user = userEvent.setup();
    render(
      <ProductsTableView
        search=""
        isLoading={false}
        products={[{ ...product, status }]}
        page={1}
        onSearchChange={vi.fn()}
        onPageChange={vi.fn()}
        onPause={vi.fn()}
        onResume={vi.fn()}
      />,
      { wrapper },
    );
    // The table renders a phone card and a desktop row: both carry the menu.
    for (const trigger of screen.getAllByRole("button", {
      name: LABELS.moreActions,
    })) {
      await user.click(trigger);
      expect(action(label)).toBeInTheDocument();
      await user.keyboard("{Escape}");
      expect(action(label)).not.toBeInTheDocument();
    }
  });
});

describe("why a listing is not on sale", () => {
  const cases = [
    [{ status: "PAUSED" }, "PAUSED", LABELS.listingPausedByYou],
    [
      { status: "LIVE", offSaleReason: "CATEGORY_ARCHIVED" },
      LABELS.listingOffSale,
      LABELS.listingCategoryArchived,
    ],
    [
      { status: "PENDING_APPROVAL", offSaleReason: "CATEGORY_ARCHIVED" },
      "PENDING APPROVAL",
      LABELS.listingCategoryArchived,
    ],
    [
      { status: "ARCHIVED", archiveReason: "Photos show another brand" },
      "ARCHIVED",
      "Photos show another brand",
    ],
  ] as const;

  it.each(cases)("says so under the badge: %o", (state, badge, note) => {
    render(<ProductStatusSummary {...state} viewer="vendor" />);
    expect(screen.getByText(badge)).toBeInTheDocument();
    expect(screen.getByText(note, { exact: false })).toBeInTheDocument();
  });

  it("names the seller, not you, to the platform", () => {
    render(<ProductStatusSummary status="PAUSED" viewer="admin" />);
    expect(screen.getByText(LABELS.listingPausedBySeller)).toBeInTheDocument();
  });

  /** A new status must be given a colour: the type makes this list complete. */
  it("colours every product status", () => {
    const colours: Record<ProductStatus, string> = {
      DRAFT: "warning",
      PENDING_APPROVAL: "warning",
      LIVE: "success",
      PAUSED: "warning",
      REJECTED: "destructive",
      ARCHIVED: "destructive",
    };
    for (const [status, colour] of Object.entries(colours)) {
      expect([status, getStatusBadgeVariant(status)]).toEqual([status, colour]);
    }
  });
});
