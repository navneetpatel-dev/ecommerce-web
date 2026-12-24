import { cn } from "@/shared/utils/dom/cn";

export const cartDrawerStyles = {
  backdrop: "fixed inset-0 bg-overlay z-50",
  drawer:
    "fixed right-0 top-0 z-50 flex h-full w-full flex-col overflow-hidden min-[415px]:max-w-sm min-[415px]:border-l min-[415px]:border-line max-[414px]:pl-[env(safe-area-inset-left,0px)] max-sm:h-[var(--visible-viewport-height,100dvh)] bg-surface-raised pt-[env(safe-area-inset-top,0px)] pr-[env(safe-area-inset-right,0px)] shadow-elevation-4 touch-pan-y overscroll-contain",
  header:
    "flex items-center justify-between px-4 h-14 max-sm:h-13 max-sm:px-3 border-b border-line shrink-0",
  title: "text-h3 font-semibold max-sm:text-body",
  headerActions: "flex items-center gap-1",
  scrollArea:
    "min-h-24 max-sm:min-h-0 flex-1 basis-0 space-y-4 overflow-y-auto overflow-x-hidden touch-pan-y overscroll-contain p-4 max-sm:p-3 [--dialog-section-base:var(--surface-raised)]",
  skeletonContainer: "space-y-3",
  skeletonItem: "h-20 w-full rounded-md",
  vendorGroupsList: "min-w-0",
  vendorGroup: "space-y-1",

  // Drawer Summary styles
  summaryContainer:
    "flex min-h-0 flex-col gap-3 border-t border-line px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] max-sm:gap-2 max-sm:px-3 max-sm:pt-3 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]",
  // On a short screen only this part scrolls; the buttons stay in view.
  summaryDetails:
    "min-h-0 space-y-3 overscroll-contain [@media(max-height:720px)]:overflow-y-auto max-sm:max-h-[45dvh] max-sm:[@media(max-height:599px)]:max-h-[40dvh] max-sm:space-y-2 max-sm:overflow-y-auto max-sm:[overflow-anchor:none]",
  summaryActions: "shrink-0 space-y-3 max-sm:space-y-2",
  detailsToggle:
    "text-ink-muted hover:text-brand sm:hidden [&>svg]:motion-safe:transition-transform [&[aria-expanded=true]>svg]:rotate-180",
  details: (expanded: boolean) =>
    cn(
      "max-sm:grid max-sm:motion-safe:transition-[grid-template-rows,margin,opacity,visibility] max-sm:duration-[var(--motion-base)] max-sm:ease-out",
      expanded
        ? "max-sm:grid-rows-[1fr]"
        : "max-sm:grid-rows-[0fr] max-sm:mb-0! max-sm:opacity-0 max-sm:invisible",
    ),
  detailsBody: "max-sm:min-h-0 max-sm:overflow-hidden",
  pricingList: "space-y-1.5 text-body-sm max-sm:space-y-1",
  subtotalRow: "flex justify-between gap-3",
  subtotalLabel: "text-ink-muted",
  subtotalValue: "tabular-nums text-ink",
  taxShippingBreakdown: "space-y-1.5 text-body-sm max-sm:space-y-1",
  totalRow: "flex items-center justify-between gap-2",
  totalHeading: "flex items-center gap-1",
  totalLabel: "text-body font-medium",
  totalValue: "text-h3 font-bold text-brand",
  totalFallback: "text-body font-medium",
  unavailableWarning:
    "rounded-sm bg-warning-subtle px-3 py-2 text-body-sm text-warning-foreground",
  fullWidthButton: "w-full",
} as const;
