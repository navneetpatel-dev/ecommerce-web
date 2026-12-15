import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";

export const adminHeaderLayoutStyles = {
  ...workspacePageStyles,
  createButton: "shrink-0 gap-2 rounded-lg",
  createIconMobile: "size-4 sm:hidden",
  createIconDesktop: "hidden size-4 sm:block",
  createLabelMobile: "sm:hidden",
  createLabelDesktop: "hidden sm:inline",
  filterGridTwo: filterFieldGridStyles.two,
  filterGridThree: filterFieldGridStyles.three,
  filterPanelStack: "space-y-4",
  filterInput: "h-11 text-[1rem] sm:text-body",
  filterSelectTrigger: "h-11",
  filterSelectDisabled: "h-11 cursor-not-allowed opacity-80",
} as const;
