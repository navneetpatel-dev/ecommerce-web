"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/components/ui/card";
import type { VendorAnalytics } from "@/shared/api/types";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { vendorDashboardWidgetsLabels } from "@/shared/constants/labels/vendorDashboardWidgets";
import { vendorFulfillmentSlaStyles } from "../../styles/analytics/vendorAnalyticsWidgets.styles";

interface VendorFulfillmentSlaCardProps {
  sla: VendorAnalytics["fulfillmentSLA"];
}

/** On-time vs. late delivery share for the vendor analytics dashboard. */
export function VendorFulfillmentSlaCard({
  sla,
}: VendorFulfillmentSlaCardProps) {
  const { targetHours, deliveredCount, onTimePercent, latePercent } = sla;
  const description = formatLabel(
    vendorDashboardWidgetsLabels.vendorAnalyticsFulfillmentSlaHint,
    {
      hours: String(targetHours),
      count: String(deliveredCount),
    },
  );
  const onTime = onTimePercent?.toFixed(1);
  const late = latePercent?.toFixed(1);
  const progress =
    onTimePercent == null ? undefined : { width: `${onTimePercent}%` };
  return (
    <Card>
      <CardHeader className={vendorFulfillmentSlaStyles.cardHeader}>
        <CardTitle className={vendorFulfillmentSlaStyles.cardTitle}>
          {vendorDashboardWidgetsLabels.vendorAnalyticsFulfillmentSla}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className={vendorFulfillmentSlaStyles.cardContent}>
        {onTime == null || late == null ? (
          <p className={vendorFulfillmentSlaStyles.metricLabel}>
            {vendorDashboardWidgetsLabels.vendorAnalyticsNoDeliveries}
          </p>
        ) : (
          <>
            <div className={vendorFulfillmentSlaStyles.row}>
              <span className={vendorFulfillmentSlaStyles.metricLabel}>
                {vendorDashboardWidgetsLabels.vendorAnalyticsOnTime}
              </span>
              <span className={vendorFulfillmentSlaStyles.onTimeValue}>
                {onTime}%
              </span>
            </div>
            <div className={vendorFulfillmentSlaStyles.progressBarWrapper}>
              <div
                className={vendorFulfillmentSlaStyles.progressBarFill}
                style={progress}
              />
            </div>
            <div className={vendorFulfillmentSlaStyles.row}>
              <span className={vendorFulfillmentSlaStyles.metricLabel}>
                {vendorDashboardWidgetsLabels.vendorAnalyticsLate}
              </span>
              <span className={vendorFulfillmentSlaStyles.lateValue}>
                {late}%
              </span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
