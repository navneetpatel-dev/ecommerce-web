import { cn } from "@/shared/utils/dom/cn";

export const responsiveTableFiltersStyles = {
  searchRow: "flex w-full min-w-0 items-center gap-2 lg:w-[24rem] xl:w-[26rem]",
  searchInputWrap: "min-w-0 flex-1",
  searchInput: "h-10 text-[1rem] sm:text-body",
  mobileFilterButton:
    "relative h-10 w-10 max-sm:size-11 shrink-0 rounded-lg px-0 lg:hidden",
  mobileFilterIcon: "size-4 text-ink-muted",
  mobileFilterBadge:
    "absolute right-0 -top-1.5 flex size-4 items-center justify-center rounded-full bg-brand text-caption font-semibold leading-none text-paper",
  desktopWrapper: "hidden space-y-3 lg:block",
  desktopTriggerRow: "flex flex-wrap items-center justify-between gap-3",
  desktopTriggerGroup: "flex flex-wrap items-center gap-2",
  mobileSearchWrap: "lg:hidden",
  desktopToggleButton: "h-9 gap-2 text-body-sm font-medium transition-all",
  desktopToggleIcon: "size-4 text-ink-muted",
  desktopActiveCountBadge:
    "flex size-5 items-center justify-center rounded-full bg-ink text-caption font-semibold text-paper",
  desktopChevron: (isOpen: boolean) =>
    cn(
      "size-3.5 text-ink-muted transition-transform duration-200",
      isOpen && "rotate-180",
    ),
  desktopClearButton: "h-9 gap-1.5 text-body-sm text-ink-muted hover:text-ink",
  desktopClearIcon: "size-3.5",
  desktopPanelShell: "overflow-hidden",
  desktopPanelBody:
    "rounded-lg border border-line bg-surface p-4 shadow-elevation-1",
  sheetContentStack: "space-y-4",
  sheetFooterClear: "flex-1",
  sheetFooterDone: "flex-1",
} as const;
