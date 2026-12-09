import { cn } from "@/shared/utils/dom/cn";

export const productEligibleOffersStyles = {
  root: (className?: string) =>
    cn("rounded-lg border border-line bg-surface/60 p-3", className),
  loading: (className?: string) => cn("text-body-sm text-ink-muted", className),
  empty: (className?: string) => cn("text-body-sm text-ink-muted", className),
  header: "flex items-center justify-between gap-2 pb-2.5",
  headerLeft: "flex min-w-0 items-center gap-1.5",
  tagIcon: "size-4 shrink-0 text-brand",
  title: "text-body-sm font-semibold text-ink",
  countBadge:
    "shrink-0 rounded-full border border-line px-2 py-0.5 text-caption font-medium text-ink-muted tabular-nums",
  list: "divide-y divide-line/75 border-y border-line/75",
  offerItem:
    "grid min-w-0 grid-cols-[minmax(0,1fr)_fit-content(58%)] items-center gap-x-2.5 py-2.5",
  offerInfo: "min-w-0",
  offerName:
    "min-w-0 [overflow-wrap:anywhere] text-body-sm font-semibold leading-snug text-ink",
  offerCodeBadge:
    "inline-flex min-h-11 min-w-11 max-w-full items-center justify-self-end gap-1.5 rounded-sm py-1.5 text-right text-brand transition-colors hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  offerCode:
    "min-w-0 [overflow-wrap:anywhere] font-mono text-caption font-semibold leading-snug",
  copiedIcon: "size-3.5 shrink-0 text-success",
  copyIcon: "size-3.5 shrink-0",
  offerDetail:
    "mt-0.5 min-w-0 [overflow-wrap:anywhere] text-caption leading-snug text-ink-muted",
  srOnly: "sr-only",
  expandButton:
    "mt-1 w-full gap-1.5 px-2 text-body-sm font-medium text-brand hover:bg-brand-subtle hover:text-brand",
  expandIcon: (expanded: boolean) =>
    cn("!size-3.5 transition-transform", expanded && "rotate-180"),
  footerHint: "mt-2 text-caption leading-snug text-ink-muted",
} as const;
