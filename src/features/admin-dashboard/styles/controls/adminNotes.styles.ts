import { cn } from "@/shared/utils/dom/cn";
import { adminRecordStyles as record } from "./adminRecord.styles";

export const adminNotesStyles = {
  composer: "space-y-2.5",
  composerRow: "flex flex-wrap items-center justify-between gap-2",
  addButton:
    "h-9 min-h-9 max-h-9 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal rounded-lg px-3.5 sm:px-3.5 text-body-sm sm:text-body-sm",
  listSection: "border-t border-line pt-4",
  list: record.list,
  item: cn(record.card, "space-y-2.5"),
  footer:
    "flex flex-wrap items-center justify-end gap-1 border-t border-line/60 pt-2.5",
  meta: "flex flex-wrap items-center gap-2 text-caption text-ink-muted",
  pinnedTag:
    "rounded-full bg-brand-subtle px-2 py-0.5 font-semibold text-brand",
  body: "whitespace-pre-wrap break-words text-body-sm text-ink",
  editor: "space-y-2",
  actions: "flex flex-wrap items-center gap-1",
  actionButton:
    "h-7 min-h-7 max-h-7 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal gap-1 rounded-md px-2 sm:px-2 text-caption sm:text-caption text-ink-muted hover:text-ink [&_svg]:!size-3.5",
  deleteActionButton:
    "h-7 min-h-7 max-h-7 max-sm:h-auto max-sm:min-h-11 max-sm:max-h-none max-sm:whitespace-normal gap-1 rounded-md px-2 sm:px-2 text-caption sm:text-caption [&_svg]:!size-3.5",
  pager:
    "flex items-center justify-between gap-2 pt-2 text-body-sm text-ink-muted",
} as const;
