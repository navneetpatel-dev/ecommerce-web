export const adminOrderFulfillmentStyles = {
  group: "space-y-3",
  heading: "text-body-sm font-semibold text-ink",
  subOrder: "space-y-2",
  subOrderHead:
    "flex items-center justify-between text-caption font-medium text-ink-muted border-b border-line/50 pb-1.5",
  vendorLink:
    "inline-flex items-center gap-1 text-brand hover:underline tap-target",
  externalIcon: "size-3",
  items: "divide-y divide-line/40",
  item: "flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 text-body-sm",
  itemMain: "flex items-center gap-3 min-w-0 flex-1 basis-56",
  thumb:
    "relative h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-line bg-paper",
  thumbTrigger: "absolute inset-0 block size-full",
  thumbImage: "object-cover",
  itemText: "min-w-0 flex-1",
  productLink:
    "inline-flex items-center gap-1 font-medium text-ink hover:text-brand hover:underline tap-target",
  productName: "max-sm:[overflow-wrap:anywhere] sm:line-clamp-2 break-words",
  productIcon: "size-3 shrink-0 opacity-70",
  quantity: "text-caption text-ink-muted",
  lineTotal: "ml-auto font-semibold text-ink shrink-0",
} as const;
