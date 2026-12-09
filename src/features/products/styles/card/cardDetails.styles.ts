export const CARD_DETAILS_STYLES = {
  // min-w-0 lets the column shrink to the card on phones instead of widening the page.
  root: "mt-3 block min-w-0 space-y-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  title:
    "font-sans text-body font-medium text-ink max-sm:[overflow-wrap:anywhere] sm:line-clamp-2 group-hover:text-brand group-focus-within:text-brand transition-colors",
  // One line: the discount sits on the picture, and a long MRP is cut short.
  priceRow:
    "flex h-6 min-w-0 items-baseline gap-x-2 overflow-hidden max-sm:h-auto max-sm:min-h-6 max-sm:flex-wrap max-sm:overflow-visible",
  priceNote: "text-caption font-medium leading-snug text-info",
  priceFrom: "font-sans text-body-sm text-ink-muted",
  basePrice: "whitespace-nowrap font-sans text-body font-semibold text-brand",
  compareAtPrice:
    "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate font-sans text-body-sm text-ink-faint line-through",
  // Empty metadata slots only reserve space in multi-column listings.
  extraRow:
    "flex h-5 min-w-0 items-center max-sm:h-auto max-sm:min-h-[calc(var(--product-card-row-reserve,1)*1.25rem)] max-sm:empty:[display:var(--product-card-empty-slot,flex)]",
} as const;
