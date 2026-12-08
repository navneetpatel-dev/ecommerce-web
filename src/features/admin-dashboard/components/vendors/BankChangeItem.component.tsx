"use client";

import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { Check, X } from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useBankChangeActions } from "../../hooks/vendors/useBankChangeActions.hook";
import type { BankChangeRequest } from "../../types/controls/vendorControls.types";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";

const copy = adminCustomerControlsLabels.bank;

/** One request for a new bank account: the account proposed (masked), its state and, if waiting, the decision. */
export function BankChangeItem({
  vendorId,
  request,
}: {
  vendorId: string;
  request: BankChangeRequest;
}) {
  const actions = useBankChangeActions(vendorId, request.id);
  const pending = request.status === "PENDING";
  const who = [
    request.proposed.holder,
    request.proposed.bank,
    request.proposed.accountEnding
      ? formatLabel(copy.ending, { digits: request.proposed.accountEnding })
      : null,
    request.proposed.ifsc,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <li className={styles.itemRow}>
      <div className={styles.itemInfo}>
        <div className={styles.itemHead}>
          <span className={styles.itemTitle}>{who}</span>
          <StatusBadge
            status={request.status}
            label={copy.statuses[request.status]}
          />
        </div>
        <p className={styles.itemMeta}>{formatDateTime(request.requestedAt)}</p>
        {request.decisionNote ? (
          <p className={styles.itemBody}>{request.decisionNote}</p>
        ) : null}
      </div>
      {pending ? (
        <div className={styles.itemActions}>
          <AdminConfirmAction
            inline
            label={copy.approve}
            icon={Check}
            dialogVariant="success"
            tone="success"
            title={copy.approveTitle}
            description={copy.approveBody}
            onConfirm={actions.approve}
          />
          <AdminConfirmAction
            inline
            label={copy.reject}
            icon={X}
            dialogVariant="danger"
            tone="danger"
            title={copy.rejectTitle}
            description={copy.rejectBody}
            requireReason
            reasonLabel={copy.note}
            reasonLimits={ADMIN_REASON_LIMITS}
            onConfirm={actions.reject}
          />
        </div>
      ) : null}
    </li>
  );
}
