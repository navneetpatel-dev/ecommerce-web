"use client";

import type { AnalyticsPortal } from "@/shared/api/types";
import { useAdminAnalytics } from "../../api/analytics/admin.queries";
import { useAdminAnalyticsFilters } from "./useAdminAnalyticsFilters.hook";

export function useAdminAnalyticsPage(portal: AnalyticsPortal) {
  const filters = useAdminAnalyticsFilters(portal);
  const { data, isLoading, isFetching, isError, error, refetch } =
    useAdminAnalytics(filters.queryFilters, {
      portal,
      enabled: !filters.isInvalidDateRange,
    });
  const isEmpty = !isLoading && !data;

  return {
    data,
    filters,
    isLoading,
    isFetching,
    isEmpty,
    isError,
    error,
    retry: () => void refetch(),
  };
}
