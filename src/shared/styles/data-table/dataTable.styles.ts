export const dataTableStyles = {
  section: "min-w-0 space-y-5",
  sectionFullscreen:
    "fixed inset-0 z-50 m-0 h-screen w-screen overflow-y-auto bg-canvas p-6 max-sm:h-[var(--visible-viewport-height,100dvh)] max-sm:px-[max(0.75rem,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))] max-sm:pt-[max(0.75rem,env(safe-area-inset-top,0px))] max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] shadow-2xl backdrop-blur-md animate-in fade-in-50 duration-200",
  /** Visually-hidden loading announcement paired with `aria-busy` on the section. */
  loadingHint: "sr-only",
  skeletonHeight: "h-12 w-full",
  errorBox: "flex flex-wrap items-center justify-between gap-3",
  paginationWrapper: "flex justify-center border-t border-line/70 pt-2",
} as const;

export const tableScrollShellStyles = {
  group: "min-w-0",
  desktopOnly: "hidden lg:block",
  focus:
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  viewport:
    "relative isolate min-w-0 overflow-x-auto rounded-md border border-line bg-surface shadow-card-hairline [contain:paint] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  withScrollbar: "table-scrollport-with-rail rounded-t-none",
  scrollbarRail:
    "table-scrollbar-rail rounded-t-md border border-b-0 border-line bg-surface px-3 py-1.5",
  scrollbar:
    "table-horizontal-scrollbar block w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
} as const;

export const dataTableDesktopStyles = {
  tableFixed: "table-fixed w-full min-w-0",
  headerRow: "border-line",
  pinnedSelectionHead:
    "sticky left-0 z-20 bg-[color-mix(in_srgb,var(--paper)_70%,var(--surface))] group-hover:bg-[color-mix(in_srgb,var(--paper)_70%,var(--surface))]",
  headAutoTruncate: "max-w-[14rem]",
  headText: "text-[0.75rem] uppercase tracking-[0.04em]",
  rowInteractive:
    "cursor-pointer focus-visible:bg-[color-mix(in_srgb,var(--brand-subtle)_40%,var(--surface))]",
  cellFixed: "max-w-0",
  cellAutoTruncate: "max-w-[14rem]",
} as const;

export const dataTableHeaderStyles = {
  container:
    "group/table-header flex flex-wrap items-center justify-between gap-2 sm:gap-3 max-sm:has-[[data-compact-table-toolbar]]:flex-col max-sm:has-[[data-compact-table-toolbar]]:flex-nowrap max-sm:has-[[data-compact-table-toolbar]]:items-stretch",
  resultCount:
    "text-body-sm text-ink-muted max-sm:group-has-[[data-compact-table-toolbar]]/table-header:order-last max-sm:group-has-[[data-compact-table-toolbar]]/table-header:mt-0",
  titleGroup:
    "min-w-0 space-y-1 max-sm:group-has-[[data-compact-table-toolbar]]/table-header:contents",

  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  buttonGroup:
    "flex flex-wrap items-center justify-end max-sm:min-w-0 gap-1.5 sm:gap-2 sm:shrink-0 max-sm:has-[[data-compact-table-toolbar]]:justify-start max-sm:has-[[data-compact-table-toolbar]]:w-full",
  mobileToolbar: "flex w-full min-w-0 items-start gap-1.5",
  moreButton: "ml-auto h-11 shrink-0 gap-1.5 px-2.5 text-body-sm font-medium",
  moreIcon: "size-4 text-ink-muted",
  morePanel:
    "grid w-56 max-w-[var(--radix-popover-content-available-width)] max-h-[var(--radix-popover-content-available-height)] gap-2 overflow-y-auto p-2 [&>button]:w-full [&>button]:justify-start",
  compactIconButton:
    "h-9 w-9 p-0 max-sm:h-11 max-sm:w-auto max-sm:px-2.5 sm:w-auto sm:px-3 gap-1.5 text-body-sm font-medium",
  actionIcon: "size-4 text-ink-muted",
  fullscreenButton:
    "h-9 gap-1.5 text-body-sm font-medium max-sm:h-11 max-sm:px-2.5 sm:hidden lg:inline-flex",
} as const;

export const dataTableMobileStyles = {
  list: "space-y-3 lg:hidden",
  card: "min-w-0 max-sm:p-3 rounded-md border border-line bg-surface p-4 shadow-card-hairline",
  cardInteractive:
    "cursor-pointer transition-colors hover:border-brand/30 hover:bg-brand-subtle/20 active:bg-brand-subtle/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  primaryCell:
    "min-w-0 w-full max-w-none max-sm:[overflow-wrap:anywhere] text-body text-ink",
  dl: "space-y-2.5",
  dlWithPrimary: "mt-3 border-t border-line/80 pt-3",
  rowItem:
    "grid grid-cols-1 gap-y-1 sm:grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] sm:gap-x-3",
  dt: "text-[0.75rem] font-medium uppercase tracking-[0.04em] text-ink-muted",
  dd: "min-w-0 w-full max-w-none [overflow-wrap:anywhere] text-[0.875rem] text-ink",
  actionsWrapper: "mt-4 border-t border-line/80 pt-3",
  actionsAlign: "flex-wrap justify-end",
} as const;

export const dataTableUtilsStyles = {
  imagesWrap: "flex flex-nowrap items-center gap-2",
  imagesOverflow: "text-[0.75rem] text-ink-muted",
} as const;
