export const productCompareSectionStyles = {
  root: "mt-12 scroll-mt-16 rounded-lg border border-line bg-surface p-6 max-sm:p-3 lg:scroll-mt-[88px]",
  header: "mb-6",
  title: "text-[1.375rem] font-semibold text-ink",
  subtitle: "mt-1 text-body text-ink-muted",
  scrollRegion:
    "max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:p-1 focus-visible:outline-2 focus-visible:outline-brand",
  grid: "grid gap-4 max-sm:grid-flow-col max-sm:auto-cols-[minmax(min(10rem,100%),1fr)] max-sm:gap-x-2 max-sm:gap-y-0 md:grid-cols-2 xl:grid-cols-4",
  card: "rounded-md border border-line bg-paper max-sm:row-span-6 max-sm:grid max-sm:grid-rows-subgrid",
  cardLink:
    "group block h-full rounded-md p-4 max-sm:row-span-6 max-sm:grid max-sm:grid-rows-subgrid max-sm:h-auto max-sm:p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  cardTitle:
    "text-[1rem] font-medium text-ink max-sm:[overflow-wrap:anywhere] transition-colors group-hover:text-brand group-focus-visible:text-brand",
  dl: "mt-4 space-y-3 text-body max-sm:row-span-5 max-sm:mt-0 max-sm:grid max-sm:grid-rows-subgrid max-sm:space-y-0 max-sm:[&>div]:border-t max-sm:[&>div]:border-line max-sm:[&>div]:py-2",
  dt: "text-ink-muted",
  priceDd: "font-medium text-brand",
  dd: "text-ink max-sm:[overflow-wrap:anywhere]",
} as const;
