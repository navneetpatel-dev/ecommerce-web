import { cn } from "@/shared/utils/dom/cn";
import { HOVER_ON_SURFACE_ROW } from "@/shared/styles/interaction.styles";

export const adminActivityStyles = {
  list: "divide-y divide-line",
  item: cn(
    "flex items-start gap-3.5 rounded-lg px-2.5 -mx-2.5 py-3.5 transition-colors duration-150 motion-safe:animate-fade-in",
    HOVER_ON_SURFACE_ROW,
  ),
  iconWrap:
    "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-150",
  iconTone: {
    brand: "border-brand/30 bg-brand-subtle text-brand",
    info: "border-info/30 bg-info-subtle text-info",
    success: "border-success/30 bg-success-subtle text-success",
    warning: "border-warning/30 bg-warning-subtle text-warning",
    danger: "border-danger/30 bg-danger-subtle text-danger",
  },
  icon: "size-4",
  body: "min-w-0 flex-1 space-y-1.5",
  headline: "flex flex-wrap items-baseline justify-between gap-2",
  title: "text-body-sm font-medium text-ink",
  time: "text-caption text-ink-muted tabular-nums",
  detail: "break-words text-body-sm text-ink-muted",
  tags: "flex flex-wrap gap-1.5 text-caption text-ink-muted",
  tag: "inline-flex items-center rounded-full border border-line bg-paper/60 px-2.5 py-0.5 font-medium",
  pager:
    "flex items-center justify-between gap-2 border-t border-line pt-3 text-body-sm text-ink-muted",
  pagerLabel: "tabular-nums font-medium",
  pagerButton:
    "h-8 min-h-8 max-h-8 gap-1 rounded-lg px-2.5 sm:px-2.5 text-caption sm:text-caption [&_svg]:!size-3.5",
} as const;
