export const reviewChangesStyles = {
  section: "space-y-2",
  title: "text-body font-semibold text-ink",
  box: "overflow-hidden rounded-md border border-line",
  header:
    "hidden grid-cols-[2fr_1fr_1fr] gap-3 bg-brand-subtle px-3 py-2 text-body-sm font-semibold text-ink sm:grid",
  row: "grid gap-1 border-t border-line px-3 py-2 text-body-sm first:border-t-0 sm:grid-cols-[2fr_1fr_1fr] sm:gap-3",
  label: "min-w-0 break-words text-ink",
  approved: "min-w-0 break-words text-ink-muted",
  now: "min-w-0 break-words font-semibold text-ink",
  columnName: "text-ink-muted sm:sr-only",
  cell: "relative min-w-0",
  error: "text-body-sm text-danger",
} as const;
