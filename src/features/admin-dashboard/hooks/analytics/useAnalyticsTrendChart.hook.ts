"use client";

import { useMemo } from "react";
import { useAnalyticsGranularity } from "@/shared/hooks/analytics/useAnalyticsGranularity.hook";
import { useChartThemeColors } from "@/shared/hooks/theme/useChartThemeColors.hook";
import { formatAnalyticsMonth } from "@/shared/utils/analytics/analyticsTrendDate";
import {
  fillAnalyticsTrendDays,
  fillAnalyticsTrendMonths,
  fullAnalyticsDate,
  isTrendEmpty,
  pickTrendTickIndexes,
  shortAnalyticsDate,
} from "../../utils/analytics/analyticsFormat";

interface Point {
  date: string;
  count: number;
  revenue?: number;
}

export interface AnalyticsTrendChartProps {
  data: Point[];
  monthlyData?: Point[];
  range: { from: string; to: string };
}

export function useAnalyticsTrendChart({
  data,
  monthlyData,
  range,
}: AnalyticsTrendChartProps) {
  const colors = useChartThemeColors();
  const { groupBy, options, setGroupBy } = useAnalyticsGranularity(
    monthlyData !== undefined,
  );
  const chartData = useMemo(
    () =>
      groupBy === "month" && monthlyData
        ? fillAnalyticsTrendMonths(monthlyData, range)
        : fillAnalyticsTrendDays(data, range),
    [data, monthlyData, range, groupBy],
  );
  const ticks = pickTrendTickIndexes(chartData.length, 7).map(
    (index) => chartData[index].date,
  );
  const maxOrders = Math.max(...chartData.map((point) => point.count), 0);

  return {
    colors,
    groupBy,
    options,
    setGroupBy,
    chartData,
    ticks,
    isEmpty: isTrendEmpty(chartData),
    ordersDomainMax: Math.max(4, Math.ceil(maxOrders * 1.25)),
    tickFormatter:
      groupBy === "month" ? formatAnalyticsMonth : shortAnalyticsDate,
    tooltipFormatter:
      groupBy === "month" ? formatAnalyticsMonth : fullAnalyticsDate,
  };
}
