import { ABOVE_TAB_BAR_CLASS } from "@/shared/constants/layout/mobileRails";

export const checkoutStepActionsStyles = {
  clearance: "h-[var(--purchase-rail-height,4.5rem)] md:h-auto",
  bar: `fixed ${ABOVE_TAB_BAR_CLASS} left-[env(safe-area-inset-left,0px)] right-[env(safe-area-inset-right,0px)] z-30 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-t border-line bg-surface/95 p-3 shadow-elevation-3 backdrop-blur-sm md:static md:w-fit md:grid-cols-[auto_auto] md:gap-3 md:border-t-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none`,
  shortLabel: "hidden min-[481px]:inline md:hidden",
  longLabel: "inline min-[481px]:hidden md:inline",
  button:
    "gap-2 max-[481px]:h-auto max-[481px]:min-h-11 max-[481px]:max-h-none max-[481px]:whitespace-normal max-[481px]:px-2.5 max-[481px]:py-2",
} as const;
