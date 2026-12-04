"use client";

import {
  CategoryPickerSelect,
  type CategoryOptionData,
} from "@/features/products";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";

interface ReportCategorySelectProps {
  value: CategoryOptionData | null;
  onChange: (category: CategoryOptionData | null) => void;
  disabled?: boolean;
  disabledHint?: string;
}

export function ReportCategorySelect({
  value,
  onChange,
  disabled = false,
  disabledHint = "",
}: ReportCategorySelectProps) {
  const clearCategory = () => onChange(null);

  return (
    <FormFieldFrame label={LABELS.reportCategory}>
      <DisabledActionHint disabled={disabled} message={disabledHint} block>
        <CategoryPickerSelect
          value={value?.id ?? ""}
          selected={value}
          onSelect={onChange}
          onClear={clearCategory}
          noneLabel={LABELS.analyticsFiltersAllCategories}
          disabled={disabled}
        />
      </DisabledActionHint>
    </FormFieldFrame>
  );
}
