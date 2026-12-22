import {
  CheckCheck,
  PackageCheck,
  PackagePlus,
  RotateCcw,
  Truck,
} from "lucide-react";
import type { ReactNode } from "react";
import { REFUND_STATUS, RETURN_STATUS } from "@/shared/constants/statuses";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { returnsApi } from "@/features/returns";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import type { ReturnActionContext } from "./returnActionContext";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

/** Closing steps: replacement dispatch/delivery (exchanges), releasing the refund, closing, and restocking. */
export function buildReturnCompletionActions(
  row: AdminDataRow,
  reload: () => void,
  ctx: ReturnActionContext,
): ReactNode[] {
  const {
    name,
    status,
    exchange,
    disputeBlocksRefund,
    refundCanBeReleased,
    transitionTo,
  } = ctx;
  const id = String(row.id);
  const buttons: ReactNode[] = [];
  const handleDeliverReplacement = () =>
    returnsApi.deliverReplacement(id).then(reload);
  const handleDispatchReplacement = (trackingNumber?: string) =>
    returnsApi.dispatchReplacement(id, trackingNumber ?? "").then(reload);
  const handleRestock = () => returnsApi.restock(id).then(reload);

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
    row.refundStatus !== REFUND_STATUS.FAILED &&
    row.refundStatus !== REFUND_STATUS.PENDING &&
    row.refundStatus !== REFUND_STATUS.INITIATED &&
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
        onConfirm={transitionTo(RETURN_STATUS.CLOSED)}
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
  return buttons;
}
