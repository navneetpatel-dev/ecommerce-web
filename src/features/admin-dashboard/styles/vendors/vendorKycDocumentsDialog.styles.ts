export const vendorKycDocumentsDialogStyles = {
  expiryRow:
    "flex flex-wrap items-center justify-between gap-2 rounded-md border border-line/60 bg-surface/40 px-3 py-2 text-body-sm",
  expiryActions: "flex flex-wrap items-center gap-1.5",
  expiryButton:
    "h-7 min-h-7 max-h-7 gap-1 rounded-md px-2.5 sm:px-2.5 text-caption sm:text-caption [&_svg]:!size-3.5",
  expiryText: "text-caption font-medium text-ink-muted",
  expiryExpired: "text-caption font-semibold text-danger",
  dialogContent: "max-w-2xl",
  loadingText: "py-6 text-center text-body text-ink-muted",
  errorText: "py-6 text-center text-body text-danger",
  actionErrorText: "text-center text-body-sm text-danger",
  emptyText: "py-6 text-center text-body text-ink-muted",
  list: "grid grid-cols-1 gap-4 lg:grid-cols-2",
  itemCard:
    "group flex min-w-0 flex-col justify-between gap-3.5 rounded-lg border border-line/75 bg-paper/45 p-4 transition-colors hover:border-line-strong",
  itemHeader:
    "flex flex-wrap items-center justify-between gap-2.5 border-b border-line/60 pb-3",
  itemInfo: "flex min-w-0 items-center gap-2.5",
  itemTitle: "text-body font-semibold text-ink",
  itemBadgesRow: "flex flex-wrap items-center gap-1.5 sm:shrink-0",
  verifyButton:
    "h-7 min-h-7 max-h-7 rounded-md px-2.5 sm:px-2.5 text-caption sm:text-caption font-semibold text-success hover:bg-success/10 hover:text-success [&_svg]:!size-3.5",
  rejectButton:
    "h-7 min-h-7 max-h-7 rounded-md px-2.5 sm:px-2.5 text-caption sm:text-caption font-semibold text-danger hover:bg-danger/10 hover:text-danger [&_svg]:!size-3.5",
  rejectTextarea: "min-h-24 resize-y",
  uploadWrap: "rounded-lg border border-dashed border-line bg-surface/40 p-3",
} as const;
