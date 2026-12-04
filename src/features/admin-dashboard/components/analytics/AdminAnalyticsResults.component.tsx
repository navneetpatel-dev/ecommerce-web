"use client";

import { memo } from "react";
import dynamic from "next/dynamic";
import { Package } from "lucide-react";
import type { AdminAnalytics, AnalyticsPortal } from "@/shared/api/types";
import { AnalyticsChartEntrance } from "@/shared/components/analytics/AnalyticsChartEntrance.component";
import { SkeletonChartCard } from "@/shared/components/Skeletons.component";
import { LABELS } from "@/shared/constants/labels";
import {
  VendorTopProductsCard,
  VendorFulfillmentSlaCard,
} from "@/features/vendor-dashboard";
import { AnalyticsMetricsGrid } from "./AnalyticsMetricsGrid.component";
import { AnalyticsOpsQueues } from "./AnalyticsOpsQueues.component";
import { AnalyticsRankedList } from "./AnalyticsRankedList.component";
import { useAdminAnalyticsLayout } from "../../hooks/analytics/useAdminAnalyticsLayout.hook";
import { adminAnalyticsLayoutStyles as styles } from "../../styles/analytics/adminAnalyticsLayout.styles";

const AnalyticsTrendChart = dynamic(
  () =>
    import("./AnalyticsTrendChart.component").then(
      (mod) => mod.AnalyticsTrendChart,
    ),
  { loading: () => <SkeletonChartCard bodyHeight="h-72 sm:h-80" /> },
);
const AnalyticsStatusChart = dynamic(
  () =>
    import("./AnalyticsStatusChart.component").then(
      (mod) => mod.AnalyticsStatusChart,
    ),
  { loading: () => <SkeletonChartCard bodyHeight="h-44 sm:h-48" /> },
);
const AnalyticsRatingChart = dynamic(
  () =>
    import("./AnalyticsRatingChart.component").then(
      (mod) => mod.AnalyticsRatingChart,
    ),
  { loading: () => <SkeletonChartCard bodyHeight="h-56 sm:h-64" /> },
);

export const AdminAnalyticsResults = memo(function AdminAnalyticsResults({
  data,
  portal,
  vendorScoped,
}: {
  data: AdminAnalytics;
  portal: AnalyticsPortal;
  vendorScoped: boolean;
}) {
  const { topVendorItems, topCategoryItems, revenue } =
    useAdminAnalyticsLayout(data);

  return (
    <>
      <AnalyticsMetricsGrid data={data} revenue={revenue} />

      <AnalyticsOpsQueues
        portal={portal}
        pendingProducts={data.pendingProducts}
        pendingVendors={data.pendingVendors}
        pendingReviews={data.pendingReviews}
        pendingReturns={data.pendingReturns}
        openTickets={data.openTickets}
        pendingRto={data.pendingRto}
      />

      <div className={styles.gridVolumeStatus}>
        <AnalyticsChartEntrance className={styles.colVolume}>
          <AnalyticsTrendChart
            data={data.orderVolume}
            monthlyData={data.monthlyOrderVolume}
            range={data.trendRange}
          />
        </AnalyticsChartEntrance>
        <AnalyticsChartEntrance className={styles.colStatus}>
          <AnalyticsStatusChart
            title={LABELS.analyticsOrdersByStatus}
            data={data.ordersByStatus}
            centerLabel={
              vendorScoped
                ? LABELS.analyticsTotalOrders
                : LABELS.analyticsAllCheckouts
            }
          />
        </AnalyticsChartEntrance>
      </div>

      <div className={styles.gridTwoCol}>
        <AnalyticsChartEntrance>
          <AnalyticsStatusChart
            title={LABELS.analyticsPaymentsByStatus}
            data={data.paymentsByStatus}
            centerLabel={LABELS.analyticsPaymentsTotal}
          />
        </AnalyticsChartEntrance>
        <AnalyticsChartEntrance>
          <AnalyticsRatingChart data={data.ratingDistribution} />
        </AnalyticsChartEntrance>
      </div>

      <div className={styles.gridTwoCol}>
        <AnalyticsRankedList
          title={LABELS.analyticsTopVendors}
          items={topVendorItems}
        />
        <AnalyticsRankedList
          title={LABELS.analyticsTopCategories}
          items={topCategoryItems}
        />
      </div>

      {data.topProducts && data.fulfillmentSLA && (
        <div className={styles.gridVolumeStatus}>
          <div className={styles.colVolume}>
            <VendorTopProductsCard topProducts={data.topProducts} />
          </div>
          <div className={styles.colStatus}>
            <VendorFulfillmentSlaCard sla={data.fulfillmentSLA} />
          </div>
        </div>
      )}

      <p className={styles.footerText}>
        <Package className={styles.footerIcon} aria-hidden />
        {LABELS.analyticsVsPriorPeriod}
      </p>
    </>
  );
});
