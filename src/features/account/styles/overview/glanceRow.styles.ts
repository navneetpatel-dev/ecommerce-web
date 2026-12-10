export const glanceRowStyles = {
  control:
    "grid h-auto min-h-14 max-h-none w-full grid-cols-[auto_minmax(0,1fr)_4.25rem] items-center gap-2.5 rounded-md px-2 py-2 cursor-pointer text-left whitespace-normal transition-colors hover:bg-brand-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand",
  iconTile:
    "grid size-8 shrink-0 place-items-center rounded-md bg-surface-raised text-brand",
  text: "min-w-0 [overflow-wrap:anywhere]",
  label:
    "flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm font-semibold leading-snug text-ink",
  count:
    "rounded-full bg-surface-raised px-2 py-0.5 text-caption font-semibold tabular-nums leading-snug text-ink",
  description:
    "mt-0.5 block text-caption font-normal leading-snug text-ink-muted",
  action:
    "inline-flex items-center justify-self-start gap-1.5 text-body-sm font-medium leading-none text-brand [&_svg]:shrink-0",
} as const;
