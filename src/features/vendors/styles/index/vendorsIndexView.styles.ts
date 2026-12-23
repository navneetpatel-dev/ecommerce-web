import { cn } from "@/shared/utils/dom/cn";

export const vendorsIndexViewStyles = {
  container: "storefront-container py-8 sm:py-10 md:py-14",
  header: "mb-8 max-w-2xl sm:mb-10",
  eyebrow: "mb-2",
  title:
    "font-display text-[2rem] font-semibold leading-tight text-ink md:text-[2.5rem]",
  subtitle: "mt-3 text-body-lg text-ink-muted",
  searchRow: "mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4",
  searchInput: "w-full text-[1rem] sm:max-w-sm sm:text-body",
  resultCount: "text-body-sm text-ink-muted",
  srOnly: "sr-only",
  grid: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3",
  skeletonCard: "rounded-lg border border-line bg-paper/40 p-4",
  skeletonRow: "flex items-start gap-3",
  skeletonAvatar: "h-12 w-12 shrink-0 rounded-lg",
  skeletonContent: "min-w-0 flex-1 space-y-2 pt-1",
  skeletonTitle: "h-4 w-32",
  skeletonSubtitle: "h-3 w-full",
  gridList: "grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3",
  gridItem: "min-w-0",
  tileLink: cn(
    "group/tile flex h-full flex-col rounded-lg border border-line bg-surface p-5 shadow-elevation-1 transition-all duration-200",
    "hover:border-brand/30 hover:bg-surface-raised hover:shadow-elevation-2",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  ),
  tileRow: "flex items-start gap-3",
  logoWrapper:
    "relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-brand-subtle text-brand transition-colors group-hover/tile:bg-brand group-hover/tile:text-on-brand",
  logoImage: "absolute inset-0",
  logoImageCover: "object-cover",
  logoFallbackText: "font-display text-body leading-none",
  tileContent: "min-w-0 flex-1",
  vendorName:
    "block max-sm:[overflow-wrap:anywhere] sm:truncate text-body font-semibold text-ink transition-colors group-hover/tile:text-brand",
  vendorDescription:
    "mt-1 max-sm:[overflow-wrap:anywhere] sm:line-clamp-2 min-h-[2lh] text-body-sm text-ink-muted",
  visitShopRow:
    "mt-auto inline-flex max-sm:min-h-11 items-center gap-1 self-start pt-4 text-body-sm font-medium text-brand",
  arrowIcon:
    "h-3.5 w-3.5 transition-transform group-hover/tile:translate-x-0.5",
} as const;
