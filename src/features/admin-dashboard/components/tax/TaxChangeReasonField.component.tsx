"use client";

import { FormFieldFrame } from "@/shared/components/forms";
import { Textarea } from "@/shared/components/ui/textarea";
import { ADMIN_NOTE_LIMITS } from "@/features/products";
import { LABELS } from "@/shared/constants/labels";
import { useTaxChangeReasonField } from "../../hooks/tax/useTaxChangeReasonField.hook";

interface TaxChangeReasonFieldProps {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}

/** Why the rule is changing: recorded, and emailed to the vendors it re-rates. */
export function TaxChangeReasonField({
  value,
  disabled,
  onChange,
}: TaxChangeReasonFieldProps) {
  const { handleChange } = useTaxChangeReasonField(onChange);

  return (
    <FormFieldFrame
      label={LABELS.taxChangeReason}
      required
      hint={LABELS.taxChangeReasonRequired}
      counter={{ value, max: ADMIN_NOTE_LIMITS.MAX }}
    >
      <Textarea
        value={value}
        rows={2}
        maxLength={ADMIN_NOTE_LIMITS.MAX}
        disabled={disabled}
        onChange={handleChange}
      />
    </FormFieldFrame>
  );
}
