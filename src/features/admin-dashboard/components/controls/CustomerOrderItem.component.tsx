import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { ORDER_STATUS } from "@/shared/constants/statuses";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { Order } from "@/shared/api/types";
import { customerOrdersStyles as styles } from "../../styles/controls/customerOrders.styles";
import { CustomerOrderCancelAction } from "./CustomerOrderCancelAction.component";

const copy = adminControlsLabels.orders;
export const orderKey = (order: Order) => order.id;

const CANCELLABLE: string[] = [ORDER_STATUS.PENDING, ORDER_STATUS.CONFIRMED];

export function CustomerOrderItem({
  order,
  customerId,
}: {
  order: Order;
  customerId: string;
}) {
  return (
    <li className={styles.card}>
      <div className={styles.info}>
        <p className={styles.title}>
          {formatLabel(copy.line, {
            ref: order.orderReference ?? order.id.slice(0, 8).toUpperCase(),
            items: order.itemCount ?? 0,
          })}
        </p>
        <p className={styles.date}>{formatDateTime(order.createdAt)}</p>
        <p className={styles.total}>{formatInr(order.totalAmount)}</p>
      </div>
      <div className={styles.side}>
        <StatusBadge status={order.status} />
        {CANCELLABLE.includes(order.status) ? (
          <CustomerOrderCancelAction
            customerId={customerId}
            orderId={order.id}
          />
        ) : null}
      </div>
    </li>
  );
}
