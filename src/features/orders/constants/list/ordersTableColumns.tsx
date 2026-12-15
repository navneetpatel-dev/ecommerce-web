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
import { getOrderItemsLabel } from "../../utils/list/orderItemsLabel";
import {
  displayLabel,
  effectivePaymentStatus,
} from "../../utils/list/orderStatusDisplay.utils";

export const ORDER_COLUMNS: DataTableColumn<Order>[] = [
  {
    id: "order",
    header: LABELS.ordersColumnOrder,
    mobileSortValue: (order) => shortOrderId(order.id),
    exportValue: (order) =>
      [`#${shortOrderId(order.id)}`, order.subOrders?.[0]?.taxInvoiceNumber]
        .filter(Boolean)
        .join("\n"),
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
    exportValue: (order) => {
      const { summary, counts } = getOrderItemsLabel(order);
      return `${summary}\n${counts}`;
    },
    headerClassName: ORDERS_LIST_STYLES.colItemsHeader,
    className: ORDERS_LIST_STYLES.colItemsCell,
    truncate: false,
    cell: (order) => <OrderItemsTableCell order={order} />,
  },
  {
    id: "total",
    header: LABELS.ordersColumnTotal,
    mobileSortValue: (order) => order.totalAmount,
    exportValue: (order) => formatInr(order.totalAmount),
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
    exportValue: (order) => {
      const payment = effectivePaymentStatus(order.status, order.paymentStatus);
      const status = displayLabel("order", order.status, "compact");
      return payment
        ? `${status}\n${displayLabel("payment", payment, "compact")}`
        : status;
    },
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
    excludeFromExport: true,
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
