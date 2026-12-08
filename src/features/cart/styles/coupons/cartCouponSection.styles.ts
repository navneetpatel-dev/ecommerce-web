import { cn } from "@/shared/utils/dom/cn";

export const cartCouponSectionStyles = {
  root: (compact?: boolean) => (compact ? "space-y-2" : "space-y-3"),
  inputRow: "flex w-full items-stretch gap-2",
  input: "min-w-0 flex-1",
  applyButtonWrapper: "shrink-0",
  applyButton: "shrink-0 px-4",
  successMessage: "text-body-sm text-success",
  infoMessage: "text-body-sm text-ink-muted",
  errorMessage: "text-body-sm text-danger",
  offersList: (compact?: boolean) =>
    cn(compact ? "space-y-1.5" : "divide-y divide-line [&>li]:py-2"),
  offerRow: "flex items-start justify-between gap-2 text-body-sm",
  offerText: "flex min-w-0 flex-1 flex-col gap-0.5",
  offerName: "break-words text-ink",
  offerDetail:
    "flex flex-wrap items-center gap-x-2 text-[0.75rem] text-ink-muted",
  offerCode: "font-mono text-ink-muted",
  offerButton: "h-8 max-h-8 min-h-8 shrink-0 px-2.5 text-[0.75rem]",
  statusMessage: "text-body-sm text-ink-muted",
} as const;
