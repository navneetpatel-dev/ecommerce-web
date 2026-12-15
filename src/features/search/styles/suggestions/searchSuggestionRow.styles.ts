export const searchSuggestionRowStyles = {
  typeIcon: "h-4 w-4",
  thumbImageWrapper:
    "relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-line bg-paper",
  thumbImage:
    "h-full w-full object-cover transition-transform duration-300 group-hover/row:scale-[1.04]",
  fallbackThumb:
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-brand-subtle text-brand transition-colors duration-200 group-hover/row:border-brand/25 group-hover/row:bg-brand group-hover/row:text-on-brand",
  fallbackInitial: "font-display text-body leading-none tracking-tight",
  row: "group/row flex w-full items-center transition-colors duration-150",
  rowButton:
    "flex min-w-0 flex-1 items-center gap-3 max-sm:min-h-11 max-sm:gap-2 px-3 py-2.5 text-left outline-none focus-visible:bg-brand-subtle/70",
  optionWithPreview: "min-h-16",
  previewButton:
    "ml-3 flex size-11 max-sm:ml-0 shrink-0 cursor-zoom-in items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  rowActive: "bg-brand-subtle/80",
  rowInactive: "hover:bg-brand-subtle/40",
  contentCol: "min-w-0 flex-1",
  nameRow: "flex items-center gap-2",
  nameText:
    "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-body font-medium leading-snug text-ink transition-colors group-hover/row:text-brand",
  nameActive: "text-brand",
  metaRow: "mt-0.5 flex min-w-0 items-center gap-2 max-sm:flex-wrap",
  typeBadge:
    "inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-surface px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-ink-muted",
  metaText:
    "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-body-sm text-ink-muted",
  arrowButton:
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-transparent text-ink-faint transition-all duration-200 group-hover/row:border-line group-hover/row:bg-surface group-hover/row:text-brand",
  arrowActive: "border-line bg-surface text-brand",
  arrowIcon: "h-3.5 w-3.5",
  srOnly: "sr-only",
  match:
    "bg-transparent font-semibold text-ink underline decoration-brand/60 underline-offset-2",
} as const;
