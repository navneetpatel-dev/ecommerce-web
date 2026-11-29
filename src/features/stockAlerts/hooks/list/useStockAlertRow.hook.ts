import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { StockAlertRowProps } from "../../components/list/StockAlertRow.component";

export function useStockAlertRow({ alert, onStop }: StockAlertRowProps) {
  const options = Object.entries(alert.options)
    .map(([name, value]) => `${name}: ${value}`)
    .join("; ");
  const asked = formatLabel(LABELS.stockAlertAsked, {
    date: formatDate(alert.createdAt),
  });
  return {
    href: PATHS.product(alert.product.slug),
    detail: [options, asked].filter(Boolean).join(" · "),
    stopName: formatLabel(LABELS.stockAlertStopNamed, {
      name: alert.product.name,
    }),
    handleStop: () => onStop(alert),
  };
}
