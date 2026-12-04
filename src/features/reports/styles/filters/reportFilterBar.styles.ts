import { workspaceFilterControlsStyles as workspace } from "@/shared/styles/filters/workspaceFilterControls.styles";

export const reportFilterBarStyles = {
  sections: "min-w-0 space-y-4",
  reportAndDates:
    "grid min-w-0 grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
  desktopActions: "hidden border-t border-line/70 pt-4 md:flex",
  dates: workspace.dateFields,
  fieldHint: "text-body-sm text-ink-muted",
  fields:
    "grid min-w-0 grid-cols-1 items-start gap-3 border-t border-line/70 pt-4",
  twoFields: "md:grid-cols-2",
  threeFields: "md:grid-cols-3",
} as const;
