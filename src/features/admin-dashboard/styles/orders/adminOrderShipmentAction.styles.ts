export const adminOrderShipmentActionStyles = {
  dialogContent: "max-w-2xl",
  list: "space-y-3",
  itemCard: "space-y-2 border-b border-line/60 py-3.5",
  itemHeader: "flex items-center justify-between gap-3",
  vendorName:
    "max-sm:[overflow-wrap:anywhere] sm:line-clamp-2 min-w-0 break-words text-body-sm font-medium text-ink",
  tracking: "font-mono text-body-sm text-ink-muted",
  refundRow: "flex items-center justify-between gap-3",
  refundText: "text-body-sm text-ink-muted",
  refundFailedText: "text-body-sm font-medium text-danger",
  emptyText: "py-4 text-center text-body text-ink-muted",
  loadingText: "py-4 text-center text-body text-ink-muted",
  statusControl: "space-y-3 border-t border-line/60 pt-3",
  statusHint: "text-body-sm text-ink-muted",
  statusActions: "flex justify-end",
  codField: "space-y-1",
} as const;
