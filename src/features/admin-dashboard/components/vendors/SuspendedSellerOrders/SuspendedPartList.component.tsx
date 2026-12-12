import { suspendedOrdersStyles as styles } from "../../../styles/vendors/suspendedOrders.styles";
import { SellerPartActions } from "../../orders/SellerPartActions/SellerPartActions.component";

interface SuspendedPartListProps {
  parts: Array<{
    id: string;
    orderId: string;
    status: string;
    reference: string;
    detail: string;
  }>;
  onChanged: () => void;
}

export function SuspendedPartList({
  parts,
  onChanged,
}: SuspendedPartListProps) {
  return (
    <ul className={styles.list}>
      {parts.map((part) => (
        <li key={part.id} className={styles.item}>
          <span className={styles.reference}>{part.reference}</span>
          <span className={styles.detail}>{part.detail}</span>
          <SellerPartActions
            orderId={part.orderId}
            subOrderId={part.id}
            status={part.status}
            onChanged={onChanged}
          />
        </li>
      ))}
    </ul>
  );
}
