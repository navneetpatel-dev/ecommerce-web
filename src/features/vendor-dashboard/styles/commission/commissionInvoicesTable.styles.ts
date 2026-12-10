import { TABLE_DATA_CELL_CLASS } from "@/shared/constants/table/table";
import {
  TABLE_TITLE,
  TABLE_CARD_MOBILE_LIST,
  TABLE_CARD_MOBILE_EMPTY,
  TABLE_CELL_EMPTY,
} from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";

export const commissionInvoicesTableStyles = {
  container: "w-full",
  heading: cn(TABLE_TITLE, "font-display"),
  mobileList: TABLE_CARD_MOBILE_LIST,
  emptyMobileCard: TABLE_CARD_MOBILE_EMPTY,
  emptyTableRowCell: TABLE_CELL_EMPTY,
  srOnly: "sr-only",
  tableCellStandard: TABLE_DATA_CELL_CLASS,
  tableCellActions: cn(TABLE_DATA_CELL_CLASS, "relative w-16 text-right"),
  tableCellMono: cn(TABLE_DATA_CELL_CLASS, "font-mono"),
  tableCellAmount: cn(TABLE_DATA_CELL_CLASS, "tabular-nums"),
} as const;
