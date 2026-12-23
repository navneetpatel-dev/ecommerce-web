export const workspacePageStyles = {
  pageStack: "min-w-0 space-y-4 sm:space-y-5 lg:space-y-6",
  headerRow: "flex items-center justify-between gap-3 max-sm:flex-wrap",
  /** One action: on phones it shares the title's line and the description runs under both. */
  headerRowInline:
    "flex items-center justify-between gap-3 max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-y-1.5 max-sm:[&>:first-child]:contents max-sm:[&>:first-child>p]:col-span-full max-sm:[&>:first-child>p]:row-start-2 max-sm:[&>:last-child]:col-start-2 max-sm:[&>:last-child]:row-start-1",
  /** Two actions side by side on phones instead of two stacked full-width bars. */
  headerActionsPair: "max-sm:grid max-sm:grid-cols-2",
  /** Several actions: a tidy grid under the heading on phones, the primary one full width. */
  headerActionsGrid:
    "flex flex-wrap items-center gap-2 max-sm:grid max-sm:w-full max-sm:grid-cols-2 max-sm:[&>:last-child:nth-child(odd)]:col-span-full",
  headerCopy: "min-w-0 space-y-1",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  description: "max-w-2xl text-body text-ink-muted",
} as const;
