export const recordRelationsStyles = {
  warning:
    "flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-caption text-amber-700 dark:text-amber-400",
  warningIcon: "size-4 shrink-0",
  section: "min-w-0 space-y-3",
  heading:
    "flex min-w-0 items-center justify-between gap-3 border-b border-line/60 pb-2 text-body-sm font-semibold text-ink",
  list: "grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2",
  card: "flex min-w-0 items-center gap-3 border-b border-line/50 py-3",
  image:
    "relative size-12 shrink-0 overflow-hidden rounded-lg border border-line bg-paper",
  imageContent: "object-cover",
  body: "min-w-0 flex-1 space-y-1",
  name: "break-words text-body-sm font-semibold text-ink",
  path: "break-words text-caption text-ink-muted",
  meta: "flex shrink-0 items-center gap-2 text-caption text-ink-muted",
  stack: "min-w-0 space-y-4",
  expandButton:
    "cursor-pointer text-caption font-semibold text-brand underline-offset-2 hover:underline",
  row: "min-w-0 space-y-2 border-b border-line/40 py-3",
  label: "text-caption font-medium text-ink-muted",
  value: "min-w-0 break-words text-body-sm text-ink",
  listItem: "min-w-0 border-b border-line/40 py-3 last:border-b-0",
  summary: "flex min-w-0 items-start gap-3",
  details: "min-w-0 space-y-3 border-b border-line/50 py-3",
  detailsToggle: "cursor-pointer text-caption font-medium text-ink-muted",
  title: "break-words font-semibold text-body-sm text-ink",
} as const;
