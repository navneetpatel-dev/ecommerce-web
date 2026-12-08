/**
 * How a shopper page tightens on phones (below 640px). Every class is `max-sm:`, so
 * wider screens are untouched. Added after a page's own classes.
 */
export const PHONE_PAGE = {
  /** Top and bottom padding of the page. */
  page: "max-sm:py-4",
  /** For a page whose bottom padding clears the tab bar. */
  pageTop: "max-sm:pt-4",
  title: "max-sm:text-[1.375rem]",
  /** For a title sized by an inline style, which a plain class cannot override. */
  inlineTitle: "max-sm:!text-[1.375rem]",
  /** The sentence under a title. */
  description: "max-sm:hidden",
  headerGap: "max-sm:mb-4",
  headerPad: "max-sm:pb-4",
  blockGap: "max-sm:mt-4",
  stack: "max-sm:space-y-5",
  /** Between the home page's sections. */
  sectionStack: "max-sm:space-y-8",
} as const;
