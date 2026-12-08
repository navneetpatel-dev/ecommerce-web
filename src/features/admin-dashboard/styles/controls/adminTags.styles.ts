export const adminTagsStyles = {
  chips: "flex flex-wrap gap-2",
  chip: "inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand-subtle px-3 py-1 text-caption font-semibold text-brand transition-colors",
  chipClose: "size-5 text-brand/75 hover:bg-danger/15 hover:text-danger",
  inputRow: "flex flex-wrap items-center gap-2",
  input: "min-w-0 flex-1",
  inputMeta: "flex items-center justify-between gap-2 text-caption text-danger",
  counter: "tabular-nums text-ink-muted",
  suggestions:
    "flex flex-wrap items-center gap-1.5 text-caption text-ink-muted",
  suggestion:
    "rounded-full border border-dashed border-brand/35 bg-brand-subtle/40 px-2.5 py-0.5 text-caption font-medium text-ink-muted transition-colors hover:border-brand hover:bg-brand-subtle hover:text-brand",
} as const;
