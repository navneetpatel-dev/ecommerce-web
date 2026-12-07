export const adminDetailLayoutStyles = {
  root: "w-full min-w-0 space-y-5",
  backLink:
    "inline-flex items-center gap-1.5 text-body-sm font-medium text-ink-muted hover:text-ink",
  header:
    "flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4",
  headerInfo: "min-w-0 space-y-1",
  titleRow: "flex flex-wrap items-center gap-2",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  subtitle: "text-body-sm text-ink-muted",
  actions: "flex flex-wrap items-center gap-2",
  banner:
    "border border-warning/40 bg-warning-subtle px-4 py-3 text-body-sm text-ink",
  bannerDanger:
    "border border-danger/40 bg-danger-subtle px-4 py-3 text-body-sm text-ink",
  summary: "grid grid-cols-2 gap-3 lg:grid-cols-4",
  summaryItem: "min-w-0 space-y-1 border border-line bg-surface-raised p-3",
  summaryLabel: "text-caption text-ink-muted",
  summaryValue: "truncate text-body font-semibold text-ink",
  tabs: "min-w-0 space-y-4",
} as const;

export const adminPanelStyles = {
  section: "space-y-3 border border-line bg-surface-raised p-4",
  title: "text-body-sm font-semibold uppercase tracking-wide text-ink-muted",
  hint: "text-body-sm text-ink-muted",
  empty: "text-body-sm text-ink-muted",
  list: "divide-y divide-line",
  grid: "grid gap-4 lg:grid-cols-2",
  row: "flex flex-wrap items-center justify-between gap-2",
  inlineActions: "flex flex-wrap items-center gap-2",
  errorText: "text-body-sm text-danger",
  lead: "text-body-sm font-medium text-ink",
  strong: "font-semibold",
  stack: "space-y-5",
  stackTight: "space-y-2",
  wrapActions: "flex flex-wrap gap-2",
  skeletonSm: "h-10 w-full",
  skeletonMd: "h-12 w-full",
  skeletonLg: "h-16 w-full",
  skeletonXl: "h-20 w-full",
} as const;
