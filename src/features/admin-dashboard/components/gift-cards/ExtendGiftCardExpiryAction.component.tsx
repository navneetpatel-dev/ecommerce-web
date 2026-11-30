"use client";

import { CalendarPlus } from "lucide-react";
import { formatGiftCardExpiry } from "@/features/giftCards";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import { FormFieldFrame } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useExtendGiftCardExpiryDialog } from "../../hooks/gift-cards/useExtendGiftCardExpiryDialog.hook";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";

interface ExtendGiftCardExpiryActionProps {
  cardId: string;
  code: string;
  expiresAt: string;
  onExtend: (id: string, date: string, reason: string) => Promise<void>;
}

export function ExtendGiftCardExpiryAction({
  cardId,
  code,
  expiresAt,
  onExtend,
}: ExtendGiftCardExpiryActionProps) {
  const dialog = useExtendGiftCardExpiryDialog(expiresAt, (date, reason) =>
    onExtend(cardId, date, reason),
  );
  const id = `gc-extend-${cardId}`;

  return (
    <AdminConfirmAction
      label={LABELS.giftCardExtendExpiry}
      icon={CalendarPlus}
      dialogVariant="warning"
      tone="edit"
      title={formatLabel(LABELS.giftCardExtendExpiryTitle, { code })}
      description={LABELS.giftCardExtendExpiryDescription}
      confirmLabel={LABELS.giftCardUpdateExpiry}
      confirmDisabledHint={dialog.error}
      requireReason
      reasonHint={LABELS.giftCardExtendReasonHint}
      reasonLimits={{ min: 3, max: 500 }}
      onOpen={dialog.reset}
      onConfirm={dialog.confirm}
    >
      <FormFieldFrame
        label={LABELS.giftCardNewExpiry}
        htmlFor={id}
        hint={formatLabel(LABELS.giftCardExtendExpiryHint, {
          date: formatGiftCardExpiry(expiresAt),
        })}
        error={dialog.date ? dialog.error : undefined}
        required
      >
        <DateTimePicker
          id={id}
          mode="date"
          value={dialog.date}
          min={dialog.min}
          maxDate={dialog.max}
          onChange={dialog.setDate}
        />
      </FormFieldFrame>
    </AdminConfirmAction>
  );
}
