export const numberInputStyles = {
  container:
    "flex h-11 max-sm:h-auto max-sm:min-h-11 w-full min-w-0 items-stretch overflow-hidden rounded-md border bg-surface-raised transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20",
  borderError: "border-danger",
  borderDefault: "border-line-strong hover:border-ink-muted",
  disabled: "cursor-not-allowed opacity-50",
  prefix:
    "flex shrink-0 items-center border-r border-line-strong bg-paper/60 px-3 text-body-sm font-medium text-ink-muted",
  input:
    "w-full min-w-0 flex-1 bg-transparent px-4 max-sm:px-2 text-[1rem] sm:text-body tabular-nums text-ink outline-none placeholder:text-ink-faint [appearance:textfield]",
  suffix:
    "flex shrink-0 items-center px-3 text-body-sm font-medium text-ink-muted",
  stepperContainer:
    "flex w-11 shrink-0 flex-col border-l max-sm:w-auto max-sm:flex-row border-line-strong",
  stepperBtn:
    "flex flex-1 max-sm:min-w-11 max-sm:min-h-11 items-center justify-center text-ink-muted transition-colors hover:bg-brand-subtle hover:text-ink disabled:pointer-events-none disabled:opacity-40",
  stepperBtnDown:
    "flex flex-1 max-sm:min-w-11 max-sm:min-h-11 items-center justify-center border-t max-sm:border-t-0 max-sm:border-l border-line-strong text-ink-muted transition-colors hover:bg-brand-subtle hover:text-ink disabled:pointer-events-none disabled:opacity-40",
} as const;
