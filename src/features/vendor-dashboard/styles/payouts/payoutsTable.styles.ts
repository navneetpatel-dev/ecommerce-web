import { cn } from "@/shared/utils/dom/cn";
import { TABLE_DATA_CELL_CLASS } from "@/shared/constants/table/table";
import {
  TABLE_TITLE,
  TABLE_CARD_MOBILE_LIST,
  TABLE_CARD_MOBILE_EMPTY,
  TABLE_CELL_EMPTY,
} from "@/shared/styles/table.styles";

export const payoutsTableStyles = {
  title: cn(TABLE_TITLE, "font-display"),
  mobileList: TABLE_CARD_MOBILE_LIST,
  mobileEmpty: TABLE_CARD_MOBILE_EMPTY,
  breakdownNote:
    "block font-sans text-[0.7rem] max-sm:text-body-sm max-sm:[overflow-wrap:anywhere] text-ink-muted",
  desktopCell: TABLE_DATA_CELL_CLASS,
  desktopCellBody: cn(TABLE_DATA_CELL_CLASS, "text-body"),
  desktopCellAmount: cn(TABLE_DATA_CELL_CLASS, "tabular-nums"),
  desktopCellMuted: cn(TABLE_DATA_CELL_CLASS, "text-body-sm text-ink-muted"),
  desktopEmptyCell: TABLE_CELL_EMPTY,
} as const;
