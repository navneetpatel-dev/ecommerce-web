"use client";

import { useQuery } from "@tanstack/react-query";
import { subOrdersApi } from "@/features/orders";
import { ORDER_STATUS } from "@/shared/constants/statuses";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";

const OPEN = [ORDER_STATUS.PENDING, ORDER_STATUS.CONFIRMED];
const MOST_SHOWN = 100;

/** A suspended seller's order parts still waiting to be shipped or cancelled. */
export function useSuspendedSellerOrders(vendorId: string) {
  const query = useQuery({
    queryKey: ["admin", "vendors", vendorId, "open-parts"],
    queryFn: async () => {
      const pages = await Promise.all(
        OPEN.map((status) =>
          subOrdersApi.vendorSubOrders(1, MOST_SHOWN, { status, vendorId }),
        ),
      );
      return pages.flatMap((page) => page.items);
    },
    staleTime: 0,
  });

  const parts = (query.data ?? []) as unknown as Array<{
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
      reference: part.orderReference || part.orderId.slice(0, 8),
      detail: `${formatStatusLabel(part.status)} · ${formatInr(part.subtotal)}`,
    })),
    loading: query.isLoading,
    failed: query.isError,
    reload: () => void query.refetch(),
  };
}
