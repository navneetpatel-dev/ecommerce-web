export const dateTimePickerStyles = {
  trigger: {
    base: "flex h-11 w-full min-w-[10rem] max-sm:h-auto max-sm:min-h-11 max-sm:min-w-0 max-sm:py-2 cursor-pointer items-center justify-between gap-3 rounded-sm border bg-surface-raised px-3.5 text-left text-body outline-none hover:bg-brand-subtle/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50",
    error: "border-danger",
    defaultBorder: "border-line-strong",
    labelBase: "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate",
    labelSelected: "text-ink",
    labelPlaceholder: "text-ink-faint",
    icon: "shrink-0 ml-1 text-ink-muted",
  },
  popoverContent:
    "w-[min(100vw-2rem,20rem)] max-h-[var(--radix-popover-content-available-height)] space-y-4 overflow-y-auto overscroll-contain p-3 max-sm:w-[min(100vw-0.5rem,22rem)] max-sm:p-px",
  header: "flex items-center justify-between gap-2",
  navButton:
    "flex h-8 w-8 max-sm:size-11 items-center justify-center rounded-sm text-ink-muted transition-colors enabled:hover:bg-brand-subtle enabled:hover:text-ink disabled:cursor-not-allowed disabled:opacity-40",
  monthLabel: "text-[0.875rem] font-semibold tracking-tight text-ink",
  footer: "flex justify-end gap-2",
  calendar: {
    grid: "grid grid-cols-7 gap-1 max-sm:gap-0",
    weekdayHeader:
      "flex h-8 items-center justify-center text-[0.6875rem] font-medium uppercase tracking-wide text-ink-faint",
    emptyCell: "h-8",
    dayButtonBase:
      "flex h-8 max-sm:h-11 items-center justify-center rounded-sm text-body-sm tabular-nums transition-colors",
    dayButtonSelected: "bg-brand font-semibold text-on-brand",
    dayButtonDefault:
      "text-ink enabled:hover:bg-brand-subtle disabled:cursor-not-allowed disabled:opacity-40",
    dayButtonToday: "ring-1 ring-brand/50",
  },
  timeSelectors: {
    container: "grid grid-cols-2 gap-2 border-t border-line pt-3",
    fieldGroup: "space-y-1.5",
    label:
      "text-[0.6875rem] font-medium uppercase tracking-wide text-ink-faint",
  },
} as const;
