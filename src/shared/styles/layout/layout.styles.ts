import { MOBILE_TAB_BAR_HEIGHT_CLASS } from "@/shared/constants/layout/mobileRails";
import { OVERLAY_BACKDROP } from "../common.styles";

export const mobileTabBarStyles = {
  nav: `fixed bottom-0 max-md:bottom-[var(--visible-viewport-bottom,0px)] left-[env(safe-area-inset-left,0px)] right-[env(safe-area-inset-right,0px)] z-40 flex ${MOBILE_TAB_BAR_HEIGHT_CLASS} items-stretch overflow-visible border-t border-line bg-surface lg:hidden`,
  tabItem:
    "flex min-h-11 min-w-11 flex-1 basis-0 flex-col items-center justify-center gap-0.5 overflow-visible px-0.5 py-1 text-ink-muted",
  tabItemActive: "text-brand",
  textLabel: "text-caption leading-tight",
  textLabelNormal: "text-caption leading-tight font-normal",
  profileAvatar: "size-8 border border-line/70",
  profileAvatarActive: "ring-2 ring-brand ring-offset-2 ring-offset-surface",
  profileAvatarImage: "object-cover",
  profileAvatarFallback: "bg-brand-subtle",
  profileAvatarSkeleton: "size-8 rounded-full",
  skeletonIcon: "size-5 rounded-md",
  skeletonLabelW8: "h-2 w-8 rounded-sm",
  skeletonLabelW6: "h-2 w-6 rounded-sm",
  cartButton:
    "flex min-h-11 min-w-11 flex-1 basis-0 flex-col items-center justify-center gap-0.5 px-0.5 py-1 text-ink-muted h-auto max-h-none w-auto !overflow-visible hover:bg-transparent hover:text-ink-muted",
} as const;

export const sidebarNavStyles = {
  aside:
    "sticky top-14 z-20 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 self-start lg:top-[72px] lg:flex lg:h-[calc(100dvh-72px)] lg:flex-col border-r border-line",
  asideDashboard: "bg-paper",
  asideSurface: "bg-surface",
  headerWrapper: "shrink-0 px-4 pt-4 pb-0",
  nav: "min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 pb-6",
  navWithHeader: "pt-1",
  navWithoutHeader: "pt-4",
  categoryGroup: "space-y-0.5 not-first:mt-6",
  categoryHeader:
    "px-3 pb-1 text-caption leading-snug font-semibold text-ink-muted",
  linkBase:
    "flex h-11 items-center gap-3 rounded-md px-3 text-body-sm font-medium transition-colors lg:h-9",
  linkActive: "bg-brand-subtle font-semibold text-brand",
  linkInactive: "text-ink-muted hover:bg-brand-subtle hover:text-ink",
} as const;

export const workspaceNavDrawerStyles = {
  backdropWrapper: "pointer-events-none fixed inset-0 z-50 lg:hidden",
  backdropFade: "absolute inset-0",
  backdrop: OVERLAY_BACKDROP,
  panel:
    "absolute left-[env(safe-area-inset-left,0px)] top-0 bottom-[env(safe-area-inset-bottom,0px)] flex w-72 flex-col bg-surface pt-[env(safe-area-inset-top,0px)] shadow-elevation-4 touch-pan-y",
  header: "flex h-14 items-center justify-between border-b border-line px-4",
  title: "text-h3 font-semibold text-brand",
  closeButton: "text-ink-muted hover:text-ink",
  nav: "flex-1 touch-pan-y space-y-1 overflow-y-auto overscroll-contain p-4",
  categoryGroup: sidebarNavStyles.categoryGroup,
  categoryHeader: sidebarNavStyles.categoryHeader,
} as const;
