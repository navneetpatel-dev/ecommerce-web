import { cn } from "@/shared/utils/dom/cn";
import { fitFigureStyle } from "@/shared/utils/display/fitFigure";
import { analyticsStyles } from "../../styles/analytics/analyticsComponents.styles";

interface MetricCardProps {
  label: string;
  value: string;
  highlight?: boolean;
}

export function MetricCard({
  label,
  value,
  highlight = false,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        analyticsStyles.metricCardBase,
        highlight && analyticsStyles.metricCardHighlight,
      )}
    >
      <p className={analyticsStyles.metricCardTitle}>{label}</p>
      <p
        className={cn(
          analyticsStyles.metricCardValue,
          highlight && analyticsStyles.metricCardValueHighlight,
        )}
        style={fitFigureStyle(value)}
      >
        {value}
      </p>
    </div>
  );
}
