"use client";

import { useMemo } from "react";
import type {
  VendorAnalyticsFilters,
  VendorAnalyticsSortBy,
} from "@/shared/api/types";
import { useAnalyticsFilterParams } from "@/shared/hooks/analytics/useAnalyticsFilterParams.hook";

export function useVendorAnalyticsFilters() {
  const { params, updateParams, hasDateFilter, ...dates } =
    useAnalyticsFilterParams();
  const { preset, from, to } = dates;
  const categoryId = params.get("categoryId") ?? "";
  const paymentMethod = params.get("paymentMethod") ?? "";
  const sortBy: VendorAnalyticsSortBy =
    params.get("sortBy") === "units" ? "units" : "revenue";

  const queryFilters = useMemo<VendorAnalyticsFilters>(
    () => ({
      preset,
      from,
      to,
      categoryId: categoryId || undefined,
      paymentMethod: paymentMethod || undefined,
      sortBy,
    }),
    [preset, from, to, categoryId, paymentMethod, sortBy],
  );

  return {
    ...dates,
    categoryId,
    paymentMethod,
    sortBy,
    queryFilters,
    activeFilterCount: [
      hasDateFilter,
      categoryId,
      paymentMethod,
      sortBy !== "revenue",
    ].filter(Boolean).length,
    setCategoryId: (value: string) => updateParams({ categoryId: value }),
    setPaymentMethod: (value: string) => updateParams({ paymentMethod: value }),
    setSortBy: (value: VendorAnalyticsSortBy) =>
      updateParams({ sortBy: value === "revenue" ? undefined : value }),
  };
}
