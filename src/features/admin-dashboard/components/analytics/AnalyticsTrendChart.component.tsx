"use client";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatRevenueTick } from "../../utils/analytics/analyticsFormat";
import { AnalyticsSegments } from "@/shared/components/analytics/AnalyticsSegments.component";
import { analyticsControlsStyles as controls } from "@/shared/styles/analytics/analyticsControls.styles";
import {
  useAnalyticsTrendChart,
  type AnalyticsTrendChartProps,
} from "../../hooks/analytics/useAnalyticsTrendChart.hook";
import { AnalyticsTrendTooltip } from "./AnalyticsTrendTooltip.component";
import { analyticsStyles } from "../../styles/analytics/analyticsComponents.styles";

export function AnalyticsTrendChart(props: AnalyticsTrendChartProps) {
  const {
    colors,
    groupBy,
    options,
    setGroupBy,
    chartData,
    ticks,
    isEmpty,
    ordersDomainMax,
    tickFormatter,
    tooltipFormatter,
  } = useAnalyticsTrendChart(props);
  const isPhone = useMediaQuery("(width < 40rem)");

  return (
    <Card className={analyticsStyles.fullHeightCard}>
      <CardHeader className={controls.chartHeader}>
        <div className={controls.chartHeading}>
          <CardTitle className={analyticsStyles.cardTitleLg}>
            {LABELS.analyticsOrderTrend}
          </CardTitle>
          <CardDescription>{LABELS.analyticsOrderTrendHint}</CardDescription>
        </div>
        <AnalyticsSegments
          label={LABELS.analyticsGranularity}
          value={groupBy}
          options={options}
          onChange={setGroupBy}
          className={controls.granularity}
        />
      </CardHeader>
      <CardContent className={analyticsStyles.trendCardContent}>
        {isEmpty ? (
          <p className={analyticsStyles.trendEmpty}>
            {LABELS.analyticsEmptyChart}
          </p>
        ) : (
          <div
            role="img"
            aria-label={formatLabel(LABELS.chartAriaLabel, {
              title: LABELS.analyticsOrderTrend,
            })}
            className={analyticsStyles.trendChartContainer}
          >
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <ComposedChart
                data={chartData}
                margin={{
                  top: 12,
                  right: isPhone ? 8 : 12,
                  left: 0,
                  bottom: 4,
                }}
                barCategoryGap="18%"
              >
                <CartesianGrid
                  stroke={colors.line}
                  strokeDasharray="3 6"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  ticks={ticks}
                  tickFormatter={tickFormatter}
                  tick={{ fill: colors.inkMuted, fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: colors.line }}
                  interval="preserveStartEnd"
                  height={28}
                  padding={{ left: 8, right: 8 }}
                />
                <YAxis
                  yAxisId="orders"
                  domain={[0, ordersDomainMax]}
                  tick={{ fill: colors.inkMuted, fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={32}
                  allowDecimals={false}
                />
                <YAxis
                  yAxisId="revenue"
                  orientation="right"
                  tick={{ fill: colors.inkFaint, fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={isPhone ? 40 : 48}
                  tickFormatter={formatRevenueTick}
                />
                <Tooltip
                  cursor={{ fill: colors.brandSubtle, opacity: 0.35 }}
                  content={
                    <AnalyticsTrendTooltip formatDate={tooltipFormatter} />
                  }
                />
                <Legend
                  verticalAlign={isPhone ? "bottom" : "top"}
                  align={isPhone ? "center" : "right"}
                  iconType="circle"
                  wrapperStyle={{
                    paddingBottom: isPhone ? 0 : 8,
                    paddingTop: isPhone ? 8 : undefined,
                    fontSize: 12,
                    color: colors.inkMuted,
                  }}
                />
                <Bar
                  yAxisId="orders"
                  dataKey="count"
                  name={LABELS.analyticsOrdersSeries}
                  fill={colors.brand}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={22}
                />
                <Line
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="revenue"
                  name={LABELS.analyticsRevenueSeries}
                  stroke={colors.success}
                  strokeWidth={2.25}
                  dot={chartData.length === 1}
                  activeDot={{ r: 4, fill: colors.success, strokeWidth: 0 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
