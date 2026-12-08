import { PHONE_PAGE } from "@/shared/styles/layout/phonePage.styles";
export const ORDER_DETAIL_HEADER_STYLES = {
  backLink:
    "mb-4 inline-flex items-center gap-1.5 text-[0.875rem] text-ink-muted transition-colors hover:text-brand",
  backIcon: "h-4 w-4",
  headerGrid: "mt-1.5 flex flex-wrap items-end justify-between gap-4",
  heading: `font-display text-ink leading-[1.1] tracking-tight ${PHONE_PAGE.inlineTitle}`,
  headingStyle: { fontSize: "var(--text-display-sm)" },
  metaText: "mt-2 text-[0.875rem] text-ink-muted",
  statusGroupMargin: "mt-4",
  giftWrapBox: "mt-3 rounded-md border border-line bg-surface-muted px-3 py-2",
  giftWrapBadge: "text-body-sm font-medium text-ink",
  giftWrapMessage: "mt-1 text-body-sm text-ink-muted",
} as const;
