"use client";

import { useQuery } from "@tanstack/react-query";
import { subOrdersApi } from "@/features/orders";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { DETAIL_PAGE_SIZE } from "../../constants/paging";
import { usePager } from "../controls/usePager.hook";

/** A suspended seller's order parts still waiting to be shipped or cancelled, a page at a time. */
export function useSuspendedSellerOrders(vendorId: string) {
  const pager = usePager();
  const query = useQuery({
    queryKey: ["admin", "vendors", vendorId, "open-parts", pager.page],
    queryFn: () =>
      subOrdersApi.vendorSubOrders(pager.page, DETAIL_PAGE_SIZE, {
        open: true,
        vendorId,
      }),
    placeholderData: (previous) => previous,
    staleTime: 0,
  });
  // Shipping or cancelling the last part of the last page steps back.
  pager.clamp(query.isPlaceholderData ? undefined : query.data?.totalPages);

  const parts = (query.data?.items ?? []) as unknown as Array<{
    id: string;
    orderId: string;
    orderReference?: string | null;
    status: string;
    subtotal: number;
  }>;

  return {
    parts: parts.map((part) => ({
      id: part.id,
      orderId: part.orderId,
      status: part.status,
      reference: part.orderReference || part.orderId.slice(0, 8),
      detail: `${formatStatusLabel(part.status)} · ${formatInr(part.subtotal)}`,
    })),
    loading: query.isLoading,
    failed: query.isError,
    reload: () => void query.refetch(),
    page: pager.page,
    totalPages: query.data?.totalPages ?? 1,
    fetching: query.isFetching,
    goPrevious: pager.goPrevious,
    goNext: pager.goNext,
  };
}
