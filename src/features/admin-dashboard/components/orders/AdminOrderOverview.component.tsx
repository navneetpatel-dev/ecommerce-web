import type { Order } from "@/shared/api/types";
import {
  ViewDetailsFacts,
  ViewDetailsSection,
} from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";

export function AdminOrderOverview({ order }: { order: Order }) {
  const shipments = (order.subOrders ?? []).flatMap((part) =>
    part.shipment ? [part.shipment] : [],
  );
  const delivered = shipments.filter(
    (shipment) => shipment.status === "DELIVERED",
  ).length;
  return (
    <ViewDetailsSection title="Order overview">
      <ViewDetailsFacts
        summary
        facts={[
          { label: "Order total", value: formatInr(order.totalAmount) },
          { label: "Payment", value: formatStatusLabel(order.paymentStatus) },
          {
            label: "Shipments",
            value: shipments.length
              ? `${delivered} of ${shipments.length} delivered`
              : "—",
          },
        ]}
      />
    </ViewDetailsSection>
  );
}
