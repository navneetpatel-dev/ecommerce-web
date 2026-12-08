"use client";

import { ListFilter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { adminStatusFilterStyles as styles } from "../../styles/shared/adminStatusFilter.styles";
import type { SelectFilterOption } from "./AdminSelectFilterField.component";

const ALL_VALUE = "__ALL__";

interface AdminStatusFilterProps {
  /** Names the control for screen readers. */
  label: string;
  /** Empty for every status. */
  value: string;
  allLabel: string;
  options: readonly SelectFilterOption[];
  onChange: (value: string) => void;
}

/** The compact status filter of the admin detail tabs. */
export function AdminStatusFilter({
  label,
  value,
  allLabel,
  options,
  onChange,
}: AdminStatusFilterProps) {
  const handleChange = (next: string) =>
    onChange(next === ALL_VALUE ? "" : next);

  return (
    <div className={styles.wrap}>
      <Select value={value || ALL_VALUE} onValueChange={handleChange}>
        <SelectTrigger aria-label={label} className={styles.trigger}>
          <span className={styles.inner}>
            <ListFilter className={styles.icon} aria-hidden />
            <SelectValue />
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>{allLabel}</SelectItem>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
