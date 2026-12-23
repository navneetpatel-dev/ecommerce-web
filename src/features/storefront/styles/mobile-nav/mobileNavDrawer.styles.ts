import { OVERLAY_BACKDROP } from "@/shared/styles/common.styles";
import { cn } from "@/shared/utils/dom/cn";

export const mobileNavDrawerStyles = {
  overlayWrapper: "pointer-events-none fixed inset-0 z-50 xl:hidden",
  backdropFade: "absolute inset-0",
  backdrop: OVERLAY_BACKDROP,
  drawer:
    "absolute left-[env(safe-area-inset-left,0px)] top-[var(--visible-viewport-top,0px)] bottom-[calc(env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px))] flex w-[min(20rem,calc(100%-2rem-env(safe-area-inset-left,0px)-env(safe-area-inset-right,0px)))] flex-col border-r border-line bg-surface pt-[env(safe-area-inset-top,0px)] shadow-elevation-4 touch-pan-y",
  header:
    "flex min-h-16 shrink-0 items-center justify-between border-b border-line px-4",
  title: "font-display text-[1.5rem] leading-tight text-ink",
  closeButton:
    "size-11 border border-line bg-surface-raised hover:bg-brand-subtle rounded-md",
  nav: "min-h-0 flex-1 touch-pan-y space-y-3 overflow-y-auto overscroll-contain px-3 py-3",
  linkGroup:
    "space-y-2.5 rounded-lg border border-line bg-surface-raised p-2.5",
  groupHeading: "px-1.5 pt-0.5 text-caption font-semibold text-ink-muted",
  linkGrid: "grid grid-cols-2 gap-1",
  linkItem: "min-w-0 only:col-span-2",
  navLink:
    "flex min-h-11 min-w-0 items-center gap-2 rounded-md px-1.5 py-2 text-body-sm font-medium text-ink transition-colors hover:bg-brand-subtle hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand",
  navIcon: "size-4 shrink-0 text-brand",
  navLabel: "min-w-0 [overflow-wrap:anywhere]",
  skeletonWrapper:
    "space-y-2 rounded-lg border border-line bg-surface-raised p-3",
  skeletonTitle: "h-4 w-16",
  skeletonItem: "h-10 w-full",
  loginLink:
    "flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface-raised px-3 py-2 text-body-sm font-medium text-brand transition-colors hover:bg-brand-subtle focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand",

  /*
   * Categories — the navbar's tile language (department tile with a brand icon square and
   * child pills), re-sized for the drawer's left column and collapsed into dropdowns: the
   * section opens from the "Categories" row, each department drops its pills down when
   * tapped. Deliberately a local copy of that look: the mega menu is a wide hover panel and
   * must not inherit drawer spacing.
   */
  categorySection: "space-y-2 border-t border-line pt-2",
  categoryHeaderRow: "flex items-center justify-between gap-1.5",
  categoryToggle:
    "flex min-w-0 flex-1 items-center justify-between gap-2 rounded-md px-1.5 py-1 min-h-11 text-left hover:bg-brand-subtle outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
  categoryToggleText: "flex min-w-0 items-center gap-2",
  categoryChevron:
    "h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200",
  categoryChevronOpen: "rotate-180",
  categoryHeaderTitle:
    "max-sm:[overflow-wrap:anywhere] sm:truncate text-[0.875rem] font-semibold text-ink",
  /** How many categories the drawer is holding — a chip, not a line of copy. */
  categoryCountPill:
    "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full border border-brand/25 bg-brand-subtle px-1.5 text-[0.6875rem] font-semibold tabular-nums leading-none text-brand",
  /** The pill is a bare number on screen; this carries it for assistive tech. */
  categoryCountSrText: "sr-only",
  categoryEmptyText: "px-3 py-2 text-body-sm text-ink-faint",
  viewAllLink:
    "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-2 py-1.5 text-body-sm font-medium text-brand transition-colors hover:bg-brand-subtle focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand",
  arrowIcon: "size-3 shrink-0",
  categoryList: "space-y-2",
  categoryTile: cn(
    "group/tile rounded-lg border border-line bg-paper/40 transition duration-200",
    "hover:border-brand/30 hover:bg-brand-subtle hover:shadow-elevation-1",
  ),
  categoryTileOpen: "border-brand/30 bg-brand-subtle shadow-elevation-1",
  categoryTileHeader:
    "flex w-full items-center gap-3 rounded-lg p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
  categoryIconWrapper:
    "relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-brand-subtle text-brand transition-colors group-hover/tile:bg-brand group-hover/tile:text-on-brand",
  categoryCoverImage: "object-cover",
  categoryCoverLayer: "absolute inset-0",
  categoryIcon: "h-4 w-4",
  categoryTextWrapper: "min-w-0 flex-1",
  categoryName:
    "block max-sm:[overflow-wrap:anywhere] sm:truncate text-[0.875rem] font-semibold text-ink transition-colors group-hover/tile:text-brand",
  categoryChildCount: "mt-0.5 block text-caption text-ink-faint",
  categoryPanel: "space-y-2 px-3 pb-3",
  categoryPills: "flex flex-wrap gap-1.5",
  categoryPillItem: "min-w-0 max-w-full",
  categoryPill: cn(
    "inline-flex min-h-11 max-w-full items-center rounded-full border border-line bg-surface px-2.5 py-1",
    "text-caption font-medium text-ink-muted transition-colors",
    "hover:border-brand/25 hover:bg-brand-subtle hover:text-brand",
  ),
  categoryPillName: "min-w-0 [overflow-wrap:anywhere]",
  categoryMoreLink:
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 py-1 text-caption font-medium text-brand hover:underline",
  categoryDepartmentLink:
    "inline-flex min-h-11 items-center gap-1 text-caption font-medium text-brand hover:underline",
} as const;
