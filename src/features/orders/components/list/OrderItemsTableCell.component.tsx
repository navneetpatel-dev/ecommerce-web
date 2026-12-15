import { memo } from "react";
import type { Order } from "@/shared/api/types";
import { getOrderItemsLabel } from "../../utils/list/orderItemsLabel";
import { ORDERS_LIST_STYLES } from "../../styles/list/ordersList.styles";

interface OrderItemsTableCellProps {
  order: Order;
}

export const OrderItemsTableCell = memo(function OrderItemsTableCell({
  order,
}: OrderItemsTableCellProps) {
  const { summary, counts } = getOrderItemsLabel(order);

  return (
    <div className={ORDERS_LIST_STYLES.itemsCell}>
      <p className={ORDERS_LIST_STYLES.itemsSummary}>{summary}</p>
      <p className={ORDERS_LIST_STYLES.itemsCountText}>{counts}</p>
    </div>
  );
});
