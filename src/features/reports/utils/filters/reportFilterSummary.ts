import { LABELS } from "@/shared/constants/labels";
import type { ReportCatalogItem } from "../../api/table/reportsEngine.api";

interface ReportFilterValues {
  selectedItem?: ReportCatalogItem;
  from: string;
  to: string;
  vendorId: string;
  categoryId: string;
  status: string;
}

/** How many report filters are set, and the one-line summary shown when they are folded. */
export function reportFilterSummary({
  selectedItem,
  from,
  to,
  vendorId,
  categoryId,
  status,
}: ReportFilterValues) {
  // Dates set for an earlier report do nothing on one that shows the present.
  const dates = selectedItem?.currentOnly ? [] : [from, to];
  const activeCount = [...dates, vendorId, categoryId, status].filter((v) =>
    v.trim(),
  ).length;
  const summaryText = [
    selectedItem?.label ?? "",
    dates.some(Boolean) ? `${from || "…"} – ${to || "…"}` : "",
    vendorId ? LABELS.reportVendor : "",
    categoryId ? LABELS.reportCategory : "",
    status ? `${LABELS.reportFilterSummaryStatus}: ${status}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return { activeCount, summaryText };
}
