import type { StockRow } from "@/shared/api/inventory.api";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";

export function stockProductDetails(row: StockRow): string {
  return [row.sku, row.options, formatStatusLabel(row.productStatus)]
    .filter(Boolean)
    .join(" · ");
}
