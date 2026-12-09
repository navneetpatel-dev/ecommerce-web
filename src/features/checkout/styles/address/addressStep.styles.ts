import { cn } from "@/shared/utils/dom/cn";

export const ADDRESS_STEP_STYLES = {
  root: "space-y-5",
  headerRow: "flex flex-wrap items-center justify-between gap-3",
  countText: "text-[0.875rem] text-ink-muted",
  addAddressBtn: "gap-2",
  emptyContainer: cn(
    "flex flex-col items-start gap-5 border border-dashed border-line bg-paper/50 px-6 py-10 md:px-8 md:py-12",
  ),
  emptyIconWrapper:
    "flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-brand",
  emptyTitle: "font-display text-[1.25rem] text-ink",
  emptyDescription:
    "mt-2 max-w-[40ch] text-body leading-relaxed text-ink-muted",
  list: "space-y-3",
  addressCard: (selected: boolean, hasDeliveryError: boolean) =>
    cn(
      "relative rounded-md border",
      hasDeliveryError
        ? "border-danger bg-danger-subtle shadow-[inset_3px_0_0_0_var(--danger)]"
        : selected
          ? "border-brand bg-brand-subtle shadow-[inset_3px_0_0_0_var(--brand)]"
          : "border-line bg-surface hover:border-ink/25",
    ),
  addressButton: (hasDeliveryError: boolean) =>
    cn(
      "h-auto min-h-11 max-h-none w-full flex-col items-start overflow-visible whitespace-normal border-0 px-4 pe-20 pt-4 text-left font-normal leading-normal hover:bg-transparent sm:px-4 sm:pe-20",
      hasDeliveryError ? "pb-2" : "pb-4",
    ),
  deliveryError: "px-4 pb-4 text-body-sm font-medium text-danger",
  editAddressButton:
    "absolute end-1 top-1 rounded-full text-brand hover:text-brand",
  addressContent: "flex w-full items-start justify-between gap-3",
  addressDetails: "min-w-0",
  searchRow: "mb-3",
  searchInput: "w-full text-[1rem] sm:text-body",
  srOnly: "sr-only",
  addressRecipient: "text-body-sm font-semibold text-ink",
  addressLine1: "font-medium text-ink",
  addressLine2: "mt-1 text-[0.875rem] text-ink-muted",
  addressCountry: "mt-0.5 text-body-sm text-ink-muted",
  indicatorRing: (selected: boolean, hasDeliveryError: boolean) =>
    cn(
      "absolute end-13 top-4 flex size-5 items-center justify-center rounded-full border",
      hasDeliveryError
        ? "border-danger bg-danger"
        : selected
          ? "border-brand bg-brand"
          : "border-line bg-surface",
    ),
  indicatorDot: "h-1.5 w-1.5 rounded-full bg-paper",
  defaultBadge:
    "mt-3 inline-block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-brand",
} as const;
