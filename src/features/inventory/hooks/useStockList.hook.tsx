"use client";

import { useCallback, useState, type ChangeEvent } from "react";
import { useSearchParams } from "next/navigation";
import { inventoryApi, type StockRow } from "@/shared/api/inventory.api";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { STOCK_LEVEL_BADGES, type StockViewer } from "../constants/stockViews";
import { stockProductDetails } from "../utils/stockProductDetails";
import {
  StockLevelBadge,
  StockProductCell,
} from "../components/StockCells.component";
import { StockRowActions } from "../components/StockRowActions.component";

const COLUMNS = ["productName", "stockLevel", "stock", "lowStockAt"];

const cells = {
  productName: (row: Record<string, unknown>) => (
    <StockProductCell row={row as StockRow} />
  ),
  stockLevel: (row: Record<string, unknown>) => (
    <StockLevelBadge row={row as StockRow} />
  ),
};

const columnPresentation = {
  productName: {
    exportValue: (row: Record<string, unknown>) =>
      [row.productName, stockProductDetails(row as StockRow)]
        .filter(Boolean)
        .join("\n"),
  },
  stockLevel: {
    exportValue: (row: Record<string, unknown>) =>
      STOCK_LEVEL_BADGES[(row as StockRow).stockLevel].label,
  },
};

/** The inventory table of either page: its filters, columns, rows and row actions. */
export function useStockList(viewer: StockViewer) {
  const params = useSearchParams();
  const [typed, setTyped] = useState<string | null>(null);
  const search = typed ?? params.get("search") ?? params.get("q") ?? "";
  // A link can open the page already narrowed, e.g. `?level=LOW`.
  const [chosenLevel, setLevel] = useState<string | null>(null);
  const level = chosenLevel ?? params.get("level") ?? "";
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("");
  const [criticalUnits, setCriticalUnits] = useState<number | null>(null);
  const term = useDebouncedValue(search.trim(), 350);
  const [chosenVendor, setVendorId] = useState<string | null>(null);
  const vendorId =
    viewer === "admin" ? (chosenVendor ?? params.get("vendorId") ?? "") : "";

  // The server searches, filters, sorts and pages: the list can run to thousands of rows.
  const load = useCallback(
    async ({ page, limit }: { page: number; limit: number }) => {
      const result = await inventoryApi.variants({
        page,
        limit,
        search: term || undefined,
        level: level || undefined,
        status: status || undefined,
        sort: sort || undefined,
        vendorId: vendorId || undefined,
      });
      setCriticalUnits(result.criticalUnits);
      return result;
    },
    [term, level, status, sort, vendorId],
  );

  const actions = useCallback(
    (row: Record<string, unknown>, reload: () => void) => (
      <StockRowActions row={row as StockRow} viewer={viewer} reload={reload} />
    ),
    [viewer],
  );

  const onSearchChange = (event: ChangeEvent<HTMLInputElement>) =>
    setTyped(event.target.value);
  const onClear = () => {
    setTyped("");
    setLevel("");
    setStatus("");
    setSort("");
    setVendorId("");
  };

  return {
    load,
    actions,
    vendorId,
    setVendorId,
    columnKeys: viewer === "admin" ? [...COLUMNS, "sellerName"] : COLUMNS,
    cellOverrides: cells,
    columnPresentation,
    filters: {
      search,
      level,
      status,
      sort,
      criticalUnits,
      activeCount: [search.trim(), level, status, sort, vendorId].filter(
        Boolean,
      ).length,
      onSearchChange,
      onLevelChange: setLevel,
      onStatusChange: setStatus,
      onSortChange: setSort,
      onClear,
    },
  };
}
