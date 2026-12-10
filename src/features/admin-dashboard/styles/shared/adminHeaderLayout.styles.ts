import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

export const adminHeaderLayoutStyles = {
  pageStack: "min-w-0 space-y-3 sm:space-y-4 lg:space-y-5",
  headerRow: "flex items-center justify-between gap-3 max-sm:flex-wrap",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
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
