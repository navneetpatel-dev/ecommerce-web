import type { Order } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { countOrderItems, orderItemSummary } from "../detail/format";

export function getOrderItemsLabel(order: Order) {
  const itemCount = order.itemCount ?? countOrderItems(order);
  const vendorCount = order.sellerCount ?? order.subOrders?.length ?? 0;
  const sellerText =
    vendorCount === 1 ? LABELS.sellerSingular : LABELS.sellerPlural;
  const itemText = itemCount === 1 ? LABELS.itemSingular : LABELS.itemPlural;

  return {
    summary: order.itemSummary ?? orderItemSummary(order),
    counts: `${vendorCount} ${sellerText} · ${itemCount} ${itemText}`,
  };
}
