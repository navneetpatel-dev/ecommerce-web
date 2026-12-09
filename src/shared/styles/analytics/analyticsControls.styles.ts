import { workspaceFilterControlsStyles as workspace } from "@/shared/styles/filters/workspaceFilterControls.styles";

export const analyticsControlsStyles = {
  isolatedTrigger: "mb-3",
  panelContent: "min-w-0 space-y-4",
  dateSection: "grid min-w-0 gap-3 @min-[42rem]:grid-cols-2 @min-[42rem]:gap-4",
  presetField: "min-w-0 space-y-2",
  presetLabel: "text-body-sm font-medium leading-none text-ink",
  dateFields: workspace.dateFields,
  fields:
    "grid min-w-0 grid-cols-1 gap-3 border-t border-line/70 pt-4 @min-[28rem]:grid-cols-2",
  fieldsByVariant: {
    admin: "@min-[48rem]:grid-cols-3 @min-[60rem]:grid-cols-5",
    vendor: "@min-[41rem]:grid-cols-3",
    vendorWorkspace: "@min-[48rem]:grid-cols-4",
  },
  dateError: "mt-2 text-body-sm text-danger",
  quickRanges: "grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.45fr)]",
  segments:
    "grid grid-flow-col auto-cols-fr gap-0.5 rounded-lg bg-paper p-0.5 ring-1 ring-inset ring-line",
  segment:
    "min-h-10 max-sm:min-h-11 min-w-0 cursor-pointer rounded-md px-1.5 py-1 text-center text-body-sm font-medium leading-tight text-ink-muted outline-none transition-colors hover:bg-brand-subtle hover:text-ink focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand aria-pressed:bg-brand-subtle aria-pressed:text-brand aria-pressed:ring-1 aria-pressed:ring-inset aria-pressed:ring-brand/35 disabled:cursor-not-allowed disabled:opacity-50",
  granularity: "w-fit min-w-32 shrink-0",
  chartHeader:
    "flex min-w-0 flex-row flex-wrap items-start justify-between gap-x-4 gap-y-2 space-y-0 pb-2",
  chartHeading: "min-w-0 flex-1 basis-32 space-y-1",
} as const;
