import { tablePageHeaderStyles } from "@/shared/styles/table.styles";

import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";

/** Named class groups for the vendor products table (Rule 5). */
export const productsTableHeaderStyles = {
  wrapper: workspacePageStyles.pageStack,
  topRow: workspacePageStyles.headerRow,
  titleGroup: "min-w-0 max-sm:basis-full sm:flex-1",
  actions: tablePageHeaderStyles.actions,
  createLabelMobile: "sm:hidden",
  createLabelDesktop: "hidden sm:inline",
  heading: workspacePageStyles.title,
  hint: workspacePageStyles.description,
  searchInput: "w-full text-body sm:w-64",
} as const;

export const productsTableViewStyles = {
  stack: workspacePageStyles.pageStack,
  notice: "text-body-sm text-ink-muted",
} as const;

export const productsTableContentStyles = {
  identity: "font-medium",
  sku: "font-mono text-body-sm",
  lowStock: "font-medium text-danger",
  price: "tabular-nums",
} as const;
