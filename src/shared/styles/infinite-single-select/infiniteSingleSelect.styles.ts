export const infiniteSingleSelectStyles = {
  root: "w-full",
  /* As wide as its field, but never so narrow that the option names are unreadable. */
  popoverContent:
    "w-[var(--radix-popover-trigger-width)] min-w-[min(18rem,calc(100vw-1.5rem))] max-w-[calc(100vw-1.5rem)] space-y-2 p-1",
  optionRow: {
    base: "relative flex min-h-10 max-sm:min-h-11 w-full cursor-pointer max-sm:[overflow-wrap:anywhere] select-none items-center rounded-sm px-3.5 py-1.5 pr-9 text-left text-body outline-none hover:bg-brand-subtle focus-visible:bg-brand-subtle disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    selected: "bg-brand-subtle/60",
    labelWrapper: "min-w-0 flex-1",
    label: "line-clamp-2 block break-words text-body-sm font-medium text-ink",
    sublabel: "line-clamp-1 block text-caption font-mono text-ink-muted",
    checkWrapper: "absolute right-2 flex items-center justify-center",
    checkIcon: "text-brand",
  },
  listbox: {
    container: "max-h-56 overflow-y-auto overscroll-contain p-1",
    disabled: "pointer-events-none opacity-60",
    hint: "px-4 py-2 text-body-sm text-ink-muted",
    sentinel: "h-1 w-full",
    loadingMore: "px-4 py-1 text-body-sm text-ink-muted",
    searchFieldContainer: "px-1 pt-1",
    triggerButton:
      "flex h-11 w-full cursor-pointer items-center justify-between rounded-sm border border-line-strong bg-surface-raised px-4 text-left text-body outline-none hover:bg-brand-subtle/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50",
    triggerButtonError: "border-danger",
    triggerButtonMuted: "text-ink-muted",
    triggerButtonLabel:
      "min-w-0 flex-1 max-sm:[overflow-wrap:anywhere] sm:line-clamp-1",
    triggerButtonIcon: "shrink-0 text-ink-muted",
  },
} as const;
