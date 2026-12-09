export const ORDER_SUMMARY_ITEMS_LIST_STYLES = {
  root: "space-y-5 px-5 py-4 md:px-6",
  itemsList: "mt-3 space-y-3",
  itemRow: "flex gap-3 max-sm:flex-wrap",
  imageWrapper:
    "relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border border-line bg-paper",
  itemDetails: "min-w-0 flex-1",
  itemName:
    "max-sm:[overflow-wrap:anywhere] sm:truncate text-[0.875rem] font-medium text-ink",
  itemQty: "mt-0.5 text-[0.75rem] text-ink-muted",
  itemPrice: "shrink-0 text-[0.875rem] tabular-nums text-ink",
  itemUnavailable: "mt-0.5 text-[0.75rem] text-danger",
} as const;
