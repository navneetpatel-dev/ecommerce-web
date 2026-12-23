import { TABLE_CARD_MOBILE_LIST } from "../table.styles";

export const dataTableStyles = {
  section: "min-w-0 space-y-5",
  sectionFullscreen:
    "fixed inset-0 z-50 m-0 h-screen w-screen overflow-y-auto bg-canvas p-6 max-sm:h-[var(--visible-viewport-height,100dvh)] max-sm:px-[max(0.75rem,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))] max-sm:pt-[max(0.75rem,env(safe-area-inset-top,0px))] max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] shadow-elevation-4 backdrop-blur-md animate-in fade-in-50 duration-200",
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
    "relative isolate min-w-0 overflow-x-auto rounded-lg border border-line bg-surface shadow-elevation-1 [contain:paint] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  withScrollbar: "table-scrollport-with-rail rounded-t-none",
  scrollbarRail:
    "table-scrollbar-rail rounded-t-lg border border-b-0 border-line bg-surface px-3 py-1.5",
  scrollbar:
    "table-horizontal-scrollbar block w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
} as const;

export const dataTableDesktopStyles = {
  tableFixed: "table-fixed w-full min-w-0",
  headerRow: "border-line",
  pinnedSelectionHead:
    "sticky left-0 z-20 bg-[color-mix(in_srgb,var(--paper)_70%,var(--surface))] group-hover:bg-[color-mix(in_srgb,var(--paper)_70%,var(--surface))]",
  headAutoTruncate: "max-w-[14rem]",
  headText: "text-caption",
  rowInteractive:
    "cursor-pointer focus-visible:bg-[color-mix(in_srgb,var(--brand-subtle)_40%,var(--surface))]",
  cellFixed: "max-w-0",
  cellAutoTruncate: "max-w-[14rem]",
} as const;

export const dataTableHeaderStyles = {
  container:
    "group/table-header relative flex flex-wrap items-center justify-between gap-2 sm:gap-3 max-lg:has-[[data-compact-table-toolbar]]:grid max-lg:has-[[data-compact-table-toolbar]]:grid-cols-[minmax(0,1fr)_auto]",
  resultCount: "min-w-0 text-body-sm text-ink-muted",
  summarySlot:
    "max-lg:group-has-[[data-compact-table-toolbar]]/table-header:order-2 max-lg:group-has-[[data-compact-table-toolbar]]/table-header:col-start-1 max-lg:group-has-[[data-compact-table-toolbar]]/table-header:mt-0",
  titleGroup:
    "min-w-0 space-y-1 empty:hidden max-lg:group-has-[[data-compact-table-toolbar]]/table-header:contents",
  titleSlot: "min-w-0",
  compactTitleFull:
    "max-lg:group-has-[[data-compact-table-toolbar]]/table-header:col-span-full",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  buttonGroup:
    "ms-auto flex min-w-0 flex-wrap items-center justify-end gap-1.5 sm:gap-2 sm:shrink-0 max-lg:has-[[data-compact-table-toolbar]]:contents",
  compactToolbar: "contents",
  compactControls:
    "order-1 col-span-full min-w-0 flex flex-wrap items-center gap-2 empty:hidden max-lg:group-not-has-[[data-table-result-summary]]/table-header:col-span-1",
  compactTools:
    "order-2 col-start-2 flex min-w-0 items-center gap-2 justify-self-end",
  moreButton: "h-11 shrink-0 gap-1.5 px-2.5 text-body-sm font-medium",
  moreIcon: "size-4 text-ink-muted",
  morePanel:
    "grid w-56 max-w-[var(--radix-popover-content-available-width)] max-h-[var(--radix-popover-content-available-height)] gap-2 overflow-y-auto p-2 [&>button]:w-full [&>button]:justify-start",
  compactIconButton:
    "h-9 w-9 p-0 max-sm:h-11 max-sm:w-auto max-sm:px-2.5 sm:w-auto sm:px-3 gap-1.5 text-body-sm font-medium",
  actionIcon: "size-4 text-ink-muted",
  fullscreenButton:
    "h-9 gap-1.5 text-body-sm font-medium max-sm:h-11 max-sm:px-2.5 sm:hidden lg:inline-flex",
} as const;

const cardFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export const dataTableMobileStyles = {
  list: TABLE_CARD_MOBILE_LIST,
  selectPage:
    "inline-flex min-h-11 w-fit max-w-full cursor-pointer items-center gap-2.5 rounded-md border border-line bg-surface px-3 text-body-sm font-medium text-ink lg:hidden",
  cardInteractive: `cursor-pointer rounded-sm transition-colors hover:bg-brand-subtle/20 active:bg-brand-subtle/30 ${cardFocus}`,
  cardFocus,
  expandableHeading:
    "min-w-0 self-center rounded-sm max-sm:grid max-sm:min-h-11 max-sm:content-center",
  leadingStatus:
    "flex min-w-0 max-w-full flex-wrap items-center gap-x-3 gap-y-2 [overflow-wrap:anywhere]",
} as const;

export const dataTableUtilsStyles = {
  imagesWrap: "flex flex-nowrap items-center gap-2",
  imagesOverflow: "text-caption text-ink-muted",
} as const;
