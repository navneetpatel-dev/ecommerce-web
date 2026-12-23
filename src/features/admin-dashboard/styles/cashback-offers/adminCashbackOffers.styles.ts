import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";

export const adminCashbackOffersStyles = {
  root: "w-full min-w-0 space-y-5",
  headerRow: workspacePageStyles.headerRowInline,
  headerInfo: "min-w-0 space-y-1",
  heading: workspacePageStyles.title,
  description: "max-w-2xl text-body-sm text-ink-muted",
  dialogContent: "max-w-2xl",
  form: "space-y-5",
  grid: "grid gap-4 sm:grid-cols-3",
  gridTwo: "grid gap-4 sm:grid-cols-2",
  categoryField: "min-w-0 space-y-2",
  scopePanel:
    "min-w-0 space-y-2 rounded-md border border-line bg-surface/60 p-2.5",
  scopeHeader:
    "flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5",
  scopeHeading: "text-body-sm font-medium text-ink",
  scopeNote: "text-caption text-ink-muted",
  scopeAll: "flex items-center gap-2 text-body-sm font-medium text-ink",
  scopeIcon: "size-4 shrink-0 text-brand",
  scopeList:
    "flex max-h-36 flex-wrap gap-2 overflow-y-auto overscroll-contain p-1",
  scopeItem: "min-w-0 max-w-full",
  scopeChip:
    "flex min-h-10 max-w-full items-center gap-2 rounded-md border border-line bg-surface-raised p-1.5 text-ink",
  scopeThumb:
    "relative size-7 shrink-0 overflow-hidden rounded-sm border border-line",
  scopeChipText: "min-w-0",
  scopeChipName:
    "block max-sm:[overflow-wrap:anywhere] sm:truncate text-body-sm font-medium",
  scopeChipPath:
    "block max-sm:[overflow-wrap:anywhere] sm:truncate text-caption text-ink-muted",
  paymentMethods: "space-y-2",
  checkboxRow: "flex flex-wrap gap-2",
  paymentOption:
    "min-w-0 rounded-md border border-line px-2.5 py-2 hover:bg-surface",
  paymentOptionSelected: "border-brand/40 bg-brand-subtle",
  switchRow: "flex items-center gap-3 text-body-sm text-ink",
  actions: "flex justify-end",
  actionsCell: "flex flex-wrap gap-2",
  muted: "text-ink-muted",
} as const;
