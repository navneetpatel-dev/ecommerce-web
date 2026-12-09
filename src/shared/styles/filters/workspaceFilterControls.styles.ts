export const workspaceFilterControlsStyles = {
  header:
    "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-2 gap-y-3 sm:gap-x-4 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-center",
  filterToolbar:
    "col-span-2 row-start-2 justify-self-start max-sm:col-span-1 md:col-span-1 md:col-start-2 md:row-start-1",
  headerExport:
    "col-start-2 row-start-1 justify-self-end max-sm:row-start-2 md:col-start-3",
  headingGroup: "flex min-w-0 items-center gap-2.5 max-sm:col-span-2 sm:gap-4",
  headingIconBox:
    "flex size-10 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-brand-subtle text-brand sm:size-12 lg:size-14",
  headingIcon: "size-5 sm:size-6",
  headingTitle:
    "max-sm:[overflow-wrap:anywhere] max-sm:text-h1 font-display text-display-md leading-none tracking-tight text-ink",
  headingText: "min-w-0",
  headingDetails:
    "mt-1 flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5 text-body-sm text-ink-muted",
  reportName: "min-w-0 break-words font-medium text-ink",
  toolbar: "flex min-w-0 flex-wrap items-center gap-2",
  toggle: "shrink-0 gap-1.5 px-2.5 sm:px-3.5 md:order-last",
  filterCount:
    "rounded-full bg-brand-subtle px-1.5 text-caption font-semibold text-brand",
  desktopTransition: "overflow-hidden md:mt-3 max-md:hidden",
  toggleIcon: "size-4 text-brand",
  clear: "order-last md:order-none gap-1.5 px-2 text-ink-muted",
  clearIcon: "size-4",
  desktopPanel:
    "@container min-w-0 space-y-3 rounded-lg border border-line/80 bg-surface p-4 xl:p-5",
  dateFields:
    "grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2 [&_button]:min-w-0 [&_button]:gap-1 [&_button]:px-2.5",
  sheetDone: "w-full",
} as const;
