import { cn } from "@/shared/utils/dom/cn";
import { adminRecordStyles as record } from "./adminRecord.styles";

export const customerOrdersStyles = {
  list: record.list,
  card: cn(record.card, "flex items-start justify-between gap-3"),
  info: "min-w-0 space-y-1",
  title: "break-words text-body-sm font-semibold text-ink",
  date: "text-caption tabular-nums text-ink-muted",
  total: "text-body font-semibold tabular-nums text-ink",
  side: "flex shrink-0 flex-col items-end gap-3",
} as const;
