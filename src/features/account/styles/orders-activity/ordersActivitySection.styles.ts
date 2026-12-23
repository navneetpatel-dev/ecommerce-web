export const ordersActivitySectionStyles = {
  container: "space-y-6",
  recentSection: "border border-line bg-surface shadow-elevation-1 rounded-lg",
  header:
    "flex items-start justify-between gap-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-1 border-b border-line bg-paper/65 px-5 py-4 md:px-6",
  headerDetails: "min-w-0",
  heading:
    "mt-1 font-display text-[1.1875rem] leading-tight tracking-tight text-ink",
  headerSubtitle: "mt-1 text-body-sm text-ink-muted",
  viewAllLink:
    "inline-flex shrink-0 items-center gap-1 self-center max-sm:min-h-11 max-sm:self-start text-body-sm font-medium text-brand hover:text-brand-hover",
  skeletonContainer: "space-y-3 p-5",
  skeletonItem: "h-14 w-full",
  emptyText: "px-5 py-10 text-center text-body text-ink-muted",
  emptyLink: "font-medium text-brand hover:underline tap-target",
  ordersList: "divide-y divide-line",
  orderRow:
    "flex items-center justify-between gap-4 px-5 py-4 max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-1 transition-colors hover:bg-brand-subtle/40 md:px-6",
  orderInfo: "min-w-0 max-sm:[overflow-wrap:anywhere]",
  orderId: "font-medium text-ink",
  orderSummary: "mt-0.5 sm:truncate text-body-sm text-ink-muted",
  orderDate: "mt-0.5 text-caption text-ink-faint",
  orderAmount:
    "shrink-0 max-sm:max-w-full max-sm:[overflow-wrap:anywhere] font-medium tabular-nums text-ink",
  summariesList:
    "divide-y divide-line border border-line bg-surface shadow-elevation-1 rounded-lg",
} as const;
