import { cn } from "@/shared/utils/dom/cn";

export const adminSectionTabsStyles = {
  root: (className?: string) =>
    cn("min-w-0 space-y-3 sm:space-y-4 lg:space-y-5", className),
  header: "space-y-1",
  headerWithAction: "flex items-center justify-between gap-3",
  headerCopy: "min-w-0 space-y-1",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  description: "max-w-2xl text-body text-ink-muted",
  tabsRoot: "min-w-0",
  tabsBarRow:
    "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4",
  tabsRight: "min-w-0 lg:shrink-0",
  tabsList: cn(
    "flex h-auto w-full flex-wrap justify-start gap-1 rounded-md border border-line-strong",
    "bg-paper p-1",
  ),
  tabsListCompact: cn(
    "flex h-10 w-full items-center gap-1 rounded-lg border border-line",
    "bg-paper p-1 lg:w-fit lg:shrink-0",
  ),
  tabsListCompactWrapping: cn(
    "flex h-auto min-h-10 w-full flex-wrap items-center gap-1 rounded-lg border border-line",
    "bg-paper p-1 xl:h-10 xl:w-fit xl:shrink-0 xl:flex-nowrap",
  ),
  tabTrigger: cn(
    "group gap-2 rounded-sm border-0 border-b-0 px-4 py-2.5 text-body-sm",
    "text-ink-muted hover:text-ink",
    "data-[state=active]:bg-brand data-[state=active]:text-paper",
    "data-[state=active]:hover:bg-brand-hover data-[state=active]:hover:text-paper",
    "data-[state=active]:shadow-none",
  ),
  tabTriggerCompact: cn(
    "group flex-1 justify-center gap-1.5 whitespace-nowrap rounded-md border-0 border-b-0 px-3 py-1.5 text-body-sm font-medium lg:flex-initial",
    "text-ink-muted hover:text-ink",
    "data-[state=active]:bg-brand data-[state=active]:text-paper",
    "data-[state=active]:hover:bg-brand-hover data-[state=active]:hover:text-paper",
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
