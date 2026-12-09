import { cn } from "@/shared/utils/dom/cn";

export const responsiveTableFiltersStyles = {
  searchRow: "flex w-full min-w-0 items-center gap-2 lg:w-[24rem] xl:w-[26rem]",
  searchInputWrap: "min-w-0 flex-1 max-sm:[&_input:has(+button)]:pr-14",
  searchInput: "h-10 max-sm:h-11 text-[1rem] sm:text-body",
  mobileFilterButton:
    "relative h-10 w-10 max-sm:size-11 max-sm:min-w-11 shrink-0 rounded-lg px-0 lg:hidden",
  mobileFilterIcon: "size-4 text-ink-muted",
  mobileFilterBadge:
    "absolute right-0 -top-1.5 flex min-w-4 h-4 px-0.5 items-center justify-center rounded-full bg-brand text-caption font-semibold leading-none text-paper",
  desktopWrapper: "hidden space-y-3 lg:block",
  collapsibleWrapper: "space-y-3 mb-4",
  compactWrapper:
    "mb-0 min-w-0 shrink-0 max-sm:[&_[data-filter-trigger-group]]:flex-col max-sm:[&_[data-filter-trigger-group]]:items-start max-sm:[&_[data-filter-summary]:empty]:hidden max-sm:[&_[aria-expanded]]:gap-1 max-sm:[&_[aria-expanded]]:px-2 max-sm:[&_[aria-expanded]>svg]:size-3.5",
  desktopTriggerRow: "flex flex-wrap items-center justify-between gap-3",
  desktopTriggerGroup: "flex flex-wrap items-center gap-2",
  mobileSearchWrap: "lg:hidden",
  desktopToggleButton:
    "h-9 gap-2 text-body-sm font-medium transition-all max-sm:h-11",
  desktopToggleIcon: "size-4 text-ink-muted",
  desktopActiveCountBadge:
    "flex size-5 items-center justify-center rounded-full bg-ink text-caption font-semibold text-paper",
  desktopChevron: (isOpen: boolean) =>
    cn(
      "size-3.5 text-ink-muted transition-transform duration-200",
      isOpen && "rotate-180",
    ),
  desktopClearButton:
    "h-9 gap-1.5 text-body-sm text-ink-muted hover:text-ink max-sm:h-11",
  desktopClearIcon: "size-3.5",
  desktopPanelShell: "overflow-hidden",
  desktopPanelBody:
    "rounded-lg border border-line bg-surface p-4 shadow-elevation-1",
  sheetContentStack: "space-y-4",
  sheetFooterClear: "flex-1 max-sm:min-w-0 max-sm:whitespace-normal",
  sheetFooterDone: "flex-1 max-sm:min-w-0 max-sm:whitespace-normal",
} as const;
