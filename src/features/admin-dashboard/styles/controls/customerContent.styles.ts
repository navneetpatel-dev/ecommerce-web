export const customerContentStyles = {
  toolbar:
    "flex flex-col gap-3 border-t border-line/60 pt-4 sm:flex-row sm:items-center sm:justify-between",
  tabList:
    "grid grid-cols-3 gap-1 rounded-xl border border-line bg-paper/70 p-[3px] sm:inline-flex sm:flex-wrap sm:items-center",
  tabBase:
    "inline-flex h-9 min-w-0 items-center justify-center gap-2 rounded-lg border px-3.5 text-caption font-medium transition-all cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  tabInactive:
    "border-transparent bg-transparent text-ink-muted hover:bg-surface-raised/50 hover:text-ink",
  tabActive:
    "border-brand/45 bg-surface-raised text-ink font-semibold shadow-xs",
  tabIcon: "size-3.5 shrink-0",
  tabIconActive: "text-brand",
  tabLabel: "truncate",
  tabCount:
    "inline-flex min-w-6 items-center justify-center rounded-full border px-2 py-0.5 text-caption font-semibold tabular-nums leading-none",
  tabCountInactive: "border-line bg-paper/80 text-ink-muted",
  tabCountActive: "border-brand/35 bg-brand/15 text-brand",
  statusFilterWrap: "w-full sm:w-48 sm:shrink-0",
  statusTrigger:
    "h-11 w-full gap-2 rounded-xl border-line bg-paper/70 px-3.5 text-body-sm font-medium text-ink shadow-none transition-colors hover:border-line-strong",
  statusTriggerInner: "flex min-w-0 items-center gap-2 [&>span]:truncate",
  statusFilterIcon: "size-3.5 shrink-0 text-ink-muted",
  list: "space-y-3",
  skeletonList: "space-y-3",
  skeletonCard: "h-36 w-full rounded-xl",
  card: "group flex flex-col gap-3 rounded-xl border border-line bg-paper/45 p-4 transition-colors hover:border-line-strong sm:p-5",
  cardHeader: "flex flex-wrap items-center justify-between gap-x-3 gap-y-2",
  cardHeaderLeft: "flex min-w-0 flex-wrap items-center gap-2",
  cardDate: "shrink-0 text-caption tabular-nums text-ink-muted",
  ratingPill:
    "inline-flex items-center gap-1 rounded-md border border-warning/35 bg-warning-subtle px-2 py-0.5 text-caption font-semibold text-warning tabular-nums",
  ratingIcon: "size-3 fill-current",
  editedBadge:
    "rounded-full border border-warning/40 bg-warning-subtle px-2.5 py-0.5 text-caption font-medium text-warning",
  productRow: "flex min-w-0 items-start gap-2 text-body-sm",
  productIcon: "mt-0.5 size-3.5 shrink-0 text-ink-muted",
  productLink:
    "min-w-0 break-words [overflow-wrap:anywhere] font-medium text-brand hover:underline underline-offset-2",
  productName:
    "min-w-0 break-words [overflow-wrap:anywhere] font-medium text-ink",
  bodyStack: "min-w-0 space-y-2.5",
  reviewTitle:
    "break-words [overflow-wrap:anywhere] text-body font-semibold text-ink",
  bodyText:
    "whitespace-pre-line break-words [overflow-wrap:anywhere] text-body-sm leading-relaxed text-ink/90",
  questionText:
    "whitespace-pre-line break-words [overflow-wrap:anywhere] text-body-sm font-medium leading-relaxed text-ink",
  quotedBlock:
    "space-y-1 rounded-lg border border-line/70 bg-surface-raised/60 px-3 py-2.5",
  quotedHeader:
    "flex items-center gap-1.5 text-caption font-semibold uppercase tracking-wide text-ink-muted",
  quotedIcon: "size-3.5 shrink-0 text-brand",
  quotedText:
    "whitespace-pre-line break-words [overflow-wrap:anywhere] text-body-sm leading-relaxed text-ink-muted",
  sellerReplyBlock:
    "space-y-1 rounded-r-lg border-l-2 border-brand/60 bg-surface-raised/60 px-3 py-2.5",
  flagBanner:
    "flex items-start gap-2 rounded-lg border border-danger/30 bg-danger-subtle/50 px-3 py-2 text-caption text-danger",
  flagIcon: "mt-0.5 size-3.5 shrink-0",
  flagText:
    "min-w-0 flex-1 break-words [overflow-wrap:anywhere] leading-relaxed",
  expandWrap: "min-w-0 space-y-1",
  expandClamped: "line-clamp-4",
  expandClampedTight: "line-clamp-3",
  expandButton:
    "inline-flex items-center gap-1 text-caption font-semibold text-brand hover:underline underline-offset-2 cursor-pointer",
  expandIcon: "size-3.5",
  cardFooter:
    "flex flex-wrap items-center justify-end gap-2 border-t border-line/60 pt-3",
} as const;
