export const myReviewsPageStyles = {
  container: "storefront-container py-8 md:py-10",
  header:
    "mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
  headerText: "max-w-2xl",
  writeButton: "w-full gap-2 sm:w-auto",
  banner:
    "mb-6 flex flex-col gap-3 rounded-2xl border border-brand/30 bg-brand-subtle p-4 sm:flex-row sm:items-center",
  bannerIconWrap:
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-brand",
  bannerIcon: "h-5 w-5",
  bannerText: "flex-1 text-body font-medium text-ink",
  bannerButton: "w-full gap-2 sm:w-auto",
  cardActions:
    "flex flex-wrap items-center justify-end gap-2 max-sm:w-full max-sm:justify-start",
  editButton: "h-8 max-sm:h-11 max-sm:min-h-11 gap-1.5 rounded-full px-3",
  editIcon: "h-4 w-4",
  editedTag: "ml-1 text-caption italic text-ink-faint",
  title: "font-display text-h1 text-ink md:text-[2rem]",
  subtitle: "mt-2 text-body text-ink-muted",
  loadingSkeletonStack: "space-y-3",
  skeleton: "h-24 w-full",
  errorContainer:
    "border border-line bg-surface-raised px-5 py-10 text-center rounded-lg",
  emptyContainer: "border border-dashed border-line bg-paper/50",
  emptyState: "py-14",
  reviewsList:
    "divide-y divide-line border border-line bg-surface-raised rounded-lg",
  reviewItem: "px-4 py-5 sm:px-5",
  reviewHeader: "flex flex-wrap items-start justify-between gap-3",
  productInfo: "min-w-0",
  productLink:
    "max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:[overflow-wrap:anywhere] font-medium text-ink hover:text-brand",
  productFallback: "font-medium text-ink",
  ratingRow: "mt-1 flex items-center gap-1 text-body-sm text-ink-muted",
  starIcon: "fill-brand text-brand",
  dateText: "text-ink-faint",
  reviewTitle: "mt-3 font-medium text-ink",
  reviewBody:
    "mt-1 max-sm:[overflow-wrap:anywhere] text-body text-ink-muted whitespace-pre-wrap",
  sellerResponse: "mt-4 rounded-xl border border-line bg-paper/60 p-4",
  sellerTitle: "flex items-center gap-1.5 text-body-sm font-medium text-ink",
  sellerIcon: "h-4 w-4 text-brand",
  sellerDate: "font-normal text-ink-faint",
  sellerBody:
    "mt-1.5 max-sm:[overflow-wrap:anywhere] text-body-sm text-ink-muted whitespace-pre-wrap",
} as const;
