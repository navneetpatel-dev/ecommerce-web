import { ChevronRight } from "lucide-react";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { LABELS } from "@/shared/constants/labels";
import type { Order } from "@/shared/api/types";
import { type DataTableColumn } from "@/shared/components/DataTable";
import { OrderStatusGroup } from "../../components/list/OrderStatusGroup.component";
import { OrderItemsTableCell } from "../../components/list/OrderItemsTableCell.component";
import { OrderReferenceCell } from "../../components/list/OrderReferenceCell.component";
import {
  countOrderItems,
  formatInr,
  formatOrderDate,
  shortOrderId,
} from "../../utils/detail/format";
import { ORDERS_LIST_STYLES } from "../../styles/list/ordersList.styles";

export const ORDER_COLUMNS: DataTableColumn<Order>[] = [
  {
    id: "order",
    header: LABELS.ordersColumnOrder,
    mobileSortValue: (order) => shortOrderId(order.id),
    headerClassName: ORDERS_LIST_STYLES.colOrderHeader,
    className: ORDERS_LIST_STYLES.colOrderCell,
    truncate: false,
    cell: (order) => <OrderReferenceCell order={order} />,
  },
  {
    id: "placed",
    header: LABELS.ordersColumnPlaced,
    mobileSortValue: (order) => Date.parse(order.createdAt),
    headerClassName: ORDERS_LIST_STYLES.colPlacedHeader,
    className: ORDERS_LIST_STYLES.colPlacedCell,
    cell: (order) => formatOrderDate(order.createdAt),
  },
  {
    id: "items",
    header: LABELS.ordersColumnItems,
    mobileSortValue: (order) => order.itemCount ?? countOrderItems(order),
    headerClassName: ORDERS_LIST_STYLES.colItemsHeader,
    className: ORDERS_LIST_STYLES.colItemsCell,
    truncate: false,
    cell: (order) => <OrderItemsTableCell order={order} />,
  },
  {
    id: "total",
    header: LABELS.ordersColumnTotal,
    mobileSortValue: (order) => order.totalAmount,
    headerClassName: ORDERS_LIST_STYLES.colTotalHeader,
    className: ORDERS_LIST_STYLES.colTotalCell,
    hideOnMobile: true,
    cell: (order) => (
      <span className={ORDERS_LIST_STYLES.totalAmount}>
        {formatInr(order.totalAmount)}
      </span>
    ),
  },
  {
    id: "status",
    header: LABELS.ordersColumnStatus,
    mobileSortValue: (order) => formatStatusLabel(order.status),
    headerClassName: ORDERS_LIST_STYLES.colStatusHeader,
    className: ORDERS_LIST_STYLES.colStatusCell,
    truncate: false,
    cell: (order) => (
      <OrderStatusGroup
        orderStatus={order.status}
        paymentStatus={order.paymentStatus}
        density="compact"
      />
    ),
  },
  {
    id: "open",
    header: (
      <span className={ORDERS_LIST_STYLES.srOnly}>
        {LABELS.ordersColumnOpen}
      </span>
    ),
    headerClassName: ORDERS_LIST_STYLES.colOpenHeader,
    className: ORDERS_LIST_STYLES.colOpenCell,
    hideOnMobile: true,
    truncate: false,
    cell: () => (
      <ChevronRight
        className={ORDERS_LIST_STYLES.openIcon}
        strokeWidth={1.5}
        aria-hidden
      />
    ),
  },
];
