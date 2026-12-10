import {
  TABLE_CARD_MOBILE_LIST,
  tablePageHeaderStyles,
} from "@/shared/styles/table.styles";

/** Named class groups for the vendor products table (Rule 5). */
export const productsTableHeaderStyles = {
  wrapper: "mb-4 min-w-0 space-y-3",
  topRow:
    "flex min-w-0 flex-wrap items-start justify-between gap-3 sm:flex-nowrap sm:items-center",
  titleGroup: "min-w-0 max-sm:basis-full sm:flex-1",
  actions: tablePageHeaderStyles.actions,
  createLabelMobile: "sm:hidden",
  createLabelDesktop: "hidden sm:inline",
  heading: "text-h2 font-semibold text-ink",
  hint: "text-body-sm text-ink-muted",
  searchInput: "w-full text-body sm:w-64",
} as const;

export const productsTableViewStyles = {
  notice: "mb-3 text-body-sm text-ink-muted",
} as const;

export const productsTableContentStyles = {
  empty:
    "rounded-md border border-line bg-surface px-4 py-14 text-center text-ink-muted",
  mobileList: TABLE_CARD_MOBILE_LIST,
} as const;
