export const CARD_DETAILS_STYLES = {
  // min-w-0 lets the column shrink to the card on phones instead of widening the page.
  root: "mt-3 block min-w-0 space-y-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  // Two lines are always kept, so a short name does not pull the rows below it up.
  title:
    "min-h-[2lh] font-sans text-body font-medium text-ink line-clamp-2 group-hover:text-brand group-focus-within:text-brand transition-colors",
  // One line: the discount sits on the picture, and a long MRP is cut short.
  priceRow: "flex h-6 min-w-0 items-baseline gap-x-2 overflow-hidden",
  priceNote: "text-caption font-medium leading-snug text-info",
  priceFrom: "font-sans text-body-sm text-ink-muted",
  basePrice: "whitespace-nowrap font-sans text-body font-semibold text-brand",
  compareAtPrice:
    "min-w-0 truncate font-sans text-body-sm text-ink-faint line-through",
  // A "From" price leaves a phone card no room for the MRP; the picture shows the saving.
  hiddenOnPhones: "max-sm:hidden",
  // Kept even when empty, so cards with and without cashback line up.
  extraRow: "flex h-5 min-w-0 items-center",
} as const;
