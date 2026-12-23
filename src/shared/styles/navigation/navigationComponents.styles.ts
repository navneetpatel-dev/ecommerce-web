import {
  BACK_TO_TOP_RAIL_CLASS,
  ABOVE_TAB_BAR_GAP_CLASS,
} from "@/shared/constants/layout/mobileRails";

export const breadcrumbStyles = {
  nav: "flex flex-wrap items-center gap-x-1 gap-y-0.5 text-caption leading-none text-ink-faint",
  fullTrail: "hidden min-w-0 md:flex",
  parentLink:
    "inline-flex min-h-11 min-w-0 max-w-full items-center gap-1.5 rounded-md px-2 text-body-sm font-medium text-ink transition-colors hover:bg-brand-subtle hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:hidden",
  parentIcon: "size-4 shrink-0 text-brand",
  parentLabel: "min-w-0 [overflow-wrap:anywhere]",
  entry: "inline-flex items-center gap-1",
  separator: "h-3 w-3 shrink-0 text-ink-faint/70",
  lastLabel: "font-medium text-ink-muted",
  link: "transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none",
} as const;

export const paginationStyles = {
  mobileContainer:
    "flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1",
  mobileText: "text-body-sm text-ink-muted",
  desktopContainer: "flex flex-wrap items-center justify-center gap-2",
  ellipsis:
    "inline-flex h-11 min-w-11 items-center justify-center text-body-sm text-ink-muted",
  activePage:
    "border-brand/40 bg-brand-subtle font-semibold text-brand hover:bg-brand-subtle",
} as const;

export const scrollToTopStyles = {
  rail: `max-sm:fixed max-sm:right-[max(0.5rem,env(safe-area-inset-right,0px))] max-sm:z-40 max-sm:flex ${BACK_TO_TOP_RAIL_CLASS} sm:contents`,
  button: `group/back-to-top fixed ${ABOVE_TAB_BAR_GAP_CLASS} right-[max(0.5rem,env(safe-area-inset-right,0px))] z-40 mb-[calc(0.5rem+var(--back-to-top-clearance,0px))] rounded-full border-0 bg-transparent hover:bg-transparent motion-safe:animate-scale-in lg:bottom-6 lg:right-6 lg:mb-0 max-sm:static max-sm:mb-0`,
  face: "pointer-events-none grid size-8 shrink-0 place-items-center rounded-full border border-line bg-surface/95 text-ink shadow-elevation-1 transition-colors group-hover/back-to-top:bg-brand-subtle max-sm:size-11 max-sm:border-line-strong max-sm:bg-surface max-sm:shadow-elevation-2 max-sm:group-hover/back-to-top:shadow-elevation-3",
} as const;

export const continueShoppingStyles = {
  link: "inline-flex max-sm:min-h-11 items-center gap-2 text-[0.875rem] font-medium leading-none text-brand transition-colors hover:text-brand-hover",
  arrowIcon: "relative top-px h-4 w-4 shrink-0",
} as const;
