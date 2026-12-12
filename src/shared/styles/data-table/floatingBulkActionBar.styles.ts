import { BULK_ACTION_BOTTOM_CLASS } from "@/shared/constants/layout/mobileRails";

export const floatingBulkActionBarStyles = {
  spacer: "h-[calc(var(--bulk-action-rail-height,0px)+1rem)]",
  position: `pointer-events-none fixed left-[max(1rem,env(safe-area-inset-left,0px))] right-[max(1rem,env(safe-area-inset-right,0px))] z-40 flex justify-center ${BULK_ACTION_BOTTOM_CLASS}`,
  panel:
    "pointer-events-auto flex w-max min-w-0 max-w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface-raised/95 px-3 py-3 text-ink shadow-elevation-3 backdrop-blur-md sm:gap-3 sm:px-4 md:px-5 max-md:[&_button]:h-auto max-md:[&_button]:min-h-11 max-md:[&_button]:max-h-none max-md:[&_button]:whitespace-normal",
  summary: "flex min-w-0 items-center justify-between gap-2.5 max-md:w-full",
  selection: "flex min-w-0 items-center gap-2.5",
  selectionIcon:
    "flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand",
  icon: "size-4",
  count: "text-body-sm text-ink",
  countValue: "font-semibold tabular-nums text-ink",
  countLabel: "text-ink-muted",
  actions: "flex min-w-0 flex-wrap items-center gap-2 empty:hidden",
  clear:
    "h-8 gap-1.5 px-2.5 text-body-sm text-ink-muted hover:bg-surface-subtle hover:text-ink",
  clearIcon: "size-3.5 shrink-0",
} as const;
