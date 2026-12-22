import { RotateCcw, CircleX } from "lucide-react";
import type { ReactNode } from "react";
import { RETURN_STATUS, REFUND_STATUS } from "@/shared/constants/statuses";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { returnsApi } from "@/features/returns";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import { buildReturnDocumentActions } from "./returnDocumentActions";
import { buildReturnDisputeActions } from "./returnDisputeActions";
import {
  buildExchangeCallOffActions,
  REJECTION_LIMITS,
} from "./exchangeCallOffActions";
import { returnActionContext } from "./returnActionContext";
import { buildReturnPickupActions } from "./returnPickupActions";
import { buildReturnCompletionActions } from "./returnCompletionActions";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

export function buildReturnRowActions(
  row: AdminDataRow,
  reload: () => void,
): ReactNode {
  const ctx = returnActionContext(row, reload);
  const { name, status, exchange, transitionTo } = ctx;
  const buttons: ReactNode[] = [];

  const handleRejectReturn = (reason?: string) =>
    returnsApi
      .transition(String(row.id), RETURN_STATUS.REJECTED, reason)
      .then(reload);
  const handleRetryRefund = () =>
    returnsApi.retryRefund(String(row.id)).finally(reload);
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
        onConfirm={transitionTo(RETURN_STATUS.APPROVED)}
      />,
    );
  }

  buttons.push(...buildExchangeCallOffActions(row, handleRejectReturn));
  buttons.push(...buildReturnPickupActions(row, reload, ctx));
  buttons.push(...buildReturnCompletionActions(row, reload, ctx));
  buttons.push(...buildReturnDisputeActions(row, reload));

  // Only a request nothing came of (never approved): the rest carry refunds and notes.
  if (
    (status === RETURN_STATUS.REQUESTED || status === RETURN_STATUS.REJECTED) &&
    row.refundAmount == null &&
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
