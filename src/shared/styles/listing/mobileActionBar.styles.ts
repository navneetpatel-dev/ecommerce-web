/**
 * Sticky mobile action bar for listing surfaces (filters / sort / compare).
 *
 * Two visual densities exist because two listing pages were built with slightly
 * different spacing; the behaviour is shared, the spacing stays per surface.
 *   - `comfortable` — product listing (more vertical padding, no truncation)
 *   - `dense`       — category listing (tighter bar, shorter spacing)
 */
export const mobileActionBarStyles = {
  root: {
    comfortable:
      "sticky top-14 max-sm:top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-20 -mx-4 mb-6 border-y border-line bg-paper/95 px-4 py-3 backdrop-blur-sm xl:hidden lg:top-[72px]",
    dense:
      "sticky top-14 max-sm:top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-20 -mx-4 mb-3 border-y border-line bg-paper/95 px-4 py-2 backdrop-blur-sm xl:hidden lg:top-[72px]",
  },
  row: {
    comfortable:
      "flex items-center max-sm:grid max-sm:grid-cols-3 max-sm:items-stretch gap-2",
    dense:
      "flex items-center max-sm:grid max-sm:grid-cols-3 max-sm:items-stretch gap-1.5 sm:gap-2",
  },
  button: {
    comfortable:
      "min-w-0 flex-1 gap-1.5 max-sm:gap-1 max-sm:px-1 max-sm:h-auto max-sm:max-h-none max-sm:whitespace-normal max-sm:py-2",
    dense:
      "min-w-0 flex-1 gap-1 px-2 max-sm:px-1 max-sm:h-auto max-sm:max-h-none max-sm:whitespace-normal max-sm:py-2 sm:gap-1.5 sm:px-4",
  },
  buttonText: "max-sm:[overflow-wrap:anywhere] sm:truncate",
} as const;

export type MobileActionBarVariant = keyof typeof mobileActionBarStyles.root;
