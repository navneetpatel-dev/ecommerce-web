import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { ORDER_STATUS } from "@/shared/constants/statuses";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { Order } from "@/shared/api/types";
import { vendorPerformanceStyles as styles } from "../../styles/controls/vendorPerformance.styles";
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
    <li className={styles.strikeItem}>
      <div className={styles.strikeHead}>
        <span className={styles.strikeTitle}>
          {formatLabel(copy.line, {
            ref: order.orderReference ?? order.id.slice(0, 8).toUpperCase(),
            items: order.itemCount ?? 0,
          })}
        </span>
        <StatusBadge status={order.status} />
      </div>
      <p className={styles.strikeMeta}>
        {formatDateTime(order.createdAt)} · {formatInr(order.totalAmount)}
      </p>
      {CANCELLABLE.includes(order.status) ? (
        <CustomerOrderCancelAction customerId={customerId} orderId={order.id} />
      ) : null}
    </li>
  );
}
