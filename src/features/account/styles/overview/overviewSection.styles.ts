export const overviewSectionStyles = {
  container: "space-y-3 sm:space-y-8",
  loadingSkeletonCard: "space-y-4 border border-line bg-surface p-6 rounded-lg",
  loadingSkeletonRow: "flex items-center gap-4",
  loadingSkeletonAvatar: "h-24 w-24 rounded-full",
  loadingSkeletonInfo: "min-w-0 flex-1 space-y-2",
  loadingSkeletonName: "h-6 w-40 max-w-full",
  loadingSkeletonEmail: "h-4 w-56 max-w-full",
  errorContainer:
    "border border-line bg-surface px-5 py-10 text-center rounded-lg",
  cardSection: "rounded-lg border border-line bg-surface shadow-elevation-1",
  cardHeader: "border-b border-line/60 px-5 py-3",
  cardTitle: "font-display text-h3 font-semibold text-ink",
  cardSubtitle: "mt-1 text-[0.875rem] text-ink-muted",
} as const;
