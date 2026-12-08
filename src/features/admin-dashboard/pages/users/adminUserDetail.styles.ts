export const adminUserDetailStyles = {
  skeleton: "space-y-3 py-4",
  emptyBox:
    "rounded-lg border border-line bg-surface-raised px-5 py-10 text-center shadow-elevation-1",
  pageRoot: "w-full min-w-0 space-y-5",
  backLink:
    "inline-flex items-center gap-1.5 text-body-sm font-medium text-ink-muted hover:text-ink",
  headerRow:
    "flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4",
  headerInfo: "min-w-0 space-y-1",
  avatarBadge:
    "flex size-11 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 font-display text-base font-semibold text-brand shadow-elevation-1",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  emailText: "text-body-sm text-ink-muted",
  actionsRow: "flex flex-wrap items-center gap-3",
  gridTwoCols: "grid gap-6 lg:grid-cols-2",
  singleCol: "w-full",
  cardSection:
    "min-w-0 space-y-5 rounded-xl border border-line bg-surface-raised p-4 sm:p-6 shadow-elevation-1",
  cardHeader:
    "flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5",
  cardSectionTitle:
    "text-body-sm font-semibold uppercase tracking-wide text-ink-muted",
  headerActionButton:
    "h-8 min-h-8 max-h-8 gap-1.5 rounded-lg px-3 sm:px-3 text-caption sm:text-caption [&_svg]:!size-3.5",
  dlList:
    "grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 text-body-sm",
  dlRow: "flex min-w-0 items-start gap-3",
  dlRowWide: "flex min-w-0 items-start gap-3",
  dtIconBox:
    "flex size-9 shrink-0 items-center justify-center rounded-full border",
  dtTone: {
    neutral: "border-line bg-paper text-ink-muted",
    brand: "border-brand/30 bg-brand-subtle text-brand",
    info: "border-info/30 bg-info-subtle text-info",
    success: "border-success/30 bg-success-subtle text-success",
    warning: "border-warning/30 bg-warning-subtle text-warning",
  },
  dtIcon: "size-4 shrink-0",
  dlContent: "min-w-0 flex-1 space-y-1",
  dtLabel: "text-caption font-medium text-ink-muted",
  dd: "min-w-0 break-words font-medium text-ink",
  rolePill:
    "inline-flex items-center rounded-full border border-brand/25 bg-brand-subtle px-2.5 py-0.5 text-caption font-semibold text-brand",
  statusPill:
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-caption font-semibold",
  statusPillSuccess: "border-success/25 bg-success-subtle text-success",
  statusPillWarning: "border-warning/25 bg-warning-subtle text-warning",
  vendorInlineLink:
    "inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-brand",
} as const;

export const userAddressesCardStyles = {
  addressItem: "text-body-sm text-ink",
  addressMeta: "text-ink-muted",
  list: "space-y-3",
  empty: "text-body-sm text-ink-muted",
  section:
    "space-y-3 rounded-lg border border-line bg-surface-raised p-4 sm:p-5 shadow-elevation-1",
  title: "text-body-sm font-semibold uppercase tracking-wide text-ink-muted",
} as const;

export const userRecentOrdersCardStyles = {
  orderItem:
    "flex flex-wrap items-center justify-between gap-3 py-3 text-body-sm",
  orderInfo: "min-w-0",
  orderId: "font-medium text-ink",
  orderDate: "text-ink-muted",
  orderTotal: "tabular-nums text-ink",
  list: "divide-y divide-line",
  empty: "text-body-sm text-ink-muted",
  section:
    "space-y-3 rounded-lg border border-line bg-surface-raised p-4 sm:p-5 shadow-elevation-1",
  title: "text-body-sm font-semibold uppercase tracking-wide text-ink-muted",
} as const;
