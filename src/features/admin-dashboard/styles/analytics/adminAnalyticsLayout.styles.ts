import { workspaceFilterControlsStyles as workspace } from "@/shared/styles/filters/workspaceFilterControls.styles";

export const adminAnalyticsLayoutStyles = {
  container: "space-y-6 sm:space-y-8",
  header: workspace.header,
  headingTitle: workspace.headingTitle,
  filterToolbar: workspace.filterToolbar,
  headerExport: workspace.headerExport,
  results: "space-y-6 transition-opacity sm:space-y-8",
  resultsUpdating: "opacity-60",
  gridVolumeStatus: "grid grid-cols-1 gap-4 xl:grid-cols-5",
  colVolume: "min-w-0 xl:col-span-3",
  colStatus: "min-w-0 xl:col-span-2",
  gridTwoCol: "grid grid-cols-1 gap-4 lg:grid-cols-2",
  footerText: "flex items-center gap-2 text-[0.75rem] text-ink-faint",
  footerIcon: "h-3.5 w-3.5",
} as const;
