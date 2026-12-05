export const ordersPagesStyles = {
  // OrderHistoryPage
  historyLoadingContainer: "storefront-container space-y-3 py-8",
  historySkeletonSmall: "h-8 w-28",
  historySkeletonHeader: "mb-6 h-12 w-48",
  historySkeletonRow: "h-16 w-full",
  historyErrorContainer: "storefront-container",

  // TrackingLookupPage
  trackingWrapper: "relative",
  trackingGlow:
    "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_srgb,var(--brand)_12%,transparent),transparent_55%)]",
  trackingContainer: "storefront-container relative py-8 md:py-12",
  trackingInner: "mx-auto max-w-3xl space-y-6",
  trackingHeader: "space-y-2 text-center sm:text-left",
  trackingEyebrow:
    "text-caption font-semibold uppercase tracking-[0.14em] text-brand",
  trackingTitle:
    "font-display text-[1.75rem] font-semibold tracking-tight text-ink sm:text-[2.25rem]",
  trackingSubtitle: "text-body text-ink-muted",
  trackingErrorCard:
    "flex items-start gap-3 rounded-lg border border-danger/30 bg-danger-subtle px-4 py-3 text-body-sm text-danger",
  trackingErrorIcon: "mt-0.5 h-4 w-4 shrink-0",
  trackingErrorBody: "min-w-0 flex-1 space-y-1",
  trackingErrorTitle: "font-medium text-danger",
  trackingErrorActions: "flex flex-wrap items-center gap-3 pt-1",
  trackingErrorLink:
    "font-medium text-ink underline underline-offset-4 hover:text-brand",

  // OrderDetailPage
  detailNotFoundWrapper: "relative",
  detailNotFoundGlow:
    "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_color-mix(in_srgb,var(--brand)_12%,transparent),transparent_55%)]",
  detailNotFoundContainer: "storefront-container relative py-16 md:py-20",
  detailNotFoundFooter: "mt-4 text-center text-body-sm text-ink-faint",
  detailContinueShoppingLink: "text-brand underline-offset-2 hover:underline",
} as const;
