export const productCompareSectionStyles = {
  root: "mt-12 scroll-mt-16 rounded-lg border border-line bg-surface p-6 lg:scroll-mt-[88px]",
  header: "mb-6",
  title: "text-[1.375rem] font-semibold text-ink",
  subtitle: "mt-1 text-body text-ink-muted",
  grid: "grid gap-4 md:grid-cols-2 xl:grid-cols-4",
  card: "rounded-md border border-line bg-paper",
  cardLink:
    "group block h-full rounded-md p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  cardTitle:
    "text-[1rem] font-medium text-ink transition-colors group-hover:text-brand group-focus-visible:text-brand",
  dl: "mt-4 space-y-3 text-body",
  dt: "text-ink-muted",
  priceDd: "font-medium text-brand",
  dd: "text-ink",
} as const;
