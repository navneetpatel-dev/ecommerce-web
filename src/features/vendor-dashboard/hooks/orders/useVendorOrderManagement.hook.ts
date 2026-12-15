import { applyStatusToList } from "../../utils/orders/applyStatusToList";
import { useVendorTablePagination } from "../overview/useVendorTablePagination.hook";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { subOrdersApi } from "@/features/orders";
import type { PaginatedList } from "@/shared/api/client/pagination";
import { vendorKeys } from "../../api/overview/vendor.queries";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { useVendorOrderFilters } from "./useVendorOrderFilters.hook";
import type { VendorSubOrder } from "../../types/orders/vendorOrders.types";

interface SubOrderStatusInput {
  id: string;
  status: string;
  trackingId?: string;
}

export function useVendorOrderManagement(targetVendorId?: string) {
  const [page, setPage] = useState(1);
  const { filters, queryFilters, hasActiveFilters } = useVendorOrderFilters(
    targetVendorId,
    setPage,
  );

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [statusErrorId, setStatusErrorId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: vendorKeys.suborders.page(page, queryFilters),
    queryFn: async () => {
      const response = await subOrdersApi.vendorSubOrders(
        page,
        undefined,
        queryFilters,
      );
      // This endpoint returns flat vendor sub-orders.
      return response as unknown as PaginatedList<VendorSubOrder>;
    },
  });

  const updateStatus = useMutation({
    mutationFn: (input: SubOrderStatusInput) =>
      subOrdersApi.updateStatus(input.id, {
        status: input.status,
        trackingId: input.trackingId,
      }),
    onSuccess: (updated) => {
      setStatusErrorId(null);
      queryClient.setQueriesData<PaginatedList<VendorSubOrder>>(
        { queryKey: vendorKeys.suborders.all },
        (current) =>
          applyStatusToList(current, {
            id: updated.id,
            status: updated.status,
            taxInvoiceNumber: updated.taxInvoiceNumber,
            shipment: updated.shipment as VendorSubOrder["shipment"],
          }),
      );
      void queryClient.invalidateQueries({
        queryKey: vendorKeys.suborders.all,
      });
    },
    onError: (_error, input) => setStatusErrorId(input.id),
  });

  const handleStatusChange = (
    id: string,
    status: string,
    trackingId?: string,
  ) => {
    updateStatus.mutate(
      { id, status, trackingId },
      {
        onSettled: () => setUpdatingId(null),
      },
    );
  };

  const statusError = updateStatus.isError
    ? getApiErrorMessage(updateStatus.error, LABELS.couldNotUpdateOrderStatus)
    : null;

  const pagination = useVendorTablePagination(
    data,
    page,
    setPage,
    hasActiveFilters,
  );
  return {
    data,
    pagination,
    refreshing: isFetching,
    refetch,
    loadError: error
      ? getApiErrorMessage(error, "Could not load orders.")
      : null,
    isLoading,
    updatingId,
    setUpdatingId,
    statusErrorId,
    handleStatusChange,
    isPending: updateStatus.isPending,
    statusError,
    filters,
    hasActiveFilters,
  };
}
