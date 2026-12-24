/** "My questions" / "My answers" — same shell as "Your reviews". */
export const myQnaPagesStyles = {
  container: "storefront-container py-8 md:py-10",
  header:
    "mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 [&>p]:col-span-full [&>p]:row-start-2 [&>:last-child:not(p)]:col-start-2 [&>:last-child:not(p)]:row-start-1",
  title: "font-display text-h1 text-ink md:text-[2rem]",
  subtitle: "mt-2 max-w-2xl text-body text-ink-muted",
  countText: "mb-3 text-body-sm text-ink-muted tabular-nums",
  skeletonStack: "space-y-3",
  skeleton: "h-28 w-full",
  stateBox: "border border-dashed border-line bg-paper/50",
  emptyState: "py-14",
  list: "divide-y divide-line border border-line bg-surface-raised rounded-lg",
  item: "px-4 py-5 sm:px-5",
  itemHeader: "flex flex-wrap items-start justify-between gap-3",
  productLink:
    "max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:[overflow-wrap:anywhere] text-body-sm font-medium text-brand underline-offset-4 hover:underline",
  productFallback: "text-body-sm font-medium text-ink-muted",
  actions:
    "flex flex-wrap items-center justify-end gap-2 max-sm:w-full max-sm:justify-start",
  questionText:
    "mt-2 max-sm:[overflow-wrap:anywhere] text-body font-medium leading-relaxed text-ink",
  quotedQuestion:
    "mt-2 text-body-sm text-ink-muted max-sm:[overflow-wrap:anywhere] sm:line-clamp-2",
  answerBody:
    "mt-2 max-sm:[overflow-wrap:anywhere] text-body leading-relaxed text-ink whitespace-pre-wrap",
  meta: "mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-ink-muted",
  editedTag: "text-caption italic text-ink-faint",
} as const;
