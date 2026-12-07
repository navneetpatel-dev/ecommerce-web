export const adminActivityStyles = {
  list: "divide-y divide-line",
  item: "space-y-1 py-3 first:pt-0 last:pb-0",
  headline: "flex flex-wrap items-baseline justify-between gap-2",
  title: "text-body-sm font-medium text-ink",
  time: "text-caption text-ink-muted tabular-nums",
  detail: "break-words text-body-sm text-ink-muted",
  tags: "flex flex-wrap gap-1.5 text-caption text-ink-muted",
  tag: "border border-line px-1.5 py-0.5",
  pager:
    "flex items-center justify-between gap-2 pt-2 text-body-sm text-ink-muted",
} as const;
