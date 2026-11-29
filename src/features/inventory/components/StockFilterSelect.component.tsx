"use client";

import { FormFieldFrame } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { useStockFilterSelect } from "../hooks/useStockFilterSelect.hook";
import { StockFilterOptions } from "./StockFilterOptions.component";

interface StockFilterSelectProps {
  id: string;
  label: string;
  /** What "nothing chosen" is called. */
  anyLabel: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}

export function StockFilterSelect({
  id,
  label,
  anyLabel,
  options,
  value,
  onChange,
}: StockFilterSelectProps) {
  const select = useStockFilterSelect(value, onChange);

  return (
    <FormFieldFrame label={label} htmlFor={id}>
      <Select value={select.value} onValueChange={select.handleChange}>
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={select.anyValue}>{anyLabel}</SelectItem>
          <StockFilterOptions options={options} />
        </SelectContent>
      </Select>
    </FormFieldFrame>
  );
}
