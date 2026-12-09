export const vendorSpotlightSectionStyles = {
  loadingHeader: "mb-6 space-y-2",
  heading: "font-display text-[1.75rem] leading-tight text-ink",
  grid: "grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-6",
  skeletonCard: "overflow-hidden rounded-md border border-line bg-surface",
  skeletonMedia: "aspect-[16/10] w-full rounded-none",
  skeletonBody: "space-y-3 p-4",
  skeletonTitle: "h-5 w-2/3",
  skeletonText: "h-3 w-full",
  skeletonMeta: "h-3 w-24",
  headerRow:
    "mb-6 flex items-end justify-between gap-4 max-sm:flex-wrap max-sm:gap-2",
  eyebrow: "mb-2",
  browseAllLink:
    "inline-flex shrink-0 max-sm:min-h-11 items-center gap-1 text-body-sm text-brand hover:underline",
  card: "group flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-line bg-surface shadow-elevation-1 transition-all duration-200 hover:border-ink/20 hover:shadow-elevation-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  mediaWrapper:
    "relative block aspect-[16/10] w-full overflow-hidden bg-[color-mix(in_srgb,var(--brand)_10%,var(--paper))]",
  imageCover:
    "object-cover transition-transform duration-300 group-hover:scale-[1.03]",
  mediaImage: "absolute inset-0",
  fallbackWrapper: "flex h-full w-full items-center justify-center",
  fallbackInitials:
    "font-display text-[2.5rem] leading-none tracking-tight text-brand",
  // A link is inline by default, which would drop its padding.
  cardBody: "block flex-1 space-y-3 p-4",
  vendorName:
    "max-sm:[overflow-wrap:anywhere] sm:truncate font-display text-[1.25rem] leading-tight text-ink transition-colors group-hover:text-brand",
  vendorKnownFor:
    "mt-1.5 max-sm:[overflow-wrap:anywhere] sm:line-clamp-2 min-h-[2lh] text-body-sm leading-relaxed text-ink-muted",
} as const;
