"use client";

import { Truck } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { ViewDetailsDialog } from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { LABELS } from "@/shared/constants/labels";
import type { AdminDataRow } from "../../../hooks/shared/useAdminDataList.hook";
import { useAdminOrderShipmentAction } from "../../../hooks/orders/useAdminOrderShipmentAction.hook";
import { adminOrderShipmentActionStyles as styles } from "../../../styles/orders/adminOrderShipmentAction.styles";
import { AdminOrderShipmentList } from "./AdminOrderShipmentList.component";

interface AdminOrderShipmentActionProps {
  row: AdminDataRow;
  onStatusUpdated: () => void;
}

export function AdminOrderShipmentAction({
  row,
  onStatusUpdated,
}: AdminOrderShipmentActionProps) {
  const shipment = useAdminOrderShipmentAction(row);

  return (
    <ViewDetailsDialog
      open={shipment.open}
      onOpenChange={shipment.handleOpenChange}
      trigger={
        <RowActionButton
          icon={Truck}
          label={LABELS.viewShipment}
          onClick={shipment.handleOpen}
        />
      }
      icon={Truck}
      title={LABELS.shipmentDetails}
      description={LABELS.shipmentDetailsHint}
      size="xl"
      hideFooter
    >
      <AdminOrderShipmentList
        orderId={shipment.orderId}
        shipments={shipment.shipments}
        isLoading={shipment.isLoading}
        isEmpty={shipment.isEmpty}
        retryingSubOrderId={shipment.retryingSubOrderId}
        onRetryRefund={shipment.handleRetryRefund}
        onStatusUpdated={onStatusUpdated}
      />
      {shipment.retryError ? (
        <p className={styles.refundFailedText}>{shipment.retryError}</p>
      ) : null}
    </ViewDetailsDialog>
  );
}
