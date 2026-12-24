export const returnsPageStyles = {
  container: "storefront-container py-8 md:py-10",
  header:
    "mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 [&>p]:col-span-full [&>p]:row-start-2 [&>:last-child:not(p)]:col-start-2 [&>:last-child:not(p)]:row-start-1",
  title: "font-display text-h1 text-ink md:text-[2rem]",
  subtitle: "mt-2 max-w-2xl text-body text-ink-muted",
  skeletonStack: "space-y-3",
  skeleton: "h-20 w-full",
  errorBox:
    "border border-line bg-surface-raised px-5 py-10 text-center rounded-lg",
  emptyBox: "border border-dashed border-line bg-paper/50",
  emptyState: "py-14",
  returnsList: "space-y-4",
  quickViewAction: "mt-3 max-sm:mt-2 max-sm:flex max-sm:justify-end",
  backLink:
    "max-sm:inline-flex max-sm:min-h-11 max-sm:items-center text-body-sm font-medium text-brand underline-offset-4 hover:underline",
  detailSkeleton: "mt-6 space-y-3",
  detailEmptyWrapper: "mt-8",
  detailCardWrapper: "mt-6 max-sm:mt-2",
} as const;
