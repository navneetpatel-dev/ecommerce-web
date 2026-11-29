import { CircleX } from "lucide-react";
import type { ReactNode } from "react";
import { LABELS } from "@/shared/constants/labels";
import { RETURN_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { AdminConfirmAction } from "../../components/shared/AdminConfirmAction.component";
import { adminRowLabel } from "../shared/adminRowLabel";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

/** The API's length limits for a rejection reason. */
export const REJECTION_LIMITS = { min: 3, max: 1000 };

/** An approved exchange holds stock, so it can be called off until the item is picked up. */
export function buildExchangeCallOffActions(
  row: AdminDataRow,
  reject: (reason?: string) => Promise<unknown>,
): ReactNode[] {
  const open =
    row.status === RETURN_STATUS.APPROVED ||
    row.status === RETURN_STATUS.PICKUP_SCHEDULED;
  if (row.type !== "EXCHANGE" || !open) return [];
  const name = adminRowLabel(row);

  return [
    <AdminConfirmAction
      key="call-off"
      label={LABELS.callOffExchange}
      icon={CircleX}
      dialogVariant="danger"
      tone="danger"
      title={LABELS.confirmCallOffExchangeTitle}
      description={formatLabel(LABELS.confirmCallOffExchangeBody, { name })}
      requireReason
      reasonLimits={REJECTION_LIMITS}
      onConfirm={reject}
    />,
  ];
}
