import { fireEvent, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { inventoryApi, type StockRow } from "@/shared/api/inventory.api";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";
import { LABELS } from "@/shared/constants/labels";
import { StockRowActions } from "../components/StockRowActions.component";
import { useStockList } from "../hooks/useStockList.hook";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams("level=LOW"),
}));

const apiRow = {
  id: "v1",
  productId: "p1",
  sku: "KTL-15",
  stock: 0,
  lowStockAt: 5,
  stockLevel: "OUT_OF_STOCK",
  attributes: { Size: "1.5 L" },
  product: {
    id: "p1",
    name: "Steel Kettle",
    slug: "steel-kettle",
    status: "LIVE",
    vendor: { id: "s1", businessName: "Kettle House" },
  },
};
const listReply = {
  data: [apiRow],
  meta: { pagination: { total: 1, page: 1 }, criticalUnits: 3 },
};
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider
    client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
  >
    {children}
  </QueryClientProvider>
);

afterEach(() => vi.restoreAllMocks());

describe("the inventory list", () => {
  it("asks the server for the level in the address and shows whose stock it is", async () => {
    const get = vi
      .spyOn(apiClient, "getWithResponse")
      .mockResolvedValue(listReply as never);
    const { result } = renderHook(() => useStockList("admin"), { wrapper });
    const page = (await result.current.load({ page: 1, limit: 20 })) as {
      items: StockRow[];
    };

    const query = new URLSearchParams(get.mock.calls[0]![0].split("?")[1]);
    expect(get.mock.calls[0]![0]).toContain("/api/inventory/variants?");
    expect(query.get("level")).toBe("LOW");
    expect(page.items[0]).toMatchObject({
      id: "v1",
      productName: "Steel Kettle",
      options: "Size: 1.5 L",
      sellerName: "Kettle House",
    });
    expect(result.current.columnKeys).toContain("sellerName");
    const { productName, stockLevel } = result.current.columnPresentation;
    expect(productName.exportValue(page.items[0]!)).toBe(
      "Steel Kettle\nKTL-15 · Size: 1.5 L · Live",
    );
    expect(stockLevel.exportValue(page.items[0]!)).toBe(LABELS.stockLevelOut);
  });

  it("has no seller column on the vendor's own page", () => {
    const { result } = renderHook(() => useStockList("vendor"), { wrapper });
    expect(result.current.columnKeys).not.toContain("sellerName");
  });
});

describe("a row's actions", () => {
  const row: StockRow = {
    id: "v1",
    productId: "p1",
    productName: "Steel Kettle",
    productSlug: "steel-kettle",
    productStatus: "LIVE",
    sku: "KTL-15",
    options: "",
    stock: 2,
    lowStockAt: 5,
    stockLevel: "CRITICAL",
    sellerName: "",
  };
  const open = () => {
    render(
      <TableRowActions>
        <StockRowActions row={row} viewer="vendor" reload={vi.fn()} />
      </TableRowActions>,
      { wrapper },
    );
    fireEvent.click(screen.getByRole("button", { name: LABELS.moreActions }));
  };

  it("offers editing, history and the product", () => {
    open();
    for (const name of [
      LABELS.editStock,
      LABELS.stockHistory,
      LABELS.openProduct,
    ]) {
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    }
  });

  it("shows each change with what it was, who made it and why", async () => {
    const history = vi.spyOn(inventoryApi, "movements").mockResolvedValue({
      items: [
        {
          id: "m1",
          quantityBefore: 9,
          quantityAfter: 7,
          change: -2,
          reason: "ORDER_PLACED",
          by: "CUSTOMER",
          actorName: null,
          createdAt: "2026-11-28T12:00:00Z",
        },
        {
          id: "m2",
          quantityBefore: 8,
          quantityAfter: 9,
          change: 1,
          reason: "EXCHANGE_RELEASED",
          by: "SELLER",
          actorName: "Asha",
          createdAt: "2026-11-27T12:00:00Z",
        },
      ],
      total: 2,
      page: 1,
      limit: 20,
      totalPages: 1,
    });
    open();
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: LABELS.stockHistory }));

    expect(
      await screen.findByText(LABELS.stockReasonOrderPlaced),
    ).toBeVisible();
    expect(history).toHaveBeenCalledWith("v1", 1);
    const dialog = screen.getByRole("dialog").textContent!;
    expect(dialog).toContain("9 → 7");
    expect(dialog).toContain(LABELS.stockByCustomer);
    expect(dialog).toContain(LABELS.stockReasonExchangeReleased);
    expect(dialog).toContain(`${LABELS.stockByYourTeam} · Asha`);
  });

  it("says history starts from when it was switched on", async () => {
    vi.spyOn(inventoryApi, "movements").mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      limit: 20,
      totalPages: 1,
    });
    open();
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: LABELS.stockHistory }));
    expect(await screen.findByText(LABELS.stockHistoryEmpty)).toBeVisible();
  });
});
