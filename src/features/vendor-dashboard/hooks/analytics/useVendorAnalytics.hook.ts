"use client";

import { useVendorAnalytics as useVendorAnalyticsQuery } from "../../api/overview/vendor.queries";

export function useVendorAnalytics(targetVendorId?: string) {
  const {
    data: analytics,
    isLoading,
    isError,
    error,
    refetch,
  } = useVendorAnalyticsQuery(targetVendorId);
  return { analytics, isLoading, isError, error, refetch };
}
