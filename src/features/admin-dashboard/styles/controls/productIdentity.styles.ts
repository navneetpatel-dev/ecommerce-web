/** One look for "which product is this" wherever the admin sees one. */
export const productIdentityStyles = {
  root: "min-w-0 space-y-2",
  name: "flex items-start gap-2 break-words text-body-sm font-semibold text-brand [overflow-wrap:anywhere]",
  nameIcon: "mt-0.5 size-4 shrink-0",
  chips: "flex flex-wrap items-center gap-2 empty:hidden",
  chip: "inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-md border px-2 py-0.5 text-caption font-medium",
  seller: "border-info/30 bg-info-subtle text-info",
  category: "border-line bg-paper text-ink-muted",
  sku: "border-line bg-paper font-mono text-ink",
  quantity: "border-warning/35 bg-warning-subtle font-semibold text-warning",
  unavailable: "border-danger/35 bg-danger-subtle font-semibold text-danger",
  chipIcon: "size-3 shrink-0",
  chipText: "min-w-0 break-all",
} as const;
