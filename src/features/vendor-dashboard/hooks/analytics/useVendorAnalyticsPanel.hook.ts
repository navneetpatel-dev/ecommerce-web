import { useChartThemeColors } from "@/shared/hooks/theme/useChartThemeColors.hook";
import { useVendorAnalytics } from "./useVendorAnalytics.hook";
import { useVendorAnalyticsFilters } from "./useVendorAnalyticsFilters.hook";

export function useVendorAnalyticsPanel(targetVendorId?: string) {
  const filters = useVendorAnalyticsFilters();
  const { analytics, isLoading, isFetching, isError, error, refetch } =
    useVendorAnalytics(targetVendorId, filters.queryFilters, {
      enabled: !filters.isInvalidDateRange,
    });
  const colors = useChartThemeColors();

  const topProducts = analytics?.topProducts ?? [];
  const sla = analytics?.fulfillmentSLA;

  return {
    analytics,
    filters,
    chartData: analytics?.revenue ?? [],
    monthlyChartData: analytics?.monthlyRevenue,
    colors,
    isLoading,
    isFetching,
    isError,
    error,
    retry: () => void refetch(),
    topProducts,
    sla,
  };
}
