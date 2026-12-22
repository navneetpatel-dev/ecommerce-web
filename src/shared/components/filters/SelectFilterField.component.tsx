"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";

export interface SelectFilterOption {
  value: string;
  label: string;
}

export interface SelectFilterFieldProps {
  triggerClassName?: string;
  id: string;
  label: string;
  value: string;
  allLabel: string;
  options: readonly SelectFilterOption[];
  onChange: (value: string) => void;
}

const ALL_VALUE = "__ALL__";

export function SelectFilterField({
  triggerClassName,
  id,
  label,
  value,
  allLabel,
  options,
  onChange,
}: SelectFilterFieldProps) {
  const handleChange = (next: string) => {
    onChange(next === ALL_VALUE ? "" : next);
  };

  return (
    <FormFieldFrame label={label} htmlFor={id}>
      <Select value={value || ALL_VALUE} onValueChange={handleChange}>
        <SelectTrigger id={id} className={triggerClassName}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>{allLabel}</SelectItem>
          <FilterOptions options={options} />
        </SelectContent>
      </Select>
    </FormFieldFrame>
  );
}
function FilterOptions({ options }: Pick<SelectFilterFieldProps, "options">) {
  return options.map((opt) => (
    <SelectItem key={opt.value} value={opt.value}>
      {opt.label}
    </SelectItem>
  ));
}
