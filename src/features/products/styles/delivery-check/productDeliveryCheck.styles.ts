export const productDeliveryCheckStyles = {
  root: "grid min-w-0 grid-cols-1 items-center gap-x-4 gap-y-2.5 border-t border-line/70 pt-3 @min-[26rem]/purchase:grid-cols-[auto_minmax(0,1fr)]",
  header: "flex items-center gap-2",
  truckIcon: "h-4 w-4 shrink-0 text-brand",
  title: "text-body font-semibold text-ink",
  inputRow: "flex min-w-0 items-center gap-2",
  input: "min-w-0 flex-1 rounded-md",
  checkButton: "w-20 shrink-0 rounded-md px-2",
  errorText: "col-span-full text-body-sm text-danger",
  noticeMuted: "col-span-full text-body-sm leading-snug text-ink-muted",
  noticeDanger: "col-span-full text-body-sm leading-snug text-danger",
} as const;
