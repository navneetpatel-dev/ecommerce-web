export const emailHealthBannerStyles = {
  base: "rounded-xl border border-line bg-surface px-4 py-3.5 text-body-sm space-y-2 border-l-4",
  ok: "border-l-emerald-500",
  degraded: "border-l-amber-500",
  down: "border-l-danger",
  title: "font-semibold text-ink",
  headline: "text-body-sm text-ink",
  statusRow:
    "flex items-start justify-between gap-3 max-sm:flex-wrap max-sm:gap-2",
  refreshButton:
    "inline-flex items-center gap-1.5 rounded-md border border-line bg-paper px-2.5 py-1 text-caption font-medium text-ink-muted hover:text-ink cursor-pointer shrink-0 max-sm:min-h-11",
  retryButton:
    "inline-flex items-center gap-1 text-caption font-medium text-brand hover:underline cursor-pointer max-sm:min-h-11 max-sm:min-w-11 max-sm:shrink-0",
  categoryButton:
    "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-medium hover:opacity-85 cursor-pointer transition-opacity max-sm:min-h-11",
  detail: "text-caption text-ink-muted",
} as const;
