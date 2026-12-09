export const ORDER_DETAIL_HEADER_STYLES = {
  backLink:
    "mb-4 inline-flex max-sm:min-h-11 items-center gap-1.5 text-[0.875rem] text-ink-muted transition-colors hover:text-brand",
  backIcon: "h-4 w-4",
  headerGrid:
    "mt-1.5 flex flex-wrap items-end justify-between gap-4 max-sm:[&>div]:min-w-0",
  heading:
    "max-sm:[overflow-wrap:anywhere] font-display text-ink leading-[1.1] tracking-tight",
  headingStyle: { fontSize: "var(--text-display-sm)" },
  metaText: "mt-2 text-[0.875rem] text-ink-muted",
  statusGroupMargin: "mt-4",
  giftWrapBox: "mt-3 rounded-md border border-line bg-surface-muted px-3 py-2",
  giftWrapBadge: "text-body-sm font-medium text-ink",
  giftWrapMessage:
    "mt-1 max-sm:[overflow-wrap:anywhere] text-body-sm text-ink-muted",
} as const;
