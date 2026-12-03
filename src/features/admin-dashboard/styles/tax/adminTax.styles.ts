import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

export const adminTaxStyles = {
  dialogContent: "max-w-2xl",
  form: "flex flex-col gap-6",
  sectionContent: "gap-5 sm:gap-6",
  rateNote: "text-body-sm text-info sm:col-span-2",
  focus:
    "flex flex-wrap items-center justify-between gap-4 rounded-lg border border-brand/40 bg-brand-subtle p-4 sm:p-5",
  focusBody: "min-w-0 space-y-1",
  focusTitle: "text-body font-semibold text-ink",
  focusText: "text-body-sm text-ink-muted",
  focusActions: "flex items-center gap-2",
  fields: "grid grid-cols-1 gap-5 sm:grid-cols-2 [&>*]:min-w-0",
  warning:
    "flex items-start gap-2 rounded-md border border-warning/40 bg-warning-subtle px-3 py-2 text-body-sm text-ink sm:col-span-2",
  warningIcon: "mt-0.5 size-4 shrink-0 text-warning",
  headerActions: "flex justify-end",
  lookup: "space-y-3 rounded-xl border border-line bg-surface p-4 sm:p-5",
  lookupRow:
    "flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6",
  lookupCopy: "min-w-0 space-y-1",
  lookupPicker: "w-full shrink-0 md:w-72 lg:w-80",
  lookupTitle: "text-body font-semibold text-ink",
  lookupBody: "text-body-sm text-ink-muted",
  lookupResult:
    "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-line/60 bg-paper/50 px-3 py-2 text-body-sm text-ink",
  lookupRate: "text-[1.125rem] font-semibold tabular-nums text-brand",
  filterGrid: filterFieldGridStyles.three,
} as const;
