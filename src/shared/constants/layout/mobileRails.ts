/**
 * Mobile bottom-rail offsets (design spec §3.3). The tab bar is the fixed
 * 3.5rem rail at the bottom of the storefront; every other element that floats
 * above it measures from the same numbers, so raising the bar cannot silently
 * collide with (or leave a gap in) the sticky bars, compare bar and toasts.
 *
 * Tailwind cannot build class names at runtime, so these are whole class
 * strings rather than numeric tokens. Every one of them carries the
 * `env(safe-area-inset-bottom)` offset that `viewport-fit=cover` makes real.
 */

/** Height of the tab bar itself (`min-h-14` = 3.5rem). */
export const MOBILE_TAB_BAR_HEIGHT_CLASS = "min-h-14";

/** Padding that keeps scrolled page content clear of the bar and home indicator. */
export const CONTENT_CLEARANCE_CLASS =
  "pb-[calc(3.5rem+env(safe-area-inset-bottom,0px)+var(--compare-rail-height,0px))]";

/** Space for floating controls painted as part of the mobile footer. */
export const FOOTER_CONTROL_CLEARANCE_CLASS =
  "max-sm:pb-[var(--storefront-extra-rail,0px)]";

/** Maximum search results height inside the visible phone viewport. */
export const SEARCH_RESULTS_HEIGHT_CLASS =
  "max-md:max-h-[min(24rem,calc(var(--visible-viewport-height,100dvh)-7rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px)-var(--storefront-extra-rail,0px)))]";

/** Bottom offset for a bar sitting directly on top of the tab bar. */
export const ABOVE_TAB_BAR_CLASS =
  "bottom-[calc(3.5rem+env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px))]";

/** The Back to top rail stacks above any existing purchase or compare rail. */
export const BACK_TO_TOP_RAIL_CLASS =
  "bottom-[calc(4rem+env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px)+var(--back-to-top-clearance,0px))]";

/** Phone Help shares the rail above any existing purchase or compare rail. */
export const MOBILE_HELP_RAIL_CLASS =
  "max-sm:bottom-[calc(4rem+env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px)+var(--back-to-top-clearance,0px))]";

/** Maximum panel height above the mobile Help button. */
export const MOBILE_HELP_PANEL_HEIGHT_CLASS =
  "max-sm:max-h-[calc(var(--visible-viewport-height,100dvh)-3.5rem-var(--back-to-top-clearance,0px)-3.5rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))]";

/** Inset mobile toast cards over the tab bar and above the home indicator. */
export const MOBILE_TOAST_BOTTOM_CLASS =
  "max-md:bottom-[calc(0.5rem+env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px)+var(--bulk-action-rail-height,0px)+min(0.5rem,var(--bulk-action-rail-height,0px)))]";

/** A desktop toast's padding supplies the gap from the viewport edge. */
export const DESKTOP_TOAST_BOTTOM_CLASS =
  "md:bottom-[calc(env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px)+var(--bulk-action-rail-height,0px)+min(0.5rem,var(--bulk-action-rail-height,0px)))]";

/** The selection bar sits above the home indicator and the visual viewport boundary. */
export const BULK_ACTION_BOTTOM_CLASS =
  "bottom-[calc(0.5rem+env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px))] md:bottom-[calc(1rem+env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px))]";

/** Bottom offset for floating cards, with a gap above the bar. */
export const ABOVE_TAB_BAR_GAP_CLASS =
  "bottom-[calc(4rem+env(safe-area-inset-bottom,0px)+var(--visible-viewport-bottom,0px))]";
