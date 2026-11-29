"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { inventoryApi } from "@/shared/api/inventory.api";
import type { StockViewer } from "../constants/stockViews";
import { movementRows } from "../utils/movementRows";

/** One option's stock history, a page at a time, loaded when its dialog opens. */
export function useStockHistory(variantId: string, viewer: StockViewer) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const query = useQuery({
    queryKey: ["inventory", "movements", variantId, page],
    queryFn: () => inventoryApi.movements(variantId, page),
    enabled: open,
    // Stock moves with every order: read it afresh each time.
    staleTime: 0,
    placeholderData: keepPreviousData,
  });

  const handleOpenChange = (next: boolean) => {
    if (next) setPage(1);
    setOpen(next);
  };

  return {
    open,
    handleOpenChange,
    rows: movementRows(query.data?.items ?? [], viewer),
    loading: query.isLoading,
    failed: query.isError,
    empty: query.data?.total === 0,
    hasPages: (query.data?.totalPages ?? 0) > 1,
    onFirstPage: page <= 1,
    onLastPage: page >= (query.data?.totalPages ?? 1),
    showNewer: () => setPage((current) => Math.max(1, current - 1)),
    showOlder: () => setPage((current) => current + 1),
  };
}
