"use client";

import { useState } from "react";
import { Ban } from "lucide-react";
import type { GiftCardView } from "@/features/giftCards";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";

interface DeactivateGiftCardActionProps {
  card: GiftCardView;
  onDeactivate: (
    id: string,
    reason?: string,
    refund?: boolean,
  ) => Promise<void>;
}

/** Stops an active card from being redeemed, with a required reason and optional Razorpay refund. */
export function DeactivateGiftCardAction({
  card,
  onDeactivate,
}: DeactivateGiftCardActionProps) {
  const [issueRefund, setIssueRefund] = useState(false);

  if (card.status !== "ACTIVE") return null;

  const canRefund = card.paid !== false;
  const handleConfirm = (reason?: string) =>
    onDeactivate(card.id, reason, canRefund ? issueRefund : false);

  return (
    <AdminConfirmAction
      label={LABELS.giftCardDeactivate}
      icon={Ban}
      dialogVariant="danger"
      tone="danger"
      title={formatLabel(LABELS.giftCardDeactivateTitle, { code: card.code })}
      description={LABELS.giftCardDeactivateBody}
      requireReason
      reasonHint={LABELS.giftCardDeactivatePlaceholder}
      onOpen={() => setIssueRefund(false)}
      onConfirm={handleConfirm}
    >
      <label className="flex items-start gap-2 pt-2 text-body-sm text-foreground cursor-pointer select-none">
        <input
          type="checkbox"
          className="mt-0.5 size-4 rounded-sm border-line-strong accent-brand"
          checked={issueRefund}
          disabled={!canRefund}
          onChange={(e) => setIssueRefund(e.target.checked)}
        />
        <span>
          Issue Razorpay refund to buyer
          {!canRefund ? " (unavailable for unpaid cards)" : ""}
        </span>
      </label>
    </AdminConfirmAction>
  );
}
