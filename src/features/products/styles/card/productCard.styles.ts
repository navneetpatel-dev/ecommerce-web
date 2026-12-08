export const PRODUCT_CARD_STYLES = {
  // `isolate` keeps the heart and badges under the sticky toolbars.
  root: "group relative isolate flex h-full min-w-0 flex-col",
  mobileControlsWrapper:
    "mt-auto min-h-[3.25rem] pt-2 max-sm:min-h-11 md:hidden",
  compareHint: "mt-2",
  compareLabel: "flex items-center gap-2 text-body-sm text-ink-muted",
  controlMotionDiv: "w-full",
  // One pill on every screen: over the picture on desktop, under the details on phones.
  // Phones: 36px to look at, 44px to tap (the pseudo-element reaches 4px past the border, above and below).
  controlButton:
    "w-full rounded-full border border-line bg-surface/90 text-ink backdrop-blur-xs hover:bg-surface max-sm:relative max-sm:h-9 max-sm:max-h-9 max-sm:min-h-9 max-sm:!overflow-visible max-sm:text-[0.8125rem] max-sm:after:absolute max-sm:after:inset-x-0 max-sm:after:-inset-y-[5px] max-sm:after:content-['']",
  spinner:
    "animate-spin h-4 w-4 border-2 border-ink border-t-transparent rounded-full",
} as const;
