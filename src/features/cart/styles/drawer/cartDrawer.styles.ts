import { cn } from "@/shared/utils/dom/cn";

export const cartDrawerStyles = {
  backdrop: "fixed inset-0 bg-overlay z-50",
  drawer:
    "fixed right-0 top-0 z-50 flex h-full w-full flex-col overflow-hidden sm:max-w-sm sm:border-l sm:border-line bg-surface-raised pt-[env(safe-area-inset-top,0px)] pr-[env(safe-area-inset-right,0px)] shadow-elevation-4 overscroll-contain",
  header:
    "flex items-center justify-between px-4 h-14 border-b border-line shrink-0",
  title: "text-[1.125rem] font-semibold",
  headerActions: "flex items-center gap-1",
  scrollArea:
    "min-h-24 max-sm:min-h-0 flex-1 basis-0 space-y-4 overflow-y-auto overflow-x-hidden overscroll-contain p-4 [--dialog-section-base:var(--surface-raised)]",
  skeletonContainer: "space-y-3",
  skeletonItem: "h-20 w-full rounded-md",
  vendorGroupsList: "min-w-0",
  vendorGroup: "space-y-1",

  // Drawer Summary styles
  summaryContainer:
    "flex min-h-0 flex-col gap-3 border-t border-line px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]",
  // On a short screen only this part scrolls; the buttons stay in view.
  summaryDetails:
    "min-h-0 space-y-3 overscroll-contain [@media(max-height:720px)]:overflow-y-auto max-sm:max-h-[45dvh] max-sm:overflow-y-auto",
  summaryActions: "shrink-0 space-y-3",
  detailsToggle:
    "h-8 max-sm:h-11 max-sm:min-h-11 w-full gap-1.5 text-[0.8125rem] text-brand sm:hidden",
  // Opens and closes with the accordions' timing and easing. Phones only: wider screens
  // always show the details. `invisible` also takes closed controls out of the tab order.
  details: (expanded: boolean) =>
    cn(
      "grid transition-[grid-template-rows,margin,opacity,visibility] duration-[var(--motion-base)] ease-[cubic-bezier(0.2,0,0,1)]",
      expanded
        ? "grid-rows-[1fr]"
        : "grid-rows-[1fr] max-sm:invisible max-sm:!mb-0 max-sm:grid-rows-[0fr] max-sm:opacity-0",
    ),
  detailsBody: "min-h-0 overflow-hidden",
  pricingList: "space-y-1.5 text-body-sm",
  subtotalRow: "flex justify-between gap-3",
  subtotalLabel: "text-ink-muted",
  subtotalValue: "tabular-nums text-ink",
  taxShippingBreakdown: "space-y-1.5 text-body-sm",
  totalRow: "flex items-center justify-between",
  totalLabel: "text-body font-medium",
  totalValue: "text-[1.125rem] font-bold text-brand",
  totalFallback: "text-body font-medium",
  unavailableWarning:
    "rounded-sm bg-warning-subtle px-3 py-2 text-body-sm text-warning-foreground",
  fullWidthButton: "w-full",
} as const;
