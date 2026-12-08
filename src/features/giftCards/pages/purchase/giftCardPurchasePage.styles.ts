import { PHONE_PAGE } from "@/shared/styles/layout/phonePage.styles";
export const giftCardPurchasePageStyles = {
  container: `storefront-container max-w-xl py-8 md:py-10 ${PHONE_PAGE.page}`,
  header: `mb-8 ${PHONE_PAGE.headerGap}`,
  title: `mt-1.5 font-display text-ink leading-[1.1] tracking-tight text-display-sm ${PHONE_PAGE.title}`,
  subtitle: `mt-2 text-body text-ink-muted ${PHONE_PAGE.description}`,
  mineLink:
    "mt-3 inline-block text-body-sm font-medium text-brand hover:underline",
} as const;
