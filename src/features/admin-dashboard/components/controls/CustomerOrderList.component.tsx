import { vendorPerformanceStyles as styles } from "../../styles/controls/vendorPerformance.styles";
import type { Order } from "@/shared/api/types";
import { CustomerOrderItem } from "./CustomerOrderItem.component";

/** The rows of a customer's orders, each with the actions that apply to it. */
export function CustomerOrderList({
  orders,
  customerId,
}: {
  orders: Order[];
  customerId: string;
}) {
  return (
    <ul className={styles.strikeList}>
      {orders.map((order) => (
        <CustomerOrderItem
          key={order.id}
          order={order}
          customerId={customerId}
        />
      ))}
    </ul>
  );
}
