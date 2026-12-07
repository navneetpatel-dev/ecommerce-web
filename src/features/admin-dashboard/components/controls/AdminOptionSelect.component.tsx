"use client";

import { FormFieldFrame } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export interface OptionSelectItem {
  value: string;
  label: string;
}

interface AdminOptionSelectProps {
  id: string;
  label: string;
  value: string;
  options: readonly OptionSelectItem[];
  onChange: (value: string) => void;
}

/** A required choice from a short list (no "All" entry, unlike a filter). */
export function AdminOptionSelect({
  id,
  label,
  value,
  options,
  onChange,
}: AdminOptionSelectProps) {
  return (
    <FormFieldFrame label={label} htmlFor={id}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className={styles.filterSelectTrigger}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>{options.map(renderOption)}</SelectContent>
      </Select>
    </FormFieldFrame>
  );
}

const renderOption = (option: OptionSelectItem) => (
  <SelectItem key={option.value} value={option.value}>
    {option.label}
  </SelectItem>
);
