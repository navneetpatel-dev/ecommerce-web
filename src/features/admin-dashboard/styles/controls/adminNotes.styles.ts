export const adminNotesStyles = {
  composer: "space-y-2",
  composerRow: "flex flex-wrap items-center justify-between gap-2",
  list: "divide-y divide-line",
  item: "space-y-2 py-3 first:pt-0 last:pb-0",
  meta: "flex flex-wrap items-center gap-2 text-caption text-ink-muted",
  pinnedTag:
    "rounded-sm bg-brand-subtle px-1.5 py-0.5 font-semibold text-brand",
  body: "whitespace-pre-wrap break-words text-body-sm text-ink",
  editor: "space-y-2",
  actions: "flex flex-wrap items-center gap-2",
  pager:
    "flex items-center justify-between gap-2 pt-2 text-body-sm text-ink-muted",
} as const;
