import { cn } from "@/shared/utils/dom/cn";
import { adminRecordStyles as record } from "./adminRecord.styles";

export const vendorPerformanceStyles = {
  metrics: "grid grid-cols-2 gap-3 md:grid-cols-4",
  metric: "min-w-0 space-y-1 border border-line bg-paper p-3 rounded-lg",
  metricLabel: "text-caption text-ink-muted",
  metricValue: "text-h3 font-semibold text-ink tabular-nums",
  metricNote: "text-caption text-ink-muted",
  history: "flex h-12 items-end gap-0.5",
  historyBar: "w-1.5 bg-brand",
  strikeList: record.list,
  strikeItem: cn(record.card, "space-y-1"),
  strikeHead: "flex items-start justify-between gap-3",
  strikeTitle: "text-body-sm font-medium text-ink",
  strikeMeta: "text-caption text-ink-muted",
  strikeNote: "break-words text-body-sm text-ink-muted",
  inactive: "opacity-60",
  tag: "border border-line px-1.5 py-0.5 text-caption text-ink-muted",
} as const;
