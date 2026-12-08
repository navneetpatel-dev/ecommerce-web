import { PHONE_PAGE } from "@/shared/styles/layout/phonePage.styles";
export const walletPageStyles = {
  container: `storefront-container py-8 pb-[4.5rem] md:py-10 lg:pb-10 ${PHONE_PAGE.pageTop}`,
  header: `mb-8 ${PHONE_PAGE.headerGap}`,
  title: `mt-1.5 font-display text-ink leading-[1.1] tracking-tight text-display-sm ${PHONE_PAGE.title}`,
  description: `mt-2 max-w-2xl text-body text-ink-muted ${PHONE_PAGE.description}`,
  cashbackLink: "mt-4",
  cardsGrid: "grid gap-6 md:grid-cols-2 lg:gap-8",
  fullHeight: "h-full",
  statementWrapper: "mt-6 lg:mt-8",
  transactionsSection: "mt-8 lg:mt-10",
} as const;
