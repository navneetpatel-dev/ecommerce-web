export const PRODUCT_CARD_STYLES = {
  // `isolate` keeps the heart and badges under the sticky toolbars.
  root: "group relative isolate flex h-full min-w-0 flex-col",
  mobileControlsWrapper: "mt-auto min-h-[3.25rem] pt-2 md:hidden",
  compareHint: "mt-2",
  compareLabel: "flex items-center gap-2 text-body-sm text-ink-muted",
  controlMotionDiv: "w-full",
  // One pill on every screen: over the picture on desktop, under the details on phones.
  controlButton:
    "w-full rounded-full border border-line bg-surface/90 text-ink backdrop-blur-xs hover:bg-surface",
  spinner:
    "animate-spin h-4 w-4 border-2 border-ink border-t-transparent rounded-full",
} as const;
