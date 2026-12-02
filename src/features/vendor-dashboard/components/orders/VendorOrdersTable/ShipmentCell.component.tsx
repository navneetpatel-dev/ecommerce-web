import { memo } from "react";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import type { SubOrderRow } from "../../../types/orders/vendorOrders.types";
import { formatCodAmountLabel } from "@/features/orders";
import { VENDOR_ORDERS_TABLE_STYLES } from "../../../styles/orders/vendorOrdersTable.styles";
import { redeliveryStatusLabel } from "@/shared/utils/orders/redeliveryStatusLabel";

interface ShipmentCellProps {
  row: SubOrderRow;
}

export const ShipmentCell = memo(function ShipmentCell({
  row,
}: ShipmentCellProps) {
  const shipment = row.subOrder.shipment;
  if (!shipment) {
    return (
      <span className={VENDOR_ORDERS_TABLE_STYLES.mutedText}>
        {LABELS.notShippedYet}
      </span>
    );
  }

  const codLabel = formatCodAmountLabel(shipment, "COD");
  const redeliveryLabel = redeliveryStatusLabel(shipment);

  return (
    <div className={VENDOR_ORDERS_TABLE_STYLES.shipmentStack}>
      <StatusBadge status={shipment.status} />
      {codLabel ? (
        <p className={VENDOR_ORDERS_TABLE_STYLES.mutedText}>{codLabel}</p>
      ) : null}
      {redeliveryLabel ? (
        <p className={VENDOR_ORDERS_TABLE_STYLES.mutedText}>
          {redeliveryLabel}
        </p>
      ) : null}
    </div>
  );
});
