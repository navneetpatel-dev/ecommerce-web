export const copyableTextLayout = {
  root: "group/copy inline-flex items-center gap-1.5 max-sm:min-w-0 max-sm:max-w-full",
  value:
    "font-mono text-ink select-all max-sm:min-w-0 max-sm:[overflow-wrap:anywhere]",
  button:
    "inline-flex size-5 items-center justify-center rounded-sm p-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand max-sm:size-11 max-sm:shrink-0",
  idle: "text-ink-muted/50 hover:text-ink hover:bg-surface-raised opacity-0 group-hover/copy:opacity-100 focus-visible:opacity-100 max-sm:opacity-100",
} as const;

export const keysetDataTableStyles = {
  container: "space-y-4",
} as const;

export const tableRowActionsStyles = {
  container: "relative flex shrink-0 items-center justify-end",
  triggerBtn: [
    "h-8 w-8 max-sm:size-11 shrink-0 p-0 text-ink-muted hover:text-ink [&_svg]:size-4",
    "focus:data-[row-focus-restored]:outline-solid focus:data-[row-focus-restored]:outline-2 focus:data-[row-focus-restored]:-outline-offset-2 focus:data-[row-focus-restored]:outline-brand",
  ].join(" "),
} as const;

export const mobileTableSortStyles = {
  trigger:
    "w-auto min-w-0 max-w-full gap-2 px-2.5 text-body-sm lg:hidden [&>span]:mr-auto",
  compactTrigger:
    "max-sm:h-11 max-sm:flex-1 max-sm:gap-1.5 max-sm:px-3 max-sm:[&>span]:truncate",
  /** Only the arrows show; the chosen order stays as the accessible value. */
  iconTrigger:
    "max-sm:size-11 max-sm:shrink-0 max-sm:justify-center max-sm:px-0 max-sm:[&>span]:sr-only max-sm:[&>svg:last-child]:hidden",
  icon: "size-4 shrink-0 text-ink-muted",
  content: "lg:hidden",
} as const;

export const infiniteLoadMoreStyles = {
  container: "flex flex-col items-center gap-3 border-t border-line/70 pt-4",
  sentinel: "h-1 w-full",
  status: "sr-only",
} as const;

export const mobileTableUtilityStyles = {
  columnRow: "max-sm:min-h-11",
  moveColumn: "max-sm:inline-grid max-sm:size-11 max-sm:place-items-center",
  resetColumns: "max-sm:min-h-11 max-sm:min-w-11",
  exportChoice: "max-sm:min-h-11",
  exportPanel:
    "max-sm:max-w-[var(--radix-popover-content-available-width)] max-sm:max-h-[var(--radix-popover-content-available-height)] max-sm:overflow-y-auto",
} as const;
