import { CircleX, PackageCheck, Truck } from "lucide-react";
import type { ReactNode } from "react";
import { RETURN_STATUS, REFUND_STATUS } from "@/shared/constants/statuses";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { returnsApi } from "@/features/returns";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import { REJECTION_LIMITS } from "./exchangeCallOffActions";
import type { ReturnActionContext } from "./returnActionContext";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

/** Pickup steps: schedule it, mark the item received, or retry/close a pickup that failed. */
export function buildReturnPickupActions(
  row: AdminDataRow,
  reload: () => void,
  ctx: ReturnActionContext,
): ReactNode[] {
  const { name, status, exchange, disputeBlocksRefund, transitionTo } = ctx;
  const id = String(row.id);
  const buttons: ReactNode[] = [];
  const failedPickup = (action: "RETRY" | "CLOSE") => (reason?: string) =>
    returnsApi.recordFailedPickup(id, action, reason ?? "").then(reload);

  if (row.receivedAt) return [];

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
        onConfirm={transitionTo(RETURN_STATUS.PICKUP_SCHEDULED)}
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
        onConfirm={transitionTo(RETURN_STATUS.RECEIVED)}
      />,
    );
  }

  if (
    status === RETURN_STATUS.PICKUP_SCHEDULED &&
    !row.receivedAt &&
    row.refundAmount == null &&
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
        onConfirm={failedPickup("RETRY")}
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
        onConfirm={failedPickup("CLOSE")}
      />,
    );
  }
  return buttons;
}
