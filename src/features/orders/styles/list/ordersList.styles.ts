export const ORDERS_LIST_STYLES = {
  root: "relative",
  radialBackground:
    "pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-[radial-gradient(ellipse_at_20%_0%,_color-mix(in_srgb,var(--brand)_12%,transparent),transparent_55%)]",
  container: "storefront-container relative py-6 md:py-8",
  header:
    "flex flex-col items-start gap-3 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-4",
  heading: "mt-1.5 font-display text-ink leading-[1.1] tracking-tight",
  headingStyle: { fontSize: "var(--text-display-sm)" },
  description: "mt-2 max-w-xl text-body text-ink-muted",
  headerActions: "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2",
  tableMargin: "mt-4 lg:mt-8",
  itemsCell: "min-w-0",
  itemsSummary: "lg:truncate text-body text-ink group-hover:text-brand",
  itemsCountText: "mt-0.5 text-[0.75rem] text-ink-faint",
  totalAmount: "font-semibold text-[1.125rem] tabular-nums text-ink",
  orderCell:
    "flex items-baseline justify-between gap-3 max-lg:flex-wrap max-lg:gap-y-1 lg:block",
  orderId: "min-w-0 break-all font-mono text-body-sm",
  orderInvoice: "block text-caption text-ink-muted break-all",
  mobileTotal:
    "shrink-0 max-lg:max-w-full max-lg:[overflow-wrap:anywhere] font-sans font-semibold text-[1.125rem] tabular-nums text-ink lg:hidden",
  openIcon:
    "ml-auto h-4 w-4 text-ink-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand",
  srOnly: "sr-only",
  colOrderHeader: "lg:w-[20%]",
  colOrderCell: "lg:w-[20%] break-all font-mono text-body-sm",
  colPlacedHeader: "lg:w-[11%]",
  colPlacedCell: "lg:w-[11%] text-ink-muted",
  colItemsHeader: "lg:w-[30%]",
  colItemsCell: "lg:w-[30%]",
  colTotalHeader: "lg:w-[12%] text-right",
  colTotalCell: "lg:w-[12%] text-right",
  colStatusHeader: "lg:w-[23%]",
  colStatusCell: "lg:w-[23%]",
  colOpenHeader: "lg:w-[4%]",
  colOpenCell: "lg:w-[4%] text-right",
} as const;
