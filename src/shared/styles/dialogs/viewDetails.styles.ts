export const viewDetailsStyles = {
  layout: "view-details-dialog",
  section: "min-w-0 space-y-3",
  fullSection: "md:col-span-2",
  narrative:
    "whitespace-pre-line break-words text-body-sm leading-relaxed text-ink",
  heading: "text-body-lg font-semibold text-ink",
  collectionText: "break-words text-body-sm text-ink",
  fieldLink:
    "break-words max-sm:inline-flex max-sm:min-h-11 max-sm:items-center text-brand underline underline-offset-4",
  grid: "grid min-w-0 gap-4 md:grid-cols-2",
  facts: "divide-y divide-line/50 text-body-sm",
  row: "grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-start gap-3 py-2.5 first:pt-0 last:pb-0",
  label: "min-w-0 break-words text-ink-muted",
  value:
    "min-w-0 break-words max-sm:[overflow-wrap:anywhere] text-right font-medium tabular-nums text-ink",
  summary: "grid min-w-0 gap-3 text-body-sm sm:grid-cols-3",
  summaryItem: "min-w-0 space-y-1",
  summaryValue: "break-words text-body-lg font-semibold text-ink",
  alert:
    "flex flex-wrap items-center justify-between gap-3 rounded-lg bg-warning-subtle p-3 text-body-sm text-ink",
  footer: "flex flex-wrap justify-end gap-2",
  timeline: "space-y-4",
  event: "relative border-s border-line ps-4 text-body-sm",
  eventLabel: "font-medium text-ink",
  eventDate: "text-ink-muted",
  productHero: "flex min-w-0 flex-wrap items-start gap-4",
  productImage:
    "relative size-24 shrink-0 overflow-hidden rounded-lg bg-paper sm:size-36",
  productInfo: "min-w-0 flex-1 basis-36 space-y-3",
} as const;
