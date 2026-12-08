export const adminDetailLayoutStyles = {
  root: "w-full min-w-0 space-y-5",
  backLink:
    "inline-flex items-center gap-1.5 text-body-sm font-medium text-ink-muted hover:text-ink",
  header:
    "flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5 sm:items-center",
  headerLeft: "flex min-w-0 items-center gap-3.5",
  headerInfo: "min-w-0 space-y-1",
  titleRow: "flex flex-wrap items-center gap-2.5",
  title:
    "min-w-0 break-words font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  subtitle: "break-words text-body-sm text-ink-muted",
  actions: "flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end",
  banner:
    "rounded-xl border border-warning/40 bg-warning-subtle px-4 py-3 text-body-sm text-ink",
  bannerDanger:
    "rounded-xl border border-danger/40 bg-danger-subtle px-4 py-3 text-body-sm text-ink",
  summary: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4",
  summaryItem:
    "flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface-raised p-4 shadow-elevation-1 transition-colors hover:border-line-strong",
  summaryIconBox:
    "flex size-9 shrink-0 items-center justify-center rounded-lg border",
  summaryTone: {
    neutral: "border-line bg-paper text-ink-muted",
    brand: "border-brand/25 bg-brand-subtle text-brand",
    info: "border-info/25 bg-info-subtle text-info",
    success: "border-success/25 bg-success-subtle text-success",
    warning: "border-warning/25 bg-warning-subtle text-warning",
    danger: "border-danger/25 bg-danger-subtle text-danger",
  },
  summaryIcon: "size-4 shrink-0",
  summaryContent: "min-w-0 flex-1 space-y-0.5",
  summaryLabel: "text-caption font-medium text-ink-muted",
  summaryValue: "truncate text-body font-semibold text-ink",
  tabs: "min-w-0 space-y-4",
} as const;

export const adminPanelStyles = {
  section:
    "space-y-4 rounded-xl border border-line bg-surface-raised p-4 sm:p-6 shadow-elevation-1",
  headerRow: "flex flex-wrap items-center justify-between gap-2",
  titleRow: "flex min-w-0 items-center gap-2",
  titleIcon: "size-4 shrink-0 text-brand",
  title: "text-body-sm font-semibold uppercase tracking-wide text-ink-muted",
  hint: "text-body-sm text-ink-muted",
  empty: "text-body-sm text-ink-muted",
  emptyBox:
    "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-paper/40 px-4 py-8 text-center",
  emptyIconWrap:
    "flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink-muted",
  emptyIcon: "size-4",
  list: "divide-y divide-line",
  grid: "grid items-start gap-4 lg:grid-cols-2",
  row: "flex flex-wrap items-center justify-between gap-2",
  inlineActions: "flex flex-wrap items-center gap-2",
  errorText: "text-body-sm text-danger",
  lead: "text-body-sm font-medium text-ink",
  strong: "font-semibold",
  stack: "space-y-5",
  stackTight: "space-y-2",
  wrapActions: "flex flex-wrap gap-2",
  footerRow:
    "flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-3",
  footerLink:
    "inline-flex items-center gap-1 text-body-sm font-medium text-brand hover:underline underline-offset-2",
  skeletonSm: "h-10 w-full",
  skeletonMd: "h-12 w-full",
  skeletonLg: "h-16 w-full",
  skeletonXl: "h-20 w-full",
} as const;
