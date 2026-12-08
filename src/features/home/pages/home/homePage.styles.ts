import { PHONE_PAGE } from "@/shared/styles/layout/phonePage.styles";
export const homePageStyles = {
  container: `space-y-12 md:space-y-20 ${PHONE_PAGE.sectionStack}`,
  contentWrapper: `storefront-container space-y-12 md:space-y-20 ${PHONE_PAGE.sectionStack}`,
} as const;
