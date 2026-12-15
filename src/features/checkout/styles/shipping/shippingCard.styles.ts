import { cn } from "@/shared/utils/dom/cn";

export const SHIPPING_CARD_STYLES = {
  card: "@container rounded-xl border border-line bg-surface-raised p-3.5 shadow-elevation-1 md:p-5",
  loadingText: "mt-4 text-[0.875rem] text-ink-muted",
  errorText: "mt-4 text-[0.875rem] text-danger",
  emptyText: "mt-4 text-[0.875rem] text-ink-muted",
  optionsGrid: "mt-3 grid gap-2 @min-[29rem]:grid-cols-2",
  rateButton: (isSelected: boolean) =>
    cn(
      "grid h-auto min-h-11 w-full min-w-0 max-h-none grid-cols-[minmax(0,1fr)_auto] items-baseline justify-normal gap-x-3 gap-y-1 whitespace-normal px-3 py-3 text-left leading-normal sm:px-4",
      isSelected
        ? "border-brand bg-brand-subtle shadow-[inset_3px_0_0_0_var(--brand)] hover:bg-brand-subtle hover:text-ink"
        : "border-line-strong hover:border-brand",
    ),
  rateLabel: "min-w-0 break-words text-body-sm font-semibold text-ink",
  rateCost:
    "whitespace-nowrap text-right text-body-sm font-semibold tabular-nums text-ink",
  rateDays: "col-span-2 text-body-sm font-normal leading-snug text-ink-muted",
} as const;
