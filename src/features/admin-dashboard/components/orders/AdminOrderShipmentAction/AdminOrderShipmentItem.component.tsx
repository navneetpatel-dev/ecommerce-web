import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { Download } from "lucide-react";
import { formatCodAmountLabel } from "@/features/orders";
import { useAdminSubOrderInvoice } from "../../../hooks/orders/useAdminSubOrderInvoice.hook";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { REFUND_STATUS } from "@/shared/constants/statuses";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { OrderShipmentSummary } from "@/shared/utils/orders/orderShipmentSummary";
import { adminOrderShipmentActionStyles as styles } from "../../../styles/orders/adminOrderShipmentAction.styles";
import { AdminShipmentStatusControl } from "./AdminShipmentStatusControl.component";
import { SellerPartActions } from "../SellerPartActions/SellerPartActions.component";

interface AdminOrderShipmentItemProps {
  orderId: string;
  shipment: OrderShipmentSummary;
  isRetrying: boolean;
  onRetryRefund: (subOrderId: string) => void;
  onStatusUpdated?: () => void;
}

export function AdminOrderShipmentItem({
  orderId,
  shipment,
  isRetrying,
  onRetryRefund,
  onStatusUpdated,
}: AdminOrderShipmentItemProps) {
  const { hasPermission } = usePermissions();
  const canRefund = hasPermission(PERMISSIONS.ORDER_REFUND);
  const trackingLabel = shipment.trackingNumber
    ? `${LABELS.shipmentTrackingNumber} ${shipment.trackingNumber}`
    : LABELS.notShippedYet;
  const refundFailed = shipment.refundStatus === REFUND_STATUS.FAILED;
  const refundLabel = LABELS.partRefundLabel.replace(
    "{amount}",
    formatInr(shipment.refundAmount),
  );
  const handleRetryRefund = () => onRetryRefund(shipment.id);
  const { downloadInvoice, downloadingInvoice } = useAdminSubOrderInvoice(
    shipment.id,
  );
  const canManagePart = ["PENDING", "CONFIRMED", "SHIPPED"].includes(
    shipment.subOrderStatus,
  );
  const codLabel = formatCodAmountLabel(shipment);

  return (
    <li data-dialog-section="surface" className={styles.itemCard}>
      <div className={styles.itemHeader}>
        <p className={styles.vendorName}>
          {shipment.vendorName || LABELS.shipment}
        </p>
        {shipment.status ? <StatusBadge status={shipment.status} /> : null}
      </div>
      <p className={styles.tracking}>{trackingLabel}</p>
      {codLabel ? <p className={styles.statusHint}>{codLabel}</p> : null}
      {shipment.refundAmount != null ? (
        <div className={styles.refundRow}>
          <span
            className={
              refundFailed ? styles.refundFailedText : styles.refundText
            }
          >
            {refundFailed ? LABELS.partRefundFailed : refundLabel}
            {shipment.refundRetriesExhausted && (
              <> · {LABELS.refundManualReview}</>
            )}
          </span>
          {refundFailed && canRefund ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isRetrying}
              onClick={handleRetryRefund}
            >
              {LABELS.retryRefund}
            </Button>
          ) : shipment.refundStatus ? (
            <StatusBadge status={shipment.refundStatus} />
          ) : null}
        </div>
      ) : null}
      {shipment.taxInvoiceNumber ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          loading={downloadingInvoice}
          onClick={downloadInvoice}
        >
          <Download aria-hidden />
          {LABELS.downloadTaxInvoice}
        </Button>
      ) : null}
      {canManagePart ? (
        <SellerPartActions
          orderId={orderId}
          subOrderId={shipment.id}
          status={shipment.subOrderStatus}
          trackingNumber={shipment.trackingNumber}
          sellerSuspended={shipment.awaitsPlatform}
        />
      ) : null}
      {shipment.shipmentId ? (
        <AdminShipmentStatusControl
          orderId={orderId}
          shipmentId={shipment.shipmentId}
          status={shipment.status}
          isCashOnDelivery={shipment.isCashOnDelivery}
          uncollectedCodAmount={shipment.uncollectedCodAmount}
          onStatusUpdated={onStatusUpdated}
        />
      ) : null}
    </li>
  );
}
