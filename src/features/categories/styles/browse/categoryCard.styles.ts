import { cn } from "@/shared/utils/dom/cn";

export const categoryCardStyles = {
  cardLink: (hasImage: boolean, className?: string) =>
    cn(
      "group relative block aspect-[4/3] max-sm:flex max-sm:flex-col overflow-hidden rounded-md border border-line bg-paper",
      "transition-colors duration-200",
      !hasImage && "hover:border-brand",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
      "outline-none",
      className,
    ),
  preview: "absolute inset-0 block size-full focus-visible:-outline-offset-2",
  image:
    "object-cover transition-transform duration-300 group-hover:scale-[1.03]",
  overlayWithImage:
    "pointer-events-none absolute inset-0 bg-gradient-to-t from-media-scrim/70 via-media-scrim/20 to-transparent",
  overlayWithoutImage:
    "pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper/90 to-transparent",
  labelRow:
    "absolute inset-x-0 bottom-0 z-10 flex h-10 max-sm:relative max-sm:mt-auto max-sm:h-auto max-sm:min-h-11 max-sm:py-2 items-center justify-between gap-2 px-3 md:px-3.5",
  title: (hasImage: boolean) =>
    cn(
      "max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-body font-medium leading-snug",
      hasImage ? "text-media-ink" : "text-ink group-hover:text-brand",
    ),
  icon: (hasImage: boolean) =>
    cn(
      "h-3.5 w-3.5 shrink-0 transition-all duration-200",
      "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
      hasImage
        ? "text-media-ink/80 group-hover:text-media-ink"
        : "text-ink-muted group-hover:text-brand",
    ),
  moreBadge:
    "pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-media-scrim/65 px-2 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-media-ink shadow-sm backdrop-blur-[2px] md:left-3.5 md:top-3.5",
  moreOverlayBottom:
    "pointer-events-none absolute inset-0 bg-gradient-to-t from-media-scrim/75 via-media-scrim/25 to-media-scrim/10",
  moreOverlayTop:
    "pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-media-scrim/55 to-transparent",
  moreTitle:
    "max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-body font-medium leading-snug text-media-ink",
  moreIcon:
    "h-3.5 w-3.5 shrink-0 text-media-ink/80 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-media-ink",
  mosaicGrid:
    "absolute inset-x-0 bottom-10 top-0 grid grid-cols-2 grid-rows-2 gap-px bg-line",
  mosaicCell: "relative min-h-0 min-w-0",
  mosaicImage: "object-cover",
} as const;
