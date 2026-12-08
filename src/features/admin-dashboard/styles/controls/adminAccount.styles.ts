export const adminAccountStyles = {
  item: "space-y-1.5 py-3.5 first:pt-0 last:pb-0",
  itemRow:
    "flex flex-col gap-2.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between",
  itemInfo: "min-w-0 flex-1 space-y-1",
  itemHead: "flex flex-wrap items-center justify-between gap-2",
  itemTitle: "min-w-0 break-words text-body-sm font-medium text-ink",
  itemMeta: "break-words text-caption text-ink-muted",
  itemBody: "break-words text-body-sm text-ink-muted",
  itemActions: "flex shrink-0 flex-wrap items-center gap-2 sm:justify-end",
  itemPrice: "mr-1 text-body-sm font-semibold tabular-nums text-ink",
  chips: "flex flex-wrap gap-1.5",
  chip: "rounded-full border border-line bg-paper px-2.5 py-0.5 text-caption font-medium text-ink-muted",
  chipWarn:
    "rounded-full border border-warning/40 bg-warning-subtle px-2.5 py-0.5 text-caption font-medium text-warning",
  chipOk:
    "rounded-full border border-success/40 bg-success-subtle px-2.5 py-0.5 text-caption font-medium text-success",
  balances: "grid grid-cols-1 gap-3 sm:grid-cols-3",
  balance:
    "min-w-0 space-y-1 rounded-xl border border-line bg-paper/70 p-4 shadow-xs transition-colors hover:border-line-strong",
  balanceLabel: "text-caption text-ink-muted",
  balanceValue: "text-h3 font-semibold text-ink tabular-nums",
  form: "space-y-3",
  formRow: "grid gap-3 sm:grid-cols-2",
  actions: "flex flex-wrap items-center gap-2",
  pickList: "space-y-1.5",
  pickButton: "h-auto w-full justify-start whitespace-normal py-2 text-left",
  selectedCards: "space-y-2.5",
  selectedCard: "space-y-2.5 rounded-xl border border-line bg-paper/70 p-3",
  selectedCardHeader: "flex items-start justify-between gap-2",
  selectedRemoveButton:
    "h-7 w-7 shrink-0 rounded-lg p-0 text-ink-muted hover:text-ink",
  quoteBox:
    "overflow-hidden rounded-xl border border-line-strong/80 bg-paper/70 shadow-xs",
  quoteMetrics:
    "grid grid-cols-1 divide-y divide-line/60 sm:grid-cols-2 sm:divide-x sm:divide-y-0",
  quoteMetric: "space-y-1 px-3.5 py-2.5",
  quoteLabelRow:
    "flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wide text-ink-muted",
  quoteLabelIcon: "size-3.5 shrink-0",
  quoteValue: "text-body font-semibold tabular-nums text-ink",
  quoteValueWarn: "text-body font-semibold tabular-nums text-danger",
  quoteValueOk: "text-body font-semibold tabular-nums text-success",
  quoteStatusOk:
    "flex items-center gap-2 border-t border-line/60 bg-success-subtle/30 px-3.5 py-2 text-caption font-medium text-success",
  quoteStatusError:
    "flex items-start gap-2.5 border-t border-danger/30 bg-danger-subtle/70 px-3.5 py-2.5 text-caption text-danger",
  quoteStatusIcon: "mt-0.5 size-4 shrink-0",
  quoteStatusBody: "min-w-0 flex-1 space-y-1",
  quoteStatusTitle: "font-semibold leading-snug text-danger",
  quoteStatusText: "leading-relaxed text-ink/90",
  quoteBlockerList:
    "max-h-48 space-y-1.5 overflow-y-auto overscroll-contain pr-1 pt-0.5",
  quoteBlockerCard:
    "space-y-1 rounded-lg border border-danger/25 bg-surface/85 px-2.5 py-2",
  quoteBlockerTop: "flex flex-wrap items-center justify-between gap-1.5",
  quoteBlockerBadge:
    "inline-flex items-center rounded-md border border-danger/30 bg-danger-subtle px-1.5 py-0.5 text-[11px] font-semibold text-danger",
  quoteBlockerSku:
    "inline-flex items-center rounded-md border border-line bg-paper px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink",
  quoteBlockerProduct: "text-caption font-semibold leading-snug text-ink",
  quoteBlockerMeta:
    "flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-ink-muted",
  quoteBlockerMetaHighlight: "font-medium text-ink",
  amountPositive: "text-success tabular-nums",
  amountNegative: "text-danger tabular-nums",
  contentToolbar:
    "flex flex-col gap-3 border-t border-line/60 pt-4 sm:flex-row sm:items-center sm:justify-between",
  contentKindTabs: "flex flex-wrap items-center gap-1.5",
  contentKindTab:
    "inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-paper px-3 text-caption font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink",
  contentKindTabActive:
    "inline-flex h-8 items-center gap-1.5 rounded-lg border border-brand/40 bg-brand text-caption font-semibold text-paper shadow-xs",
  contentKindCount: "tabular-nums opacity-80",
  contentStatusSelect: "w-full sm:w-44",
  contentMetaRow:
    "flex flex-wrap items-center gap-2 text-caption text-ink-muted",
  contentRatingPill:
    "inline-flex items-center gap-1 rounded-md border border-warning/35 bg-warning-subtle px-1.5 py-0.5 text-[11px] font-semibold text-warning tabular-nums",
  contentRatingIcon: "size-3 fill-current",
  contentProductLink:
    "font-medium text-brand hover:underline underline-offset-2",
  contentQuote:
    "rounded-lg border border-line/70 bg-paper/60 px-2.5 py-1.5 text-caption text-ink-muted",
  contentFlagText: "text-caption text-danger",
} as const;
