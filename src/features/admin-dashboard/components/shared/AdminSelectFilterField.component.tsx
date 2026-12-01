"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export interface SelectFilterOption {
  value: string;
  label: string;
}

export interface AdminSelectFilterFieldProps {
  id: string;
  label: string;
  value: string;
  allLabel: string;
  options: readonly SelectFilterOption[];
  onChange: (value: string) => void;
}

const ALL_VALUE = "__ALL__";

export function AdminSelectFilterField({
  id,
  label,
  value,
  allLabel,
  options,
  onChange,
}: AdminSelectFilterFieldProps) {
  const handleChange = (next: string) => {
    onChange(next === ALL_VALUE ? "" : next);
  };

  return (
    <FormFieldFrame label={label} htmlFor={id}>
      <Select value={value || ALL_VALUE} onValueChange={handleChange}>
        <SelectTrigger id={id} className={styles.filterSelectTrigger}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>{allLabel}</SelectItem>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormFieldFrame>
  );
}
