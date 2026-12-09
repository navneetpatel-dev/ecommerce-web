import { cn } from "@/shared/utils/dom/cn";

export const cartLineStyles = {
  // Compact cart line styles
  // B-63: only the image fades on an unavailable line; dimming the text dropped it
  // to 2.2–3.4:1 contrast. The "Out of stock" badge says why.
  compactRoot: (_available: boolean) =>
    "flex items-start gap-3 py-2 max-sm:gap-2 max-sm:pb-0",
  compactImageWrapper: (available: boolean) =>
    cn(
      "relative h-14 w-14 shrink-0 overflow-hidden rounded-sm max-sm:mt-0.5 max-sm:size-12",
      !available && "opacity-50 grayscale",
    ),
  compactGrid:
    "grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1",
  compactProduct: "min-w-0",
  compactProductWithVendor: "col-span-2",
  compactVendorHeader: "flex items-center justify-between gap-2",
  compactPurchaseRow:
    "contents max-sm:col-span-2 max-sm:flex max-sm:flex-wrap max-sm:items-center max-sm:justify-between max-sm:gap-x-2 max-sm:gap-y-1",
  compactTitle:
    "max-sm:block max-sm:[overflow-wrap:anywhere] sm:line-clamp-2 break-words text-body-sm font-medium leading-snug text-ink hover:text-brand",
  compactRemoveButton:
    "h-8 w-8 min-h-8 max-h-8 max-sm:size-11 max-sm:min-h-11 max-sm:max-h-11 shrink-0 self-start justify-self-end p-0 text-ink-muted hover:bg-danger-subtle hover:text-danger",
  compactAmount: (isPendingOrNull: boolean) =>
    cn(
      "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-body-sm font-semibold tabular-nums",
      isPendingOrNull ? "text-ink-muted" : "text-brand",
    ),
  compactBadge: "w-fit text-[0.6875rem]",
  setToAvailable:
    "h-8 max-sm:min-h-11 max-sm:whitespace-normal w-fit px-3 text-[0.8125rem]",
  compactPriceChange: "col-span-2 text-[0.6875rem] leading-snug",
  // The wording carries the direction; both stay at body-text contrast.
  priceChangeTone: (direction: "UP" | "DOWN" | null) =>
    direction ? "font-medium text-ink" : "",
  fullPriceChange: "mt-1 text-body-sm",
  compactSkeleton: "h-3.5 w-16",
  compactQuantity: "contents max-sm:ml-auto max-sm:block",
  compactQuantityControl:
    "h-8 w-8 min-h-8 max-h-8 max-sm:size-11 max-sm:min-h-11 max-sm:max-h-11 [&_svg]:size-3.5",
  compactQuantityValue: "h-4 w-5 text-body-sm",

  // Full cart line styles
  fullRoot: (available: boolean) =>
    cn(
      "group grid grid-cols-[4.5rem_1fr] gap-3 py-3.5 sm:grid-cols-[5.5rem_1fr_auto] sm:gap-4",
      !available && "text-ink-muted",
    ),
  fullImageLink: (available: boolean) =>
    cn(
      "relative aspect-square self-start overflow-hidden rounded-sm border border-line bg-paper",
      !available && "opacity-50 grayscale",
    ),
  fullImage:
    "object-cover transition-transform duration-[var(--motion-moderate)] group-hover:scale-[1.03]",
  fullDetailsColumn: "min-w-0 flex flex-col gap-2.5",
  fullHeaderRow: "flex items-start justify-between gap-2",
  fullHeaderInfo: "min-w-0",
  fullTitle:
    "block text-body font-medium leading-snug text-ink transition-colors hover:text-brand",
  fullAttributes:
    "mt-0.5 font-mono text-[0.6875rem] tracking-wide text-ink-muted",
  fullMobileEachPrice: "mt-1 text-body-sm text-ink-muted sm:hidden",
  fullBadge: "mt-1 text-[0.6875rem]",
  fullMobileRemoveButton:
    "size-11 min-h-11 max-h-11 shrink-0 text-ink-muted hover:bg-danger-subtle hover:text-danger sm:hidden",
  fullActionsRow: "flex min-w-0 flex-wrap items-center gap-3",
  fullDesktopRemoveButton:
    "hidden h-auto min-h-0 max-h-none items-center gap-1.5 px-0 py-0 text-body-sm text-ink-muted hover:bg-transparent hover:text-danger sm:inline-flex",
  fullQuantityControl: "h-11 w-11 min-h-11 max-h-11",
  fullQuantityValue: "h-4 w-5 text-[0.75rem] sm:h-5 sm:w-6 sm:text-body-sm",
  fullAmountColumn:
    "flex min-w-0 flex-col items-start justify-start gap-1 pt-0.5 max-sm:col-start-2 sm:items-end",
  fullTotalAmount:
    "max-sm:[overflow-wrap:anywhere] font-display text-[1.125rem] tabular-nums text-ink",
  fullAmountSkeleton: "h-4 w-20",
  fullEachPrice: "hidden sm:block text-[0.75rem] text-ink-muted",
  fullEmptyAmountSpacer: "hidden sm:block",
} as const;
