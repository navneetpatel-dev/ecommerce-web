export const adminHeaderLayoutStyles = {
  pageStack: "min-w-0 space-y-3 sm:space-y-4 lg:space-y-5",
  headerRow: "flex items-center justify-between gap-3",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  createButton: "shrink-0 gap-2 rounded-lg",
  createIconMobile: "size-4 sm:hidden",
  createIconDesktop: "hidden size-4 sm:block",
  createLabelMobile: "sm:hidden",
  createLabelDesktop: "hidden sm:inline",
  filterGridTwo: "grid grid-cols-1 gap-4 sm:grid-cols-2 items-end",
  filterGridThree:
    "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 items-end",
  filterPanelStack: "space-y-4",
  filterInput: "h-10 text-[1rem] sm:text-body",
  filterSelectTrigger: "h-10",
  filterSelectDisabled: "h-10 cursor-not-allowed opacity-80",
} as const;
