import { workspaceFilterControlsStyles as workspace } from "@/shared/styles/filters/workspaceFilterControls.styles";

export const reportsPageStyles = {
  errorContainer:
    "border border-line bg-surface px-5 py-10 text-center rounded-lg",
  errorText: "text-body text-danger",
  retryButton:
    "mt-2 text-[0.875rem] font-medium text-brand underline-offset-4 hover:underline",
  pageContent: "w-full min-w-0 space-y-6",
  header: workspace.header,
  headingTitle: workspace.headingTitle,
  filterToolbar: workspace.filterToolbar,
  headerExport: workspace.headerExport,
  loadAction: "md:w-auto",
  loadButton: "w-full md:w-auto",
  exportStatus: "mt-3 rounded-md border border-line bg-surface px-3 py-2",
  dateError:
    "mt-3 rounded-md border border-danger/30 bg-surface px-3 py-2 text-body-sm text-danger",
} as const;
