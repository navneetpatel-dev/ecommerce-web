/** Toggle chips for list filters (stars, answered state, "with photos"). */
export const filterChipStyles = {
  group:
    "flex flex-wrap items-center gap-2 max-sm:grid max-sm:auto-cols-fr max-sm:grid-flow-col max-sm:gap-1.5",
  chip: "inline-flex h-9 max-sm:h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 max-sm:px-1.5 text-body-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  chipIdle:
    "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink",
  chipActive: "border-brand bg-brand-subtle text-ink",
  chipIcon: "h-3.5 w-3.5",
} as const;

export const sortSelectStyles = {
  root: "relative min-w-0 md:shrink-0",
  label: "sr-only",
  trigger: "h-9 w-[11.5rem] max-sm:h-11 max-sm:w-full text-body-sm",
} as const;
