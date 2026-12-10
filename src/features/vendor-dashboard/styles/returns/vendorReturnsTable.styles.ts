import { cn } from "@/shared/utils/dom/cn";
import { TABLE_DATA_CELL_CLASS } from "@/shared/constants/table/table";
import {
  TABLE_TITLE,
  TABLE_CARD_MOBILE_LIST,
  TABLE_CARD_MOBILE_EMPTY,
  TABLE_CELL_EMPTY,
} from "@/shared/styles/table.styles";

export const vendorReturnsTableStyles = {
  title: TABLE_TITLE,
  hint: "mb-4 max-w-3xl text-body text-ink-muted",
  mobileList: TABLE_CARD_MOBILE_LIST,
  mobileEmpty: TABLE_CARD_MOBILE_EMPTY,
  desktopCell: TABLE_DATA_CELL_CLASS,
  desktopCellBody: cn(TABLE_DATA_CELL_CLASS, "text-body"),
  desktopCellMuted: cn(TABLE_DATA_CELL_CLASS, "text-body-sm text-ink-muted"),
  desktopEmptyCell: TABLE_CELL_EMPTY,
  photoButton: "text-body-sm font-medium text-brand hover:underline",
  restockedText: "text-body-sm text-ink-muted",
  disputeBadge:
    "text-caption font-semibold text-warning-foreground bg-warning-subtle px-2 py-0.5 rounded border border-warning/30",
  dialogFormStack: "space-y-4",
} as const;
