import {
  RotateCcw,
  CircleX,
  Truck,
  PackageCheck,
  CheckCheck,
  PackagePlus,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  RETURN_STATUS,
  REFUND_STATUS,
  type ReturnStatus,
} from "@/shared/constants/statuses";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { returnsApi } from "@/features/returns";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import { adminRowLabel } from "../shared/adminRowLabel";
import { buildReturnDocumentActions } from "./returnDocumentActions";
import { buildReturnDisputeActions } from "./returnDisputeActions";
import {
  buildExchangeCallOffActions,
  REJECTION_LIMITS,
} from "./exchangeCallOffActions";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

export function buildReturnRowActions(
  row: AdminDataRow,
  reload: () => void,
): ReactNode {
  const name = adminRowLabel(row);
  const status = String(row.status ?? "");
  const exchange = row.type === "EXCHANGE";
  const disputeBlocksRefund =
    row.disputeStatus === "PENDING" || row.disputeStatus === "UPHELD";
  const refundCanBeReleased =
    !exchange &&
    status === RETURN_STATUS.RECEIVED &&
    row.disputeStatus === "REJECTED" &&
    row.refundStatus === REFUND_STATUS.NONE;
  const buttons: ReactNode[] = [];

  const transitionTo = (next: ReturnStatus) => () =>
    returnsApi.transition(String(row.id), next).then(reload);

  const handleRejectReturn = (reason?: string) =>
    returnsApi
      .transition(String(row.id), RETURN_STATUS.REJECTED, reason)
      .then(reload);

  const handleRetryRefund = () =>
    returnsApi.retryRefund(String(row.id)).then(reload);

  const handleApproveReturn = transitionTo(RETURN_STATUS.APPROVED);
  const handleSchedulePickup = transitionTo(RETURN_STATUS.PICKUP_SCHEDULED);
  const handleMarkReceived = transitionTo(RETURN_STATUS.RECEIVED);
  const handleCloseReturn = transitionTo(RETURN_STATUS.CLOSED);
  const handleRestock = () => returnsApi.restock(String(row.id)).then(reload);
  const handleRetryPickup = (reason?: string) =>
    returnsApi
      .recordFailedPickup(String(row.id), "RETRY", reason ?? "")
      .then(reload);
  const handleCloseFailedPickup = (reason?: string) =>
    returnsApi
      .recordFailedPickup(String(row.id), "CLOSE", reason ?? "")
      .then(reload);
  const handleDeliverReplacement = () =>
    returnsApi.deliverReplacement(String(row.id)).then(reload);
  const handleDispatchReplacement = (trackingNumber?: string) =>
    returnsApi
      .dispatchReplacement(String(row.id), trackingNumber ?? "")
      .then(reload);

  const handleDeleteReturn = () =>
    returnsApi.delete(String(row.id)).then(reload);

  buttons.push(...buildReturnDocumentActions(row));

  if (
    row.refundStatus === REFUND_STATUS.FAILED &&
    Number(row.razorpayRefundAmount ?? 0) > 0
  ) {
    buttons.push(
      <AdminConfirmAction
        key="retry-refund"
        label={LABELS.retryRefund}
        icon={RotateCcw}
        dialogVariant="warning"
        title={LABELS.confirmRetryRefundTitle}
        description={formatLabel(LABELS.confirmRetryRefundBody, { name })}
        onConfirm={handleRetryRefund}
      />,
    );
  }

  if (status === RETURN_STATUS.REQUESTED) {
    buttons.push(
      <AdminConfirmAction
        key="reject"
        label={LABELS.reject}
        icon={CircleX}
        dialogVariant="danger"
        tone="danger"
        title={LABELS.confirmRejectReturnTitle}
        description={formatLabel(LABELS.confirmRejectReturnBody, { name })}
        requireReason
        reasonLimits={REJECTION_LIMITS}
        onConfirm={handleRejectReturn}
      />,
    );
  }

  if (status === RETURN_STATUS.REQUESTED) {
    buttons.push(
      <AdminConfirmAction
        key="approve"
        label={LABELS.approve}
        dialogVariant="success"
        title={LABELS.confirmApproveReturnTitle}
        description={formatLabel(
          exchange
            ? LABELS.confirmApproveExchangeBody
            : LABELS.confirmApproveReturnBody,
          { name },
        )}
        onConfirm={handleApproveReturn}
      />,
    );
  }

  buttons.push(...buildExchangeCallOffActions(row, handleRejectReturn));

  if (status === RETURN_STATUS.APPROVED || status === RETURN_STATUS.REFUNDED) {
    buttons.push(
      <AdminConfirmAction
        key="pickup"
        label={LABELS.returnSchedulePickup}
        icon={Truck}
        dialogVariant="success"
        title={LABELS.confirmSchedulePickupTitle}
        description={formatLabel(LABELS.confirmSchedulePickupBody, {
          name,
        })}
        onConfirm={handleSchedulePickup}
      />,
    );
  }

  if (status === RETURN_STATUS.PICKUP_SCHEDULED) {
    buttons.push(
      <AdminConfirmAction
        key="received"
        label={LABELS.returnMarkReceived}
        icon={PackageCheck}
        dialogVariant="success"
        title={LABELS.confirmMarkReceivedTitle}
        description={formatLabel(
          exchange
            ? LABELS.confirmExchangeReceiptBody
            : disputeBlocksRefund
              ? LABELS.confirmDisputedReceiptBody
              : LABELS.confirmMarkReceivedBody,
          { name },
        )}
        onConfirm={handleMarkReceived}
      />,
    );
  }

  if (
    status === RETURN_STATUS.PICKUP_SCHEDULED &&
    !disputeBlocksRefund &&
    row.refundStatus === REFUND_STATUS.NONE
  ) {
    buttons.push(
      <AdminConfirmAction
        key="retry-pickup"
        label={LABELS.returnRetryPickup}
        title={LABELS.returnRetryPickup}
        description={formatLabel(LABELS.returnRetryPickupBody, { name })}
        icon={Truck}
        requireReason
        reasonLabel={LABELS.returnFailedPickupReason}
        reasonHint={LABELS.returnFailedPickupReason}
        reasonLimits={REJECTION_LIMITS}
        onConfirm={handleRetryPickup}
      />,
      <AdminConfirmAction
        key="failed-pickup-close"
        label={LABELS.returnCloseFailedPickup}
        title={LABELS.returnCloseFailedPickup}
        description={formatLabel(LABELS.returnCloseFailedPickupBody, { name })}
        icon={CircleX}
        dialogVariant="danger"
        tone="danger"
        requireReason
        reasonLabel={LABELS.returnFailedPickupReason}
        reasonHint={LABELS.returnFailedPickupReason}
        reasonLimits={REJECTION_LIMITS}
        onConfirm={handleCloseFailedPickup}
      />,
    );
  }

  if (
    exchange &&
    status === RETURN_STATUS.RECEIVED &&
    !disputeBlocksRefund &&
    !row.replacementDeliveredAt
  ) {
    buttons.push(
      row.replacementShippedAt ? (
        <AdminConfirmAction
          key="replacement-deliver"
          label={LABELS.returnDeliverReplacement}
          title={LABELS.returnDeliverReplacement}
          description={formatLabel(LABELS.returnDeliverReplacementBody, {
            name,
          })}
          icon={PackageCheck}
          onConfirm={handleDeliverReplacement}
        />
      ) : (
        <AdminConfirmAction
          key="replacement-dispatch"
          label={LABELS.returnDispatchReplacement}
          title={LABELS.returnDispatchReplacement}
          description={LABELS.returnDispatchReplacementBody}
          icon={Truck}
          requireReason
          reasonLabel={LABELS.returnReplacementTrackingNumber}
          reasonHint={LABELS.trackingNumberPlaceholder}
          reasonLimits={{ min: 1, max: 120 }}
          onConfirm={handleDispatchReplacement}
        />
      ),
    );
  }

  if (refundCanBeReleased) {
    buttons.push(
      <AdminConfirmAction
        key="release-refund"
        label={LABELS.returnReleaseRefund}
        icon={RotateCcw}
        dialogVariant="warning"
        title={LABELS.confirmReleaseRefundTitle}
        description={formatLabel(LABELS.confirmReleaseRefundBody, { name })}
        onConfirm={transitionTo(RETURN_STATUS.REFUNDED)}
      />,
    );
  }

  if (
    !disputeBlocksRefund &&
    !refundCanBeReleased &&
    (!exchange || Boolean(row.replacementDeliveredAt)) &&
    (status === RETURN_STATUS.RECEIVED ||
      (status === RETURN_STATUS.REFUNDED && row.receivedAt))
  ) {
    buttons.push(
      <AdminConfirmAction
        key="close"
        label={LABELS.returnClose}
        icon={CheckCheck}
        dialogVariant="success"
        title={LABELS.confirmCloseReturnTitle}
        description={formatLabel(LABELS.confirmCloseReturnBody, { name })}
        onConfirm={handleCloseReturn}
      />,
    );
  }

  // Never automatic: restock only what is fit to resell, once the item is picked up.
  if (row.receivedAt && !row.restockedAt && !disputeBlocksRefund) {
    buttons.push(
      <AdminConfirmAction
        key="restock"
        label={LABELS.returnRestock}
        icon={PackagePlus}
        tone="neutral"
        title={LABELS.confirmRestockReturnTitle}
        description={formatLabel(LABELS.confirmRestockReturnBody, { name })}
        onConfirm={handleRestock}
      />,
    );
  }

  buttons.push(...buildReturnDisputeActions(row, reload));

  // Only a request nothing came of (never approved): the rest carry refunds and notes.
  if (
    (status === RETURN_STATUS.REQUESTED || status === RETURN_STATUS.REJECTED) &&
    !row.disputedAt &&
    Number(row.pickupFailureCount ?? 0) === 0
  ) {
    buttons.push(
      <AdminConfirmAction
        key="delete"
        label={LABELS.delete}
        dialogVariant="danger"
        tone="danger"
        title={LABELS.confirmDeleteReturnTitle}
        description={formatLabel(LABELS.confirmDeleteReturnBody, { name })}
        onConfirm={handleDeleteReturn}
      />,
    );
  }

  return <>{buttons}</>;
}
