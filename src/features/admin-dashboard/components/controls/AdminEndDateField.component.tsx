"use client";

import { Button } from "@/shared/components/ui/button";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import { FormFieldFrame } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import { useEndDateLimits } from "../../hooks/controls/useEndDateLimits.hook";
import { adminDialogFieldsStyles as styles } from "../../styles/controls/adminDialogFields.styles";

interface AdminEndDateFieldProps {
  id: string;
  label: string;
  hint: string;
  /** ISO date-time, or "" for no end date. */
  value: string;
  onChange: (value: string) => void;
}

/** "Until when?" for a block or suspension: any moment from now to a year ahead, or none. */
export function AdminEndDateField({
  id,
  label,
  hint,
  value,
  onChange,
}: AdminEndDateFieldProps) {
  const clear = () => onChange("");
  const limits = useEndDateLimits();
  return (
    <FormFieldFrame label={label} htmlFor={id} hint={hint}>
      <DateTimePicker
        id={id}
        value={value}
        onChange={onChange}
        min={limits.min}
        maxDate={limits.maxDate}
      />
      {value ? (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className={styles.clear}
          onClick={clear}
        >
          {LABELS.clear}
        </Button>
      ) : null}
    </FormFieldFrame>
  );
}
