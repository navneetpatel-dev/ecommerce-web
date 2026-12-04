import { formatWorkspaceDate as shortAnalyticsDate } from "@/shared/utils/formatting/workspaceDateRange";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { DisplayAmountInput } from "@/shared/utils/formatting/displayAmount";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { LABELS } from "@/shared/constants/labels";

export function formatAnalyticsInr(value: DisplayAmountInput): string {
  return formatInr(value);
}

export function formatAnalyticsPercent(value: number): string {
  return formatLabel(LABELS.percentValue, { value: String(value) });
}

export function formatGrowthLabel(value: number): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${formatAnalyticsPercent(value)}`;
}

export { shortAnalyticsDate };

export function fullAnalyticsDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

type TrendPoint = { date: string; count: number; revenue?: number | null };

/** Fill missing calendar days so the trend chart stays evenly spaced. */
export function fillAnalyticsTrendDays(
  points: TrendPoint[],
  range: { from: string; to: string },
): Array<{ date: string; count: number; revenue: number; label: string }> {
  const byDate = new Map(
    points.map((point) => [
      point.date,
      {
        date: point.date,
        count: Number(point.count ?? 0),
        revenue: Number(point.revenue ?? 0),
      },
    ]),
  );

  const start = new Date(`${range.from}T00:00:00Z`);
  const end = new Date(`${range.to}T00:00:00Z`);

  const filled: Array<{
    date: string;
    count: number;
    revenue: number;
    label: string;
  }> = [];
  for (
    let cursor = new Date(start);
    cursor <= end;
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  ) {
    const key = cursor.toISOString().slice(0, 10);
    const point = byDate.get(key) ?? { date: key, count: 0, revenue: 0 };
    filled.push({ ...point, label: shortAnalyticsDate(key) });
  }
  return filled;
}

/** Keep inactive calendar months in the selected window visible on the axis. */
export function fillAnalyticsTrendMonths(
  points: TrendPoint[],
  range: { from: string; to: string },
) {
  const byDate = new Map(points.map((point) => [point.date, point]));
  const start = new Date(`${range.from.slice(0, 7)}-01T00:00:00Z`);
  const end = new Date(`${range.to.slice(0, 7)}-01T00:00:00Z`);
  const filled = [];
  for (
    let cursor = new Date(start);
    cursor <= end;
    cursor.setUTCMonth(cursor.getUTCMonth() + 1)
  ) {
    const date = cursor.toISOString().slice(0, 10);
    const point = byDate.get(date);
    filled.push({
      date,
      count: point?.count ?? 0,
      revenue: point?.revenue ?? 0,
    });
  }
  return filled;
}

/** Evenly spaced tick indexes for readable X-axis labels. */
export function pickTrendTickIndexes(length: number, maxTicks = 7): number[] {
  if (length <= 0) return [];
  if (length <= maxTicks) return Array.from({ length }, (_, index) => index);
  const last = length - 1;
  const indexes = new Set<number>([0, last]);
  for (let i = 1; i < maxTicks - 1; i += 1) {
    indexes.add(Math.round((i * last) / (maxTicks - 1)));
  }
  return [...indexes].sort((a, b) => a - b);
}

/** Nothing to draw: no orders and no revenue. */
export function isTrendEmpty(
  points: Array<{ count: number; revenue: number }>,
): boolean {
  return points.every((point) => point.count === 0 && point.revenue === 0);
}

/** Compact rupee tick for the revenue axis: 1500 → 2k, 250000 → 3L. */
export function formatRevenueTick(value: number): string {
  if (value >= 100000) return `${Math.round(value / 100000)}L`;
  if (value >= 1000) return `${Math.round(value / 1000)}k`;
  return String(value);
}
