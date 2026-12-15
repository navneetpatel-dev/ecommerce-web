import { cn } from "@/shared/utils/dom/cn";

export const variantSelectorStyles = {
  root: (className?: string) => cn("space-y-5", className),
  groupsWrapper: "space-y-4",
  groupHeader: "mb-2.5 flex items-baseline justify-between gap-3",
  groupTitle:
    "text-body-sm font-semibold uppercase tracking-[0.08em] text-ink-muted",
  groupSelected:
    "min-w-0 max-sm:[overflow-wrap:anywhere] sm:truncate text-body-sm font-medium text-ink",
  valuesList: "flex flex-wrap gap-2",
  optionButton: (active: boolean, available: boolean, changesOthers = false) =>
    cn(
      "h-10 min-h-10 max-h-none max-sm:h-auto max-sm:min-h-11 max-sm:max-w-full max-sm:whitespace-normal max-sm:py-2 rounded-full px-4 font-medium transition-all",
      active
        ? "border-brand bg-brand text-on-brand hover:bg-brand-hover hover:text-on-brand"
        : available
          ? "border-line bg-surface hover:border-brand hover:text-brand"
          : "border-line bg-paper text-ink-muted line-through hover:border-brand",
      !active && changesOthers && "border-dashed",
    ),
  priceWrapper: "flex items-baseline gap-3",
  currentPrice: "font-sans text-[1.75rem] font-semibold text-brand",
  stockWrapper: "space-y-3",
  badgesRow: "flex flex-wrap items-center gap-2",
  freeShippingText: "text-body-sm text-ink-muted",
  addToCartButton: "w-full",
} as const;
