export const cartOfferTabsStyles = {
  list: "w-full",
  trigger: "min-h-9 flex-1 px-2 py-1.5 text-body-sm",
  // About three offers, then it scrolls; the same height on both tabs.
  panel:
    "mt-0 max-h-44 min-h-16 overflow-y-auto overscroll-contain rounded-b-md border border-t-0 border-line px-2.5 py-1",
} as const;
