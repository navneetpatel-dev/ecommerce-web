import { PHONE_PAGE } from "@/shared/styles/layout/phonePage.styles";
export const myGiftCardsPageStyles = {
  container: `storefront-container max-w-4xl space-y-8 py-8 md:py-10 ${PHONE_PAGE.page} ${PHONE_PAGE.stack}`,
  header: "flex flex-wrap items-end justify-between gap-4",
  title: `mt-1.5 font-display text-ink leading-[1.1] tracking-tight text-display-sm ${PHONE_PAGE.title}`,
  subtitle: `mt-2 text-body text-ink-muted ${PHONE_PAGE.description}`,
  codeCell: "inline-flex items-center gap-1",
  code: "font-mono text-body-sm",
} as const;
