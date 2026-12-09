import {
  HOVER_ON_SURFACE,
  HOVER_TEXT_CLAMP,
} from "@/shared/styles/interaction.styles";

export const headerStyles = {
  headerBase:
    "sticky top-0 z-40 overflow-visible transition-all max-lg:transition-colors duration-200 h-[calc(3.5rem+env(safe-area-inset-top,0px))] pt-[env(safe-area-inset-top,0px)] lg:h-[calc(72px+env(safe-area-inset-top,0px))]",
  headerSolid: "bg-surface border-b border-line shadow-elevation-1",
  container:
    "flex h-full w-full flex-nowrap items-center gap-1.5 px-4 sm:gap-3 md:px-6 lg:gap-4 2xl:gap-6 2xl:px-8 max-[359px]:px-2",
  brandName:
    "min-w-0 shrink truncate max-md:block max-md:min-h-11 max-md:content-center max-md:whitespace-normal max-md:[overflow-wrap:anywhere] text-[1.25rem] font-display font-semibold leading-none max-[399px]:text-[1.125rem] max-[359px]:text-[1rem] sm:text-[1.5rem] lg:text-[1.625rem] xl:text-[1.75rem]",
  brandNameSolid: "text-brand",
  activeSearchButton:
    "max-md:absolute max-md:right-[max(0.25rem,env(safe-area-inset-right,0px))] max-md:bottom-1.5 max-md:z-20",
  spacer: "hidden flex-1 xl:block",
  actionsNav:
    "ml-auto flex shrink-0 items-center gap-1 overflow-visible sm:gap-4",

  walletAnchor: "max-lg:mr-0 max-sm:size-auto max-sm:gap-1",
  walletAmount:
    "pointer-events-none absolute -top-2 left-[calc(100%-4px)] whitespace-nowrap rounded-full bg-brand px-1 font-mono text-[0.625rem] font-medium leading-[0.875rem] text-paper tabular-nums max-sm:static max-sm:max-w-[5.25rem] max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere] max-sm:px-1 max-sm:leading-4",

  // Skeletons
  iconButtonBox: "h-11 w-11 shrink-0 rounded-md",
  walletButtonSkeleton: "max-sm:w-18 sm:mr-4",
  iconButtonBoxDesktop: "hidden lg:block",
  skeletonPlaceholder: "invisible",
  skeletonOverlay: "absolute inset-0",
  ordersSkeleton: "hidden xl:flex items-center gap-1",
  ordersSkeletonBox: "h-8 w-[4.25rem] rounded-md",
  accountSkeletonPill: "border-line bg-surface",
  avatarSkeleton: "size-7 rounded-full sm:size-8",
  chevronSlot: "hidden size-3 shrink-0 sm:block",
  textSkeletonWrapper: "relative inline-flex",
  primaryNavSkeleton: "hidden xl:flex items-center gap-1",
  navCategoriesText:
    "inline-flex h-11 items-center gap-1 px-4 text-[0.875rem] sm:px-5 sm:text-body",
  navCategoriesIconSlot: "size-4",
  navLinkText:
    "inline-block whitespace-nowrap px-3 py-2 text-body-sm font-medium",
  searchSkeletonWrapper: "mx-auto hidden min-w-0 max-w-xl flex-1 md:flex",
  searchSkeletonInput: "h-11 w-full rounded-full",
  menuButtonSkeleton:
    "-ml-2 h-11 w-11 shrink-0 rounded-md xl:hidden max-sm:h-9 max-sm:w-9",
  searchButtonSkeleton: "md:hidden",

  // Desktop Primary Nav
  desktopNav: "hidden xl:flex items-center gap-1",
  relativeWrapper: "relative",
  categoriesButtonBase: "gap-1",
  categoriesChevron: "transition-transform",
  categoriesChevronOpen: "rotate-180",
  primaryLink:
    "whitespace-nowrap px-3 py-2 rounded-md text-body-sm font-medium transition-colors",
  primaryLinkSolid: `text-ink ${HOVER_ON_SURFACE}`,
  searchWrapper: "mx-auto hidden min-w-0 max-w-xl flex-1 md:flex",

  // Account Section
  loginLink:
    "hidden sm:inline-flex items-center px-3 py-1.5 text-body-sm font-medium rounded-md transition-colors",
  loginLinkSolid: `text-ink ${HOVER_ON_SURFACE}`,
  ordersLinkWrapper: "hidden xl:flex items-center gap-1",
  ordersLink:
    "px-3 py-1.5 text-body-sm font-medium rounded-md transition-colors",
  ordersLinkSolid: HOVER_ON_SURFACE,
  dashboardLink:
    "hidden xl:inline-flex items-center px-3 py-1.5 text-body-sm font-medium rounded-md transition-colors",
  dashboardLinkSolid: "text-brand hover:bg-brand-subtle",

  // Account Menu
  accountDesktopOnly: "max-lg:hidden",
  triggerSvgSize: "[&_svg]:!size-[0.875rem] sm:[&_svg]:!size-3",
  triggerSolid: `border-line bg-surface ${HOVER_ON_SURFACE}`,
  avatar: "size-7 border-0 sm:size-8 sm:border sm:border-line/70",
  avatarFallback:
    "flex items-center justify-center bg-brand-subtle text-[0.6875rem] font-semibold leading-none text-ink sm:text-[0.75rem]",
  userRoundIcon: "block shrink-0",
  accountChevron: "hidden shrink-0 sm:block transition-transform",
  accountChevronSolid: "text-ink-muted",
  accountChevronOpen: "rotate-180",
  dropdown: "absolute right-0 top-full z-50 w-60 pt-2.5",
  dropdownMenu:
    "overflow-hidden border border-line bg-surface shadow-elevation-4",
  userHeader: "border-b border-line bg-paper/60 px-4 py-3",
  userName: "truncate text-[0.875rem] font-medium text-ink",
  userEmail: "truncate text-[0.75rem] text-ink-muted",
  linksList: "py-0.5",
  menuGroups: "max-h-[min(80vh,40rem)] overflow-y-auto py-1",
  menuGroup: "border-b border-line/70 py-1 last-of-type:border-b-0",
  menuGroupTitle:
    "px-4 pb-0.5 pt-2 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-ink-faint",
  menuSignOut: `flex w-full max-sm:min-h-11 items-center gap-2 border-t border-line/70 px-4 py-2 text-left text-[0.875rem] text-ink-muted transition-colors disabled:opacity-60 ${HOVER_ON_SURFACE} ${HOVER_TEXT_CLAMP}`,
  menuSignOutIcon: "h-4 w-4",
  menuItem: `block max-sm:flex max-sm:min-h-11 max-sm:items-center px-4 py-1.5 text-[0.875rem] text-ink-muted transition-colors ${HOVER_ON_SURFACE} ${HOVER_TEXT_CLAMP}`,

  // Header Menu Button
  storefrontMenuButton:
    "xl:hidden -ml-2 max-sm:size-11 max-sm:min-h-11 max-sm:max-h-11",
  workspaceMenuButton: "lg:hidden -ml-2",
  workspaceMenuIcon: "text-ink",
} as const;
