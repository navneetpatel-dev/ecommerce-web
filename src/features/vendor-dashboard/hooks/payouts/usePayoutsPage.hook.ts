"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  type AdminFinanceFiltersProps,
  commissionsApi,
  payoutsApi,
  useAdminFinanceFilters,
} from "@/features/admin-dashboard";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import type {
  PaginatedList,
  PaginationQuery,
} from "@/shared/api/client/pagination";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { useVendorTablePagination } from "../overview/useVendorTablePagination.hook";
import { vendorKeys } from "../../api/overview/vendor.queries";

function useVendorFinanceList<T, Query extends object>(
  key: readonly string[],
  load: (
    query: Query & PaginationQuery & { vendorId?: string },
  ) => Promise<PaginatedList<T>>,
  filters: AdminFinanceFiltersProps,
  params: Query,
  searchPlaceholder: string,
) {
  const vendorId = useAuthStore((store) => store.currentUser?.vendorId);
  const [page, setPage] = useState(1);
  const result = useQuery({
    queryKey: [...key, "workspace", vendorId, page, params],
    queryFn: vendorId ? () => load({ ...params, page, vendorId }) : skipToken,
  });
  const isFiltered = Object.values(params).some(Boolean);
  const pagination = useVendorTablePagination(
    result.data,
    page,
    setPage,
    isFiltered,
  );

  const resetPageOnChange =
    (handler: (value: string) => void) => (value: string) => {
      setPage(1);
      handler(value);
    };

  const onReset = () => {
    setPage(1);
    filters.onReset();
  };

  const filterControls: AdminFinanceFiltersProps = {
    ...filters,
    vendorId: undefined,
    onVendorChange: undefined,
    searchPlaceholder,
    onSearchChange: resetPageOnChange(filters.onSearchChange),
    onFromChange: resetPageOnChange(filters.onFromChange),
    onToChange: resetPageOnChange(filters.onToChange),
    onStatusChange:
      filters.onStatusChange && resetPageOnChange(filters.onStatusChange),
    onPaymentMethodChange:
      filters.onPaymentMethodChange &&
      resetPageOnChange(filters.onPaymentMethodChange),
    onReset,
  };

  return {
    data: result.data,
    filters: filterControls,
    table: {
      pagination,
      loading: result.isLoading,
      refreshing: result.isFetching,
      error: result.error
        ? getApiErrorMessage(result.error, "Could not load finance records.")
        : null,
      onRefresh: result.refetch,
    },
  };
}

export function usePayoutsPage() {
  const filters = useAdminFinanceFilters();

  return {
    commissions: useVendorFinanceList(
      vendorKeys.commissions.all,
      commissionsApi.list,
      filters.commissionsFilters,
      filters.commissionsQuery,
      "Search by sub-order, date, or amount...",
    ),
    invoices: useVendorFinanceList(
      [...vendorKeys.commissions.all, "invoices"],
      commissionsApi.listInvoices,
      filters.invoicesFilters,
      filters.invoicesQuery,
      "Search by invoice number...",
    ),
    payouts: useVendorFinanceList(
      vendorKeys.payouts.all,
      payoutsApi.list,
      filters.payoutsFilters,
      filters.payoutsQuery,
      "Search by payout ID or payment reference...",
    ),
  };
}
