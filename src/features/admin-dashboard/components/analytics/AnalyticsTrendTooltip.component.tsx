import { LABELS } from "@/shared/constants/labels";
import { formatAnalyticsInr } from "../../utils/analytics/analyticsFormat";
import { analyticsStyles } from "../../styles/analytics/analyticsComponents.styles";

type TooltipPayloadItem = {
  dataKey?: string | number;
  value?: number | string;
  color?: string;
  name?: string;
};

interface AnalyticsTrendTooltipProps {
  active?: boolean;
  label?: string;
  payload?: TooltipPayloadItem[];
  formatDate: (date: string) => string;
}

/** Recharts tooltip content for AnalyticsTrendChart's orders/revenue series. */
export function AnalyticsTrendTooltip({
  active,
  label,
  payload,
  formatDate,
}: AnalyticsTrendTooltipProps) {
  if (!active || !payload?.length || !label) return null;

  const title = formatDate(label);

  return (
    <div className={analyticsStyles.tooltipBox}>
      <p className={analyticsStyles.tooltipTitle}>{title}</p>
      <ul className={analyticsStyles.tooltipList}>
        {payload.map((entry) => {
          const key = String(entry.dataKey ?? "");
          const isRevenue = key === "revenue";
          return (
            <li key={key} className={analyticsStyles.tooltipItem}>
              <span className={analyticsStyles.tooltipSeries}>
                <span
                  className={analyticsStyles.tooltipDot}
                  style={{ background: entry.color }}
                  aria-hidden
                />
                {isRevenue
                  ? LABELS.analyticsRevenueSeries
                  : LABELS.analyticsOrdersSeries}
              </span>
              <span className={analyticsStyles.tooltipValue}>
                {isRevenue
                  ? formatAnalyticsInr(entry.value)
                  : (entry.value ?? LABELS.emptyCell)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
