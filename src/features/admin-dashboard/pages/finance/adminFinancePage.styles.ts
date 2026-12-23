export const adminFinancePageStyles = {
  payoutsStack: "space-y-4",
  payoutsActionRow: "flex justify-end",
  reportsTabs: "space-y-6",
  reportsHeaderRow: "flex flex-wrap items-center justify-between gap-3",
  reportsTabsList:
    "scrollbar-none flex min-h-10 w-full max-w-full flex-nowrap max-sm:flex-wrap items-center justify-start gap-1 overflow-x-auto overflow-y-hidden max-sm:overflow-visible overscroll-x-contain rounded-lg border border-line bg-line/45 p-1 lg:w-fit",
  reportsTabTrigger:
    "shrink-0 gap-1.5 whitespace-nowrap max-sm:min-h-11 max-sm:whitespace-normal rounded-md border-0 border-b-0 px-3 py-1.5 text-caption font-medium text-ink-muted hover:text-ink sm:gap-2 sm:px-3.5 sm:py-2 sm:text-body-sm data-[state=active]:bg-surface data-[state=active]:font-semibold data-[state=active]:text-ink data-[state=active]:shadow-elevation-2",
  tabIcon: "size-4",
  reportsAllContent: "mt-0 space-y-6",
  reportsSingleContent: "mt-0",
  overviewGrid: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
  overviewCard:
    "flex flex-col justify-between rounded-lg border border-line bg-surface p-5 shadow-elevation-1 transition hover:border-line-strong hover:shadow-elevation-2",
  overviewCardHeader: "space-y-2",
  overviewCardIconWrapper:
    "flex size-9 items-center justify-center rounded-md border border-line bg-paper text-ink",
  overviewCardTitle: "text-body font-semibold text-ink",
  overviewCardDescription: "text-body-sm text-ink-muted",
  overviewCardFooter: "mt-4 pt-3 border-t border-line/60 flex justify-end",
} as const;
