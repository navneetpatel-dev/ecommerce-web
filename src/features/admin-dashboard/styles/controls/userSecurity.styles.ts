import { cn } from "@/shared/utils/dom/cn";
import { adminRecordStyles as record } from "./adminRecord.styles";

export const userSecurityStyles = {
  sessionList: record.list,
  sessionItem: cn(
    record.card,
    "flex flex-wrap items-center justify-between gap-3",
  ),
  sessionLeft: "flex min-w-0 items-center gap-3",
  sessionIconWrap:
    "flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-paper text-ink-muted",
  sessionInfo: "min-w-0 space-y-0.5",
  sessionDevice: "text-body-sm font-medium text-ink",
  sessionMeta: "text-caption text-ink-muted",
  actions: "flex flex-wrap items-center gap-2",
  modeChoice: "space-y-2",
} as const;
