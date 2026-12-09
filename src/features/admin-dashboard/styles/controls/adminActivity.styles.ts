export const adminActivityStyles = {
  days: "space-y-5",
  day: "space-y-3",
  dayHeading:
    "flex items-center gap-3 text-caption font-semibold uppercase tracking-wide text-ink-muted after:h-px after:flex-1 after:bg-line/60",
  item: "group flex gap-3 motion-safe:animate-fade-in",
  rail: "flex shrink-0 flex-col items-center",
  connector: "w-px flex-1 bg-line group-last:hidden",
  card: "mb-3 min-w-0 flex-1 space-y-1.5 rounded-xl border border-line bg-paper/45 px-4 py-3 transition-colors hover:border-line-strong group-last:mb-0",
  iconWrap:
    "mt-1.5 flex size-8 shrink-0 items-center justify-center rounded-full border",
  iconTone: {
    brand: "border-brand/30 bg-brand-subtle text-brand",
    info: "border-info/30 bg-info-subtle text-info",
    success: "border-success/30 bg-success-subtle text-success",
    warning: "border-warning/30 bg-warning-subtle text-warning",
    danger: "border-danger/30 bg-danger-subtle text-danger",
  },
  icon: "size-4",
  headline: "flex items-start justify-between gap-3",
  titleRow: "flex min-w-0 flex-wrap items-center gap-2",
  title: "text-body-sm font-semibold text-ink",
  badgePositive:
    "inline-flex items-center rounded-md border border-success/35 bg-success-subtle px-2 py-0.5 text-caption font-semibold tabular-nums text-success",
  badgeNegative:
    "inline-flex items-center rounded-md border border-danger/35 bg-danger-subtle px-2 py-0.5 text-caption font-semibold tabular-nums text-danger",
  badgeNeutral:
    "inline-flex items-center rounded-md border border-line-strong bg-paper px-2 py-0.5 font-mono text-caption font-medium text-ink",
  time: "shrink-0 text-caption tabular-nums text-ink-muted",
  detail: "break-words text-body-sm text-ink-muted",
  tags: "flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-ink-muted",
  tag: "inline-flex items-center gap-1.5",
  tagIcon: "size-3 shrink-0",
  detailsWrap: "space-y-2.5",
  detailsToggle:
    "inline-flex cursor-pointer items-center gap-1 text-caption font-semibold text-brand underline-offset-2 hover:underline",
  detailsPanel:
    "space-y-3 rounded-lg border border-line/70 bg-surface-raised/60 p-3",
  facts: "grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-3 xl:grid-cols-4",
  fact: "min-w-0 space-y-0.5",
  factWide: "col-span-full",
  factLabel: "text-caption text-ink-muted",
  factValue: "break-words text-body-sm font-medium text-ink",
  products: "space-y-2",
  product:
    "flex flex-wrap items-start justify-between gap-2 rounded-lg border border-line bg-paper/60 p-3",
  productAmount: "text-body-sm font-semibold tabular-nums text-ink",
  pager:
    "flex items-center justify-between gap-2 border-t border-line pt-3 text-body-sm text-ink-muted",
  pagerLabel: "tabular-nums font-medium",
  pagerButton:
    "h-8 min-h-8 max-h-8 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal gap-1 rounded-lg px-2.5 sm:px-2.5 text-caption sm:text-caption [&_svg]:!size-3.5",
} as const;
