export const selectStyles = {
  trigger:
    "flex h-11 max-sm:h-auto max-sm:min-h-11 max-sm:gap-2 max-sm:py-2 w-full cursor-pointer items-center justify-between rounded-md border border-line-strong bg-surface-raised px-3.5 text-body text-ink outline-none transition hover:border-ink-muted focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/25 data-[state=open]:border-brand data-[state=open]:ring-2 data-[state=open]:ring-brand/25 aria-[invalid=true]:border-danger disabled:cursor-not-allowed disabled:opacity-50 max-sm:[&>span:first-child]:min-w-0 max-sm:[&>span:first-child]:[overflow-wrap:anywhere] sm:[&>span]:truncate",
  triggerIcon: "shrink-0 text-ink-muted transition-transform duration-200",
  content:
    "relative z-50 max-h-80 max-sm:max-w-[var(--radix-select-content-available-width)] max-sm:max-h-[min(20rem,var(--radix-select-content-available-height))] min-w-[8rem] overflow-hidden rounded-xl border border-line bg-surface-raised shadow-elevation-3 origin-(--radix-select-content-transform-origin) animate-scale-in p-1 data-[state=closed]:animate-scale-out",
  popperContent: "translate-y-1",
  viewport: "p-1",
  popperViewport:
    "sm:h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
  item: "relative flex h-9 max-sm:h-auto max-sm:min-h-11 max-sm:py-2 max-sm:pr-8 max-sm:[&>span:first-child]:[overflow-wrap:anywhere] w-full cursor-pointer select-none items-center rounded-md px-3 text-body-sm text-ink outline-none transition-colors hover:bg-brand-subtle hover:text-ink focus-visible:bg-brand-subtle focus-visible:text-ink data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
  indicatorWrapper: "absolute right-2 flex items-center justify-center",
  indicatorIcon: "text-brand size-3.5",
} as const;
