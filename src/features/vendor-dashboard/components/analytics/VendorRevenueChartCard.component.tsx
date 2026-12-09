"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/components/ui/card";
import { vendorDashboardWidgetsLabels } from "@/shared/constants/labels/vendorDashboardWidgets";
import { LABELS } from "@/shared/constants/labels";
import { AnalyticsSegments } from "@/shared/components/analytics/AnalyticsSegments.component";
import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import { useAnalyticsGranularity } from "@/shared/hooks/analytics/useAnalyticsGranularity.hook";
import { analyticsControlsStyles as controls } from "@/shared/styles/analytics/analyticsControls.styles";
import {
  formatAnalyticsDay,
  formatAnalyticsMonth,
} from "@/shared/utils/analytics/analyticsTrendDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { useChartThemeColors } from "@/shared/hooks/theme/useChartThemeColors.hook";
import { vendorRevenueChartStyles } from "../../styles/analytics/vendorAnalyticsWidgets.styles";

interface RevenuePoint {
  date: string;
  amount: number;
}

interface VendorRevenueChartCardProps {
  chartData: RevenuePoint[];
  monthlyData?: RevenuePoint[];
  colors: ReturnType<typeof useChartThemeColors>;
}

function RevenueTooltip({
  active,
  label,
  payload,
  formatDate,
}: {
  active?: boolean;
  label?: string;
  payload?: { value?: number }[];
  formatDate: (date: string) => string;
}) {
  if (!active || !payload?.length || !label) return null;
  const formattedValue = formatInr(payload[0]?.value);
  return (
    <div className={vendorRevenueChartStyles.tooltipCard}>
      <p className={vendorRevenueChartStyles.tooltipLabel}>
        {formatDate(label)}
      </p>
      <p className={vendorRevenueChartStyles.tooltipValue}>{formattedValue}</p>
    </div>
  );
}

export function VendorRevenueChartCard({
  chartData,
  monthlyData,
  colors,
}: VendorRevenueChartCardProps) {
  const { groupBy, options, setGroupBy } = useAnalyticsGranularity(
    monthlyData !== undefined,
  );
  const isPhone = useMediaQuery("(width < 40rem)");
  const points = groupBy === "month" && monthlyData ? monthlyData : chartData;
  const formatDate =
    groupBy === "month" ? formatAnalyticsMonth : formatAnalyticsDay;
  const hasRevenue = points.some((point) => point.amount > 0);

  const emptyState = (
    <p className={vendorRevenueChartStyles.emptyChart}>
      {vendorDashboardWidgetsLabels.vendorAnalyticsEmptyChart}
    </p>
  );

  const chart = (
    <div
      role="img"
      aria-label={formatLabel(LABELS.chartAriaLabel, {
        title: vendorDashboardWidgetsLabels.vendorAnalyticsRevenueTrend,
      })}
      className={vendorRevenueChartStyles.chartContainer}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <LineChart
          data={points}
          margin={{ top: 12, right: isPhone ? 8 : 12, left: 0, bottom: 4 }}
        >
          <CartesianGrid
            stroke={colors.line}
            strokeDasharray="3 6"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            tick={{ fill: colors.inkMuted, fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: colors.line }}
            interval="preserveStartEnd"
            padding={{ left: 8, right: 8 }}
          />
          <YAxis
            tick={{ fill: colors.inkMuted, fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={isPhone ? 40 : 56}
            tickFormatter={(value: number) =>
              value >= 100000
                ? `${Math.round(value / 100000)}L`
                : value >= 1000
                  ? `${Math.round(value / 1000)}k`
                  : String(value)
            }
          />
          <Tooltip
            cursor={{ stroke: colors.brand, strokeWidth: 1 }}
            content={<RevenueTooltip formatDate={formatDate} />}
          />
          <Line
            type="monotone"
            dataKey="amount"
            stroke={colors.brand}
            strokeWidth={2.25}
            dot={points.length === 1}
            activeDot={{ r: 4, fill: colors.brand, strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  const chartOrEmptyState = hasRevenue ? chart : emptyState;

  return (
    <Card>
      <CardHeader className={controls.chartHeader}>
        <div className={controls.chartHeading}>
          <CardTitle className={vendorRevenueChartStyles.cardTitle}>
            {vendorDashboardWidgetsLabels.vendorAnalyticsRevenueTrend}
          </CardTitle>
          <CardDescription>
            {vendorDashboardWidgetsLabels.vendorAnalyticsRevenueTrendHint}
          </CardDescription>
        </div>
        <AnalyticsSegments
          label={LABELS.analyticsGranularity}
          value={groupBy}
          options={options}
          onChange={setGroupBy}
          className={controls.granularity}
        />
      </CardHeader>
      <CardContent className={vendorRevenueChartStyles.cardContent}>
        {chartOrEmptyState}
      </CardContent>
    </Card>
  );
}
