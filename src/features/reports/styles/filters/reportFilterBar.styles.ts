import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

export const reportFilterBarStyles = {
  grid: filterFieldGridStyles.three,
  dateField: "sm:w-full",
  currentOnly: "text-body-sm text-ink-muted sm:col-span-2",
  actionsWrapper:
    "sm:col-span-2 lg:col-span-3 space-y-2 border-t border-line pt-4",
  buttonHint: "w-full sm:w-auto",
} as const;
