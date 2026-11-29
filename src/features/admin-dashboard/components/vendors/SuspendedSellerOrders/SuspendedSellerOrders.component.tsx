"use client";

import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { useSuspendedSellerOrders } from "../../../hooks/vendors/useSuspendedSellerOrders.hook";
import { suspendedOrdersStyles as styles } from "../../../styles/vendors/suspendedOrders.styles";
import { SuspendedOrdersBody } from "./SuspendedOrdersBody.component";

/** On a suspended vendor's page: the orders only the platform can now finish. */
export function SuspendedSellerOrders({ vendorId }: { vendorId: string }) {
  const orders = useSuspendedSellerOrders(vendorId);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{LABELS.suspendedOrdersTitle}</h2>
      {orders.loading ? (
        <Skeleton className={styles.loading} />
      ) : (
        <SuspendedOrdersBody
          failed={orders.failed}
          parts={orders.parts}
          onChanged={orders.reload}
        />
      )}
    </section>
  );
}
