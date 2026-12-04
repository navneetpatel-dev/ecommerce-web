"use client";

import type { VendorAnalyticsFilters } from "@/shared/api/types";
import { useVendorAnalytics as useVendorAnalyticsQuery } from "../../api/overview/vendor.queries";

export function useVendorAnalytics(
  targetVendorId?: string,
  filters?: VendorAnalyticsFilters,
  options?: { enabled?: boolean },
) {
  const {
    data: analytics,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useVendorAnalyticsQuery(targetVendorId, filters, options);
  return { analytics, isLoading, isFetching, isError, error, refetch };
}
