import { FOOTER_CONTROL_CLEARANCE_CLASS } from "@/shared/constants/layout/mobileRails";

export const FOOTER_ROOT =
  `mt-16 lg:mt-24 border-t border-line bg-surface ${FOOTER_CONTROL_CLEARANCE_CLASS}` as const;
export const FOOTER_DESKTOP_GRID =
  "storefront-container hidden grid-cols-4 gap-8 py-16 lg:grid" as const;
export const FOOTER_SECTION_TITLE =
  "text-body-sm font-semibold text-ink mb-4" as const;
export const FOOTER_DESKTOP_LIST = "space-y-3" as const;
export const FOOTER_MOBILE_LIST = "space-y-2" as const;
export const FOOTER_LINK =
  "text-body-sm text-ink-muted hover:text-ink transition-colors max-sm:flex max-sm:min-h-11 max-sm:items-center max-sm:[overflow-wrap:anywhere]" as const;
export const FOOTER_NEWSLETTER_DESC =
  "text-body-sm text-ink-muted mb-3" as const;

export const FOOTER_MOBILE_CONTAINER =
  "storefront-container py-8 lg:hidden" as const;
export const FOOTER_MOBILE_NEWSLETTER_BOX = "mt-6" as const;
export const FOOTER_MOBILE_NEWSLETTER_TITLE =
  "text-body-sm font-semibold text-ink mb-2" as const;

export const FOOTER_BOTTOM_BAR = "border-t border-line py-6" as const;
export const FOOTER_BOTTOM_ROW =
  "storefront-container flex flex-col items-center justify-between gap-4 sm:flex-row" as const;
export const FOOTER_COPYRIGHT = "text-body-sm text-ink-muted" as const;
export const FOOTER_PAYMENT_METHODS =
  "flex flex-wrap items-center gap-2 text-body-sm text-ink-muted" as const;
export const FOOTER_PAYMENT_CHIP =
  "inline-flex items-center gap-1.5 rounded-sm border border-line bg-surface-raised px-2.5 py-1" as const;
