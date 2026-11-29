import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { LOW_STOCK_THRESHOLD } from "../../constants/card/card";

/** Whether the "Only N left" nudge applies: the only time a shopper is told a number. */
export const isRunningLow = (stock: number): boolean =>
  stock > 0 && stock <= LOW_STOCK_THRESHOLD;

/** What a shopper is told about stock: out, "Only N left" near the end, else just in stock. */
export function shopperStockText(stock: number): string {
  if (stock <= 0) return LABELS.outOfStock;
  return isRunningLow(stock)
    ? formatLabel(LABELS.onlyLeft, { count: stock })
    : LABELS.inStock;
}
