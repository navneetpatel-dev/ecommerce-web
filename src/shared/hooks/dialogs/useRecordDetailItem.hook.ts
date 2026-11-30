import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { DisplayAmountInput } from "@/shared/utils/formatting/displayAmount";
import { relatedItem } from "@/shared/utils/formatting/recordRelations";

export function useRecordDetailItem(item: Record<string, unknown>) {
  const summary = relatedItem(
    item,
    typeof item.id === "string" ? item.id : "",
    "Item",
  );
  const remaining = Object.fromEntries(
    Object.entries(item).filter(([key]) => key !== "id"),
  );
  const price = item.displayUnitPrice ?? item.unitPrice ?? item.price;
  const total = item.lineTotal ?? item.total;
  const quantity =
    item.quantity == null ? null : `Qty: ${String(item.quantity)}`;
  const priceLabel =
    price == null ? null : formatInr(price as DisplayAmountInput);
  const meta = [quantity, priceLabel].filter(Boolean).join(" × ");
  const totalLabel =
    total == null ? null : formatInr(total as DisplayAmountInput);
  return {
    summary,
    remaining,
    meta,
    totalLabel,
    hasDetails: Object.keys(remaining).length > 0,
  };
}
