"use client";

import { PackageX } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { useSuspendedSellerOrders } from "../../../hooks/vendors/useSuspendedSellerOrders.hook";
import { suspendedOrdersStyles as styles } from "../../../styles/vendors/suspendedOrders.styles";
import { AdminPager } from "../../controls/AdminPager.component";
import { AdminSectionCard } from "../../controls/AdminSectionCard.component";
import { SuspendedOrdersBody } from "./SuspendedOrdersBody.component";

/** On a suspended vendor's page: the orders only the platform can now finish. */
export function SuspendedSellerOrders({ vendorId }: { vendorId: string }) {
  const orders = useSuspendedSellerOrders(vendorId);

  return (
    <AdminSectionCard
      id={`suspended-orders-${vendorId}`}
      title={LABELS.suspendedOrdersTitle}
      icon={PackageX}
      errorFallback={LABELS.suspendedOrdersFailed}
    >
      {orders.loading ? (
        <Skeleton className={styles.loading} />
      ) : (
        <SuspendedOrdersBody
          failed={orders.failed}
          parts={orders.parts}
          onChanged={orders.reload}
        />
      )}
      <AdminPager
        page={orders.page}
        totalPages={orders.totalPages}
        onPrevious={orders.goPrevious}
        onNext={orders.goNext}
        disabled={orders.fetching}
      />
    </AdminSectionCard>
  );
}
