"use client";

import { useMemo } from "react";
import type {
  AdminAnalyticsFilters,
  AnalyticsPortal,
} from "@/shared/api/types";
import { useAnalyticsFilterParams } from "@/shared/hooks/analytics/useAnalyticsFilterParams.hook";

export function useAdminAnalyticsFilters(portal: AnalyticsPortal = "platform") {
  const { params, updateParams, hasDateFilter, ...dates } =
    useAnalyticsFilterParams();
  const { from, to } = dates;
  const vendorId = portal === "platform" ? (params.get("vendorId") ?? "") : "";
  const categoryId = params.get("categoryId") ?? "";
  const orderStatus = params.get("orderStatus") ?? "";
  const paymentMethod = params.get("paymentMethod") ?? "";
  const sortBy = params.get("sortBy") === "units" ? "units" : "revenue";

  const queryFilters = useMemo<AdminAnalyticsFilters>(
    () => ({
      from,
      to,
      vendorId: vendorId || undefined,
      categoryId: categoryId || undefined,
      orderStatus: orderStatus || undefined,
      paymentMethod: paymentMethod || undefined,
      sortBy: sortBy === "units" ? sortBy : undefined,
    }),
    [from, to, vendorId, categoryId, orderStatus, paymentMethod, sortBy],
  );

  return {
    ...dates,
    vendorId,
    categoryId,
    orderStatus,
    paymentMethod,
    queryFilters,
    sortBy,
    activeFilterCount: [
      hasDateFilter,
      vendorId,
      categoryId,
      orderStatus,
      paymentMethod,
      sortBy === "units",
    ].filter(Boolean).length,
    setVendorId: (value: string) => updateParams({ vendorId: value }),
    setCategoryId: (value: string) => updateParams({ categoryId: value }),
    setOrderStatus: (value: string) => updateParams({ orderStatus: value }),
    setSortBy: (value: string) =>
      updateParams({ sortBy: value === "units" ? value : undefined }),
    setPaymentMethod: (value: string) => updateParams({ paymentMethod: value }),
  };
}
