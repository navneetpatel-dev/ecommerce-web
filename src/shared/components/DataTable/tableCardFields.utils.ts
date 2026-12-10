import type { ReactNode } from "react";
import { LABELS } from "@/shared/constants/labels";
import { isBlankTableValue } from "@/shared/utils/formatting/isBlankTableValue";
import { CURRENCY_SYMBOL } from "@/shared/utils/formatting/orderFormat";
import type {
  DataTableColumn,
  TableCardFieldLayout,
} from "@/shared/types/data-table/types";
import {
  columnFieldKey,
  columnLabel,
  renderCellContent,
  resolveCell,
} from "./utils.component";

export interface ResolvedTableCardField {
  id: string;
  label: string;
  layout: TableCardFieldLayout;
  content: ReactNode;
  status?: string;
  className?: string;
  valueClassName?: string;
}

const WIDE_FIELD =
  /description|reason|notes?|summary|message|comment|address|url|evidence|photos?|items|details|subject|preview|path|content/i;
const STATUS_FIELD = /status$|^(priority|severity|stockLevel)$/i;
const METRIC_FIELD =
  /amount|balance|subtotal|total|quantity|commission|revenue|price|rate|count|percent|threshold|points|margin|units|^stock$|^lowStockAt$|^gmv$|^p75$|^samples$/i;
const NUMBER_WITH_UNIT = /^[+−-]?\d[\d,.]*\s*(?:%|pts)$/u;

function fieldLayout<T>(
  column: DataTableColumn<T>,
  value: ReactNode,
  label: string,
): TableCardFieldLayout {
  if (column.mobileLayout) return column.mobileLayout;
  const key = columnFieldKey(column).split(".").at(-1) ?? column.id;
  if (STATUS_FIELD.test(key)) return "status";
  if (WIDE_FIELD.test(key)) return "wide";
  if (
    METRIC_FIELD.test(key) ||
    typeof value === "number" ||
    (typeof value === "string" &&
      (value.startsWith(CURRENCY_SYMBOL) || NUMBER_WITH_UNIT.test(value)))
  ) {
    return "metric";
  }
  if (label.length > 32 || (typeof value === "string" && value.length > 64)) {
    return "wide";
  }
  return "fact";
}

export function resolveTableCardField<T>(
  column: DataTableColumn<T>,
  row: T,
  index: number,
): ResolvedTableCardField {
  const mobileColumn = {
    ...column,
    cell: column.mobileCell ?? column.cell,
    truncate: false,
  };
  const value = resolveCell(mobileColumn, row, index);
  const label = columnLabel(column);
  const layout = fieldLayout(column, value, label);
  const rawValue =
    row && (row as Record<string, unknown>)[columnFieldKey(column)];
  const status =
    layout === "status" &&
    typeof value === "string" &&
    !isBlankTableValue(value) &&
    value !== LABELS.emptyCell
      ? typeof rawValue === "string"
        ? rawValue
        : value
      : undefined;

  return {
    id: column.id,
    label,
    layout,
    status,
    content: renderCellContent(mobileColumn, value, row),
    className: column.mobileRowClassName,
    valueClassName: column.className,
  };
}
