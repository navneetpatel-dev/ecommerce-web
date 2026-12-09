export const wishlistViewStyles = {
  container: "storefront-container py-8",
  title: "text-[1.75rem] font-semibold text-ink mb-6",
  errorText: "mb-4 text-[0.875rem] text-danger",
  grid: "grid auto-rows-fr grid-cols-2 max-[419px]:grid-cols-1 max-[419px]:auto-rows-auto max-[419px]:[--product-card-row-reserve:0] max-[419px]:[--product-card-empty-slot:none] md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6",
  unavailableCard:
    "relative rounded-sm border border-line bg-surface opacity-60 grayscale",
  overlay:
    "absolute inset-0 flex flex-col items-start justify-start gap-2 p-3 bg-transparent pointer-events-none max-sm:static max-sm:p-0 max-sm:min-w-0",
  badge:
    "text-[0.6875rem] pointer-events-none max-sm:h-auto max-sm:max-w-full max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere]",
  notifyWrapper:
    "pointer-events-auto max-sm:min-w-0 max-sm:max-w-full max-sm:[&_button]:h-auto max-sm:[&_button]:min-h-11 max-sm:[&_button]:max-h-none max-sm:[&_button]:max-w-full max-sm:[&_button]:whitespace-normal max-sm:[&_button]:px-2 max-sm:[&_a]:h-auto max-sm:[&_a]:min-h-11 max-sm:[&_a]:max-h-none max-sm:[&_a]:max-w-full max-sm:[&_a]:whitespace-normal max-sm:[&_a]:px-2",
  unavailableActions:
    "contents max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:items-start max-sm:gap-2 max-sm:p-3",
  removeButton:
    "absolute right-2 top-2 z-10 max-sm:static h-11 w-11 min-h-11 max-h-11 rounded-full text-ink-muted hover:bg-danger-subtle hover:text-danger",
  paginationWrapper: "mt-8",
  tabs: "mb-6 flex flex-wrap gap-2",
  tab: "min-h-11 max-sm:h-auto max-sm:max-h-none max-sm:min-w-0 max-sm:whitespace-normal max-sm:py-2 rounded-full sm:min-h-0",
  removedCard:
    "flex min-w-0 flex-col gap-2 rounded-sm border border-line bg-paper p-3",
  removedImage:
    "flex aspect-square items-center justify-center rounded-sm border border-line bg-surface p-3 text-center text-body-sm font-semibold text-ink-muted",
  removedName: "break-words text-body font-medium text-ink-muted",
  removedBody: "text-body-sm text-ink-muted",
  removedAction: "mt-auto min-h-11 sm:min-h-0",
} as const;
