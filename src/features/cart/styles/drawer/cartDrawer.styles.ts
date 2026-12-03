export const cartDrawerStyles = {
  backdrop: "fixed inset-0 bg-overlay z-50",
  drawer:
    "fixed right-0 top-0 z-50 flex h-full w-full flex-col overflow-hidden sm:max-w-sm sm:border-l sm:border-line bg-surface-raised pt-[env(safe-area-inset-top,0px)] pr-[env(safe-area-inset-right,0px)] shadow-elevation-4 overscroll-contain",
  header:
    "flex items-center justify-between px-4 h-14 border-b border-line shrink-0",
  title: "text-[1.125rem] font-semibold",
  headerActions: "flex items-center gap-1",
  scrollArea:
    "min-h-0 flex-1 space-y-4 overflow-auto overscroll-contain p-4 [--dialog-section-base:var(--surface-raised)]",
  skeletonContainer: "space-y-3",
  skeletonItem: "h-20 w-full rounded-md",
  vendorGroupsList: "min-w-0",
  vendorGroup: "space-y-1",

  // Drawer Summary styles
  summaryContainer:
    "shrink-0 space-y-3 border-t border-line px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]",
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
