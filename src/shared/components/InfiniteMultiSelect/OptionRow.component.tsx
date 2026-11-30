"use client";

import { useCallback, type ReactNode } from "react";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { cn } from "@/shared/utils/dom/cn";
import { infiniteMultiSelectStyles } from "../../styles/infinite-multi-select/infiniteMultiSelect.styles";
import type { InfiniteMultiSelectOption } from "../../types/infinite-multi-select/types";

interface OptionRowProps<Option extends InfiniteMultiSelectOption> {
  option: Option;
  renderOption?: (option: Option) => ReactNode;
  checked: boolean;
  disabled: boolean;
  inputId: string;
  onToggle: (id: string) => void;
}

export function OptionRow<Option extends InfiniteMultiSelectOption>({
  option,
  renderOption,
  checked,
  disabled,
  inputId,
  onToggle,
}: OptionRowProps<Option>) {
  const handleToggle = useCallback(() => {
    onToggle(option.id);
  }, [onToggle, option.id]);

  const styles = infiniteMultiSelectStyles.optionRow;

  return (
    <label
      htmlFor={inputId}
      className={cn(styles.label, renderOption && styles.richLabel)}
    >
      <Checkbox
        id={inputId}
        aria-label={renderOption ? option.label : undefined}
        checked={checked}
        disabled={disabled}
        onCheckedChange={handleToggle}
        className={renderOption ? styles.richCheckbox : styles.checkbox}
      />
      {renderOption ? (
        renderOption(option)
      ) : (
        <span className={styles.text}>{option.label}</span>
      )}
    </label>
  );
}
