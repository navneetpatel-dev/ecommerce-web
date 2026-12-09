import { cn } from "@/shared/utils/dom/cn";

export const securitySectionStyles = {
  container: "space-y-6",
  sessionsSection: "border border-line bg-surface shadow-elevation-1",
  headerRow:
    "flex flex-wrap items-center justify-between gap-3 max-sm:flex-col max-sm:items-stretch border-b border-line px-5 py-4",
  title: "font-display text-[1.125rem] text-ink",
  subtitle: "mt-0.5 text-body-sm text-ink-muted",
  skeletonContainer: "space-y-3 p-5",
  skeletonItem: "h-14 w-full",
  errorContainer: "px-5 py-8 text-center",
  emptyState: "py-12 md:py-14",
  sessionsList: "divide-y divide-line",
  sessionRow: (current: boolean) =>
    cn(
      "flex items-center gap-3 max-sm:grid max-sm:grid-cols-[auto_minmax(0,1fr)] max-sm:items-start px-4 py-3 sm:px-5",
      current && "bg-brand/5",
    ),
  deviceIcon: (current: boolean) =>
    cn(
      "flex size-9 shrink-0 items-center justify-center rounded-full border",
      current ? "border-brand/40 text-brand" : "border-line text-ink-muted",
    ),
  sessionDetails: "min-w-0 flex-1 max-sm:[overflow-wrap:anywhere]",
  deviceName:
    "flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm font-medium text-ink",
  currentDeviceBadge:
    "rounded-full bg-brand-subtle px-2 py-0.5 text-[0.6875rem] font-semibold text-brand",
  sessionMeta: "mt-0.5 text-[0.75rem] text-ink-muted",
  sessionIp: "text-[0.75rem] text-ink-faint",
  revokeButton:
    "h-8 max-h-8 min-h-8 max-sm:h-11 max-sm:max-h-11 max-sm:min-h-11 max-sm:col-start-2 max-sm:justify-self-start shrink-0 px-3 text-[0.75rem] text-danger hover:text-danger",
  errorWrapper: "px-5 pb-4",
} as const;
