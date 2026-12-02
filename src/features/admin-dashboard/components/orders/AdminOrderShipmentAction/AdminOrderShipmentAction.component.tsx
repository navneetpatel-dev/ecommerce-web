"use client";

import { Truck } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import type { AdminDataRow } from "../../../hooks/shared/useAdminDataList.hook";
import { useAdminOrderShipmentAction } from "../../../hooks/orders/useAdminOrderShipmentAction.hook";
import { adminOrderShipmentActionStyles as styles } from "../../../styles/orders/adminOrderShipmentAction.styles";
import { AdminOrderShipmentList } from "./AdminOrderShipmentList.component";

interface AdminOrderShipmentActionProps {
  row: AdminDataRow;
}

export function AdminOrderShipmentAction({
  row,
}: AdminOrderShipmentActionProps) {
  const shipment = useAdminOrderShipmentAction(row);

  return (
    <AppDialog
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
      eyebrow="Order fulfillment"
      title={LABELS.shipmentDetails}
      description={LABELS.shipmentDetailsHint}
      size="xl"
      hideFooter
    >
      <AppDialogSection
        title="Shipments"
        hint="Tracking numbers, carrier status, and refund retries."
        icon={Truck}
      >
        <AdminOrderShipmentList
          orderId={shipment.orderId}
          shipments={shipment.shipments}
          isLoading={shipment.isLoading}
          isEmpty={shipment.isEmpty}
          retryingSubOrderId={shipment.retryingSubOrderId}
          onRetryRefund={shipment.handleRetryRefund}
        />
        {shipment.retryError ? (
          <p className={styles.refundFailedText}>{shipment.retryError}</p>
        ) : null}
      </AppDialogSection>
    </AppDialog>
  );
}
