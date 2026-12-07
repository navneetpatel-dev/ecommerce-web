export const adminTagsStyles = {
  chips: "flex flex-wrap gap-2",
  chip: "inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1 text-body-sm font-medium text-ink",
  inputRow: "flex flex-wrap items-center gap-2",
  input: "min-w-0 flex-1",
  inputMeta: "flex items-center justify-between gap-2 text-caption text-danger",
  counter: "tabular-nums text-ink-muted",
  suggestions:
    "flex flex-wrap items-center gap-1.5 text-caption text-ink-muted",
  suggestion:
    "rounded-full border border-dashed border-line px-2.5 py-0.5 text-caption text-ink-muted transition-colors hover:border-brand hover:text-ink",
} as const;
