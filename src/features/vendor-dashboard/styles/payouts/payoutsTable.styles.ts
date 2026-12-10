import { cn } from "@/shared/utils/dom/cn";
import { TABLE_DATA_CELL_CLASS } from "@/shared/constants/table/table";
import {
  TABLE_TITLE,
  TABLE_CARD_MOBILE_LIST,
  TABLE_CARD_MOBILE_EMPTY,
  TABLE_CARD_MOBILE,
  TABLE_CARD_MOBILE_HEADER,
  TABLE_CELL_EMPTY,
} from "@/shared/styles/table.styles";

export const payoutsTableStyles = {
  title: cn(TABLE_TITLE, "font-display"),
  mobileList: TABLE_CARD_MOBILE_LIST,
  mobileEmpty: TABLE_CARD_MOBILE_EMPTY,
  mobileCard: TABLE_CARD_MOBILE,
  mobileCardHeader: cn(
    TABLE_CARD_MOBILE_HEADER,
    "max-sm:flex-wrap max-sm:items-center",
  ),
  mobileCardPeriod: "text-[0.875rem] text-ink",
  mobileCardAmount: "mt-2 tabular-nums text-[1rem] text-ink",
  breakdownNote:
    "block font-sans text-[0.7rem] max-sm:text-body-sm max-sm:[overflow-wrap:anywhere] text-ink-muted",
  mobileCardDetails: "mt-2 text-body-sm text-ink-muted",
  desktopCell: TABLE_DATA_CELL_CLASS,
  desktopCellBody: cn(TABLE_DATA_CELL_CLASS, "text-body"),
  desktopCellAmount: cn(TABLE_DATA_CELL_CLASS, "tabular-nums"),
  desktopCellMuted: cn(TABLE_DATA_CELL_CLASS, "text-body-sm text-ink-muted"),
  desktopEmptyCell: TABLE_CELL_EMPTY,
} as const;
