"use client";

import { AnalyticsChartEntrance } from "@/shared/components/analytics/AnalyticsChartEntrance.component";
import dynamic from "next/dynamic";
import { SkeletonGrid } from "@/shared/components/Skeletons.component";
import { SkeletonChartCard } from "@/shared/components/Skeletons.component";
import { EmptyState } from "@/shared/components/display/EmptyState.component";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { VendorTopProductsCard } from "./VendorTopProductsCard.component";
import { VendorFulfillmentSlaCard } from "./VendorFulfillmentSlaCard.component";
import { VendorAnalyticsFilterBar } from "./VendorAnalyticsFilterBar.component";
import { useVendorAnalyticsPanel } from "../../hooks/analytics/useVendorAnalyticsPanel.hook";
import {
  VENDOR_ANALYTICS_GRID,
  VENDOR_ANALYTICS_PANEL_ROOT,
} from "../../styles/analytics/vendorAnalyticsPanel.styles";

// Lazy so recharts stays out of the vendor analytics route bundle.
const VendorRevenueChartCard = dynamic(
  () =>
    import("./VendorRevenueChartCard.component").then(
      (mod) => mod.VendorRevenueChartCard,
    ),
  { loading: () => <SkeletonChartCard bodyHeight="h-64 sm:h-72" /> },
);

export function VendorAnalyticsPanel({
  targetVendorId,
}: { targetVendorId?: string } = {}) {
  const {
    analytics,
    filters,
    chartData,
    monthlyChartData,
    colors,
    isLoading,
    isFetching,
    isError,
    error,
    retry,
    topProducts,
    sla,
  } = useVendorAnalyticsPanel(targetVendorId);

  return (
    <div className={VENDOR_ANALYTICS_PANEL_ROOT}>
      <VendorAnalyticsFilterBar
        preset={filters.preset}
        from={filters.from}
        to={filters.to}
        categoryId={filters.categoryId}
        paymentMethod={filters.paymentMethod}
        sortBy={filters.sortBy}
        isInvalidDateRange={filters.isInvalidDateRange}
        activeFilterCount={filters.activeFilterCount}
        onPresetChange={filters.setPreset}
        onFromChange={filters.setFrom}
        onToChange={filters.setTo}
        onCategoryChange={filters.setCategoryId}
        onPaymentMethodChange={filters.setPaymentMethod}
        onSortByChange={filters.setSortBy}
        onReset={filters.resetFilters}
      />

      {isError && (
        <EmptyState
          message={getApiErrorMessage(error, LABELS.errorRetryHint)}
          actionLabel={LABELS.retry}
          onAction={retry}
        />
      )}

      {isLoading && <SkeletonGrid count={3} aspect="h-40" />}
      {analytics && (
        <div
          className={
            isFetching
              ? `${VENDOR_ANALYTICS_PANEL_ROOT} opacity-60 transition-opacity`
              : `${VENDOR_ANALYTICS_PANEL_ROOT} transition-opacity`
          }
        >
          <AnalyticsChartEntrance>
            <VendorRevenueChartCard
              chartData={chartData}
              monthlyData={monthlyChartData}
              colors={colors}
            />
          </AnalyticsChartEntrance>

          <div className={VENDOR_ANALYTICS_GRID}>
            <VendorTopProductsCard topProducts={topProducts} />
            {sla && <VendorFulfillmentSlaCard sla={sla} />}
          </div>
        </div>
      )}
    </div>
  );
}
