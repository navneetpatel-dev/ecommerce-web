import { cn } from "@/shared/utils/dom/cn";

export const adminSectionTabsStyles = {
  root: (className?: string) =>
    cn("min-w-0 space-y-3 sm:space-y-4 lg:space-y-5", className),
  header: "space-y-1",
  headerWithAction: "flex items-center justify-between gap-3 max-sm:flex-wrap",
  headerCopy: "min-w-0 space-y-1",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  description: "max-w-2xl text-body text-ink-muted",
  tabsRoot: "min-w-0",
  tabsBarRow:
    "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4",
  tabsRight: "min-w-0 lg:shrink-0",
  tabsList: cn(
    "scrollbar-none flex min-h-11 w-full max-w-full flex-nowrap max-sm:flex-wrap items-center justify-start gap-1 overflow-x-auto overflow-y-hidden max-sm:overflow-visible overscroll-x-contain rounded-xl border border-line-strong",
    "bg-paper p-1",
  ),
  tabsListCompact: cn(
    "scrollbar-none flex min-h-10 w-full max-w-full flex-nowrap max-sm:flex-wrap items-center justify-start gap-1 overflow-x-auto overflow-y-hidden max-sm:overflow-visible overscroll-x-contain rounded-xl border border-line",
    "bg-paper p-1 lg:w-fit",
  ),
  tabsListCompactWrapping: cn(
    "scrollbar-none flex min-h-10 w-full max-w-full flex-nowrap max-sm:flex-wrap items-center justify-start gap-1 overflow-x-auto overflow-y-hidden max-sm:overflow-visible overscroll-x-contain rounded-xl border border-line",
    "bg-paper p-1 xl:w-fit",
  ),
  tabsListBalanced:
    "max-sm:grid max-sm:grid-cols-2 max-sm:[&>[role=tab]]:min-w-0 max-lg:[&>[role=tab]]:flex-1",
  tabsListFill: "md:flex-wrap md:overflow-visible xl:w-full",
  tabTrigger: cn(
    "group shrink-0 gap-1.5 whitespace-nowrap max-sm:min-h-11 max-sm:max-w-full max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere] rounded-lg border-0 border-b-0 px-3 py-1.5 text-caption sm:gap-2 sm:px-4 sm:py-2 sm:text-body-sm",
    "text-ink-muted hover:text-ink",
    "data-[state=active]:bg-brand data-[state=active]:text-on-brand",
    "data-[state=active]:hover:bg-brand-hover data-[state=active]:hover:text-on-brand",
    "data-[state=active]:shadow-none",
  ),
  tabTriggerCompact: cn(
    "group shrink-0 justify-center gap-1.5 whitespace-nowrap max-sm:min-h-11 max-sm:max-w-full max-sm:whitespace-normal max-sm:[overflow-wrap:anywhere] rounded-lg border-0 border-b-0 px-2.5 py-1.5 text-caption font-medium sm:px-3 sm:text-body-sm",
    "text-ink-muted hover:text-ink",
    "data-[state=active]:bg-brand data-[state=active]:text-on-brand",
    "data-[state=active]:hover:bg-brand-hover data-[state=active]:hover:text-on-brand",
    "data-[state=active]:shadow-none",
  ),
  badge: cn(
    "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5",
    "text-[0.6875rem] font-bold leading-none tabular-nums",
    "bg-accent text-paper shadow-sm",
    "group-data-[state=active]:bg-paper group-data-[state=active]:text-brand",
    "group-data-[state=active]:shadow-none",
  ),
  inlineCount: "tabular-nums opacity-90",
  tabContent: "mt-4 min-w-0 focus-visible:outline-none",
} as const;
