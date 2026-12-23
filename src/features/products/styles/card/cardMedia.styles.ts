import { cn } from "@/shared/utils/dom/cn";

export const CARD_MEDIA_STYLES = {
  link: "absolute inset-0 z-10 block",
  imageWrapper: (imageUnavailable: boolean) =>
    cn(
      "aspect-square rounded-lg overflow-hidden bg-surface border border-line relative",
      "transition-colors duration-200",
      imageUnavailable && "group-hover:border-brand",
    ),
  image:
    "object-cover group-hover:scale-[1.03] transition-transform duration-300",
  badges: "absolute left-2 top-2 flex flex-col items-start gap-1",
  lowStockBadge:
    "bg-accent-subtle text-accent text-body-sm font-semibold rounded-sm px-2 py-1",
  outOfStockOverlay:
    "absolute inset-0 bg-overlay flex items-center justify-center",
  outOfStockBadge:
    "bg-surface text-ink text-body-sm font-medium rounded-sm px-3 py-1.5",
  wishlistButton: (isWishlisted: boolean) =>
    cn(
      "group/wishlist absolute top-0.5 right-0.5 z-20 rounded-full border-0 bg-transparent hover:bg-transparent focus-visible:outline-offset-0 md:top-2 md:right-2 md:h-8 md:w-8 md:min-h-8 md:max-h-8",
      isWishlisted ? "text-danger" : "text-ink-muted",
    ),
  wishlistCircle:
    "pointer-events-none flex size-8 items-center justify-center rounded-full border border-line bg-surface shadow-elevation-1 transition-colors group-hover/wishlist:bg-surface",
  wishlistIcon: (isWishlisted: boolean) =>
    cn(isWishlisted && "fill-current", isWishlisted && "animate-pulse-scale"),
  quickAddOverlay: (inCart: boolean) =>
    cn(
      "pointer-events-none absolute inset-x-3 bottom-3 z-20 hidden md:flex",
      "transition-[opacity,transform] duration-200",
      inCart
        ? "opacity-100 translate-y-0 [&_button]:pointer-events-auto"
        : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:[&_button]:pointer-events-auto focus-within:opacity-100 focus-within:translate-y-0 focus-within:[&_button]:pointer-events-auto",
    ),
} as const;
