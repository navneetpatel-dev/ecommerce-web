import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";

export const vendorCouponsViewStyles = {
  stack: workspacePageStyles.pageStack,
  colMono: "font-mono",
  colUsage: "tabular-nums text-body-sm",
} as const;

export const couponsHeaderSectionStyles = {
  header: workspacePageStyles.headerRow,
  titleGroup: workspacePageStyles.headerCopy,
  heading: workspacePageStyles.title,
  summary: "text-[0.875rem] text-ink-muted",
  dialogContent: "max-w-2xl",
} as const;

export const couponAnalyticsDialogStyles = {
  dialogContent: "max-w-xl",
  loadingText: "text-[0.875rem] text-ink-muted",
  statsList: "space-y-3 text-[0.875rem]",
  statRow: "flex justify-between gap-4",
  statLabel: "text-ink-muted",
  statValue: "tabular-nums font-medium",
  absorbedText: "text-body-sm text-ink-muted",
  errorText: "text-[0.875rem] text-ink-muted",
} as const;
