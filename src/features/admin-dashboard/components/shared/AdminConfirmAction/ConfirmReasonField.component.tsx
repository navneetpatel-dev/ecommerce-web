"use client";

import type { ChangeEvent } from "react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Textarea } from "@/shared/components/ui/textarea";
import { adminConfirmActionStyles as styles } from "../../../styles/shared/adminConfirmAction.styles";

interface ConfirmReasonFieldProps {
  label: string;
  hint?: string;
  value: string;
  /** Shows a character count and stops typing at the limit. */
  maxLength?: number;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

export function ConfirmReasonField({
  label,
  hint,
  value,
  maxLength,
  onChange,
}: ConfirmReasonFieldProps) {
  const counter = maxLength ? { value, max: maxLength } : undefined;
  return (
    <FormFieldFrame
      label={label}
      htmlFor="admin-confirm-reason"
      required
      hint={hint}
      counter={counter}
    >
      <Textarea
        id="admin-confirm-reason"
        value={value}
        onChange={onChange}
        rows={3}
        placeholder={label}
        maxLength={maxLength}
        className={styles.reasonTextarea}
      />
    </FormFieldFrame>
  );
}
