export const VENDOR_ORDERS_TABLE_STYLES = {
  shipmentStack: "space-y-1",
  returnsStack: "space-y-1",
  returnRow: "flex items-center gap-2",
  mutedText: "text-body-sm text-ink-muted",

  trackingRoot: "flex min-w-[14rem] max-sm:min-w-0 flex-col gap-2",
  trackingActions: "flex flex-wrap items-center gap-2",
  trackingInput:
    "h-8 min-w-[10rem] max-sm:h-11 max-sm:min-w-0 flex-1 max-sm:text-[1rem] sm:text-body-sm",
  trackingText: "text-body-sm text-ink-muted",
  editorRoot: "flex min-w-[12rem] max-sm:min-w-0 flex-col gap-2",
  editorActions: "flex flex-wrap items-center gap-2",

  actionsRoot: "space-y-2",
  actionsError: "text-body-sm text-danger",
  actionsSelect: "w-full min-w-[8.5rem] rounded-sm px-2 text-body-sm",
} as const;
