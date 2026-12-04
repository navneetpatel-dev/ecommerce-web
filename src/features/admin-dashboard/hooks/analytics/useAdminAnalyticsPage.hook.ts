"use client";

import { useAdminAnalytics } from "../../api/analytics/admin.queries";

export function useAdminAnalyticsPage() {
  const { data, isLoading, isError, refetch } = useAdminAnalytics();
  const isEmpty = !isLoading && !data;

  return {
    data,
    isLoading,
    isEmpty,
    isError,
    retry: () => void refetch(),
  };
}
