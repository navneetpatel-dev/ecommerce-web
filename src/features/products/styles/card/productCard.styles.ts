export const PRODUCT_CARD_STYLES = {
  // `isolate` keeps the heart and badges under the sticky toolbars.
  root: "group relative isolate flex h-full min-w-0 flex-col",
  mobileControlsWrapper:
    "mt-auto min-h-[calc(var(--product-card-row-reserve,1)*3.25rem)] pt-2 max-sm:empty:[display:var(--product-card-empty-slot,block)] md:hidden",
  compareHint: "mt-2",
  compareLabel:
    "flex items-center gap-2 max-sm:min-h-11 text-body-sm text-ink-muted",
  controlMotionDiv: "w-full",
  // One pill on every screen: over the picture on desktop, under the details on phones.
  controlButton:
    "w-full rounded-full border border-line bg-surface/90 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal max-sm:py-2 text-ink backdrop-blur-xs hover:bg-surface",
  spinner:
    "animate-spin h-4 w-4 border-2 border-ink border-t-transparent rounded-full",
} as const;
