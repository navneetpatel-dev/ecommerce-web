import { Badge } from "@/shared/components/ui/badge";
import type { StockRow } from "@/shared/api/inventory.api";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { STOCK_LEVEL_BADGES } from "../constants/stockViews";
import { inventoryStyles as styles } from "../styles/inventory.styles";

/** The product, with the option's SKU, choices and the listing's status under it. */
export function StockProductCell({ row }: { row: StockRow }) {
  const detail = [row.sku, row.options, formatStatusLabel(row.productStatus)]
    .filter(Boolean)
    .join(" · ");
  return (
    <>
      <span className={styles.productName}>{row.productName}</span>
      <span className={styles.productDetail}>{detail}</span>
    </>
  );
}

export function StockLevelBadge({ row }: { row: StockRow }) {
  const badge = STOCK_LEVEL_BADGES[row.stockLevel];
  return <Badge variant={badge.variant}>{badge.label}</Badge>;
}
