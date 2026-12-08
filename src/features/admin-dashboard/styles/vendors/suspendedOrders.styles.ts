import { cn } from "@/shared/utils/dom/cn";
import { adminRecordStyles as record } from "../controls/adminRecord.styles";

export const suspendedOrdersStyles = {
  loading: "h-20 w-full rounded-xl",
  note: "text-body-sm text-ink-muted",
  error: "text-body-sm text-danger",
  list: record.list,
  item: cn(record.card, "space-y-1.5"),
  reference: "block break-words text-body-sm font-semibold text-ink",
  detail: "block text-body-sm text-ink-muted",
} as const;
