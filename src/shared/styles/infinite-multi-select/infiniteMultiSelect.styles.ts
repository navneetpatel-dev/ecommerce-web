export const infiniteMultiSelectStyles = {
  root: "space-y-2.5 rounded-xl border border-line-strong/80 bg-paper/50 p-3 shadow-elevation-1",
  listbox:
    "max-h-52 space-y-1 overflow-y-auto overscroll-contain rounded-lg border border-line-strong/70 bg-surface p-2",
  listboxError: "border-danger",
  listboxDisabled: "pointer-events-none opacity-60",
  loading: "px-2 py-2 text-body-sm text-ink-muted",
  empty: "px-2 py-2 text-body-sm text-ink-muted",
  sentinel: "h-1 w-full",
  loadingMore: "px-2 py-1 text-body-sm text-ink-muted",
  summaryText: "text-caption font-medium text-ink-muted",
  optionRow: {
    label:
      "flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-surface-raised",
    checkbox: "mt-0.5",
    richLabel: "items-center",
    richCheckbox: "shrink-0",
    text: "text-body-sm leading-snug text-ink",
  },
} as const;
