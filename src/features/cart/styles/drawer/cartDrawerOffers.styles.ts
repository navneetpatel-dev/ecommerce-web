export const cartDrawerOffersStyles = {
  root: "divide-y divide-line border-y border-line motion-reduce:[&_[data-cart-offer-content]]:animate-none!",
  // A direct swap updates height once on phones and fades only the new content.
  swapping:
    "max-sm:[&_[data-cart-offer-content]]:animate-none! max-sm:motion-safe:[&_[data-cart-offer-content][data-state=open]>div]:animate-fade-in",
  item: "border-0",
  trigger:
    "py-2.5 max-sm:min-h-11 text-[0.75rem] font-medium uppercase tracking-[0.06em] text-ink-muted hover:text-ink",
  content: "pb-0",
  // Capped so an open panel never pushes Checkout off the screen. The inner padding
  // keeps focus rings from being clipped by the scroll box.
  panel:
    "max-h-[min(14rem,30dvh)] overflow-y-auto overscroll-contain px-1 pb-3 pt-1",
} as const;
