import { useMemo, type ReactNode } from "react";
import type { DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { isImageFieldKey } from "@/shared/utils/media/imageField";
import { inferAdminColumns, type AdminDataRow } from "./useAdminDataList.hook";
import { AdminDataCell } from "../../components/shared/AdminDataListView/AdminDataCell.component";
import {
  adminCellText,
  isMoneyColumnKey,
} from "../../utils/shared/adminTableCells";
import { adminDataListViewStyles as styles } from "../../styles/shared/adminDataListView.styles";

const BULK_MOBILE_SORT_COLUMNS = new Set([
  "name",
  "email",
  "role",
  "businessName",
  "state",
  "status",
]);

const IDENTIFIER_COLUMNS = new Set([
  "orderReference",
  "returnReference",
  "reference",
  "sku",
]);

const isStatusColumn = (key: string) =>
  key === "status" || key.endsWith(".status") || key.endsWith("Status");

const isRichCell = (key: string) =>
  key === "product" || isStatusColumn(key) || isImageFieldKey(key);

function columnHeader(key: string): string {
  const leaf = key.includes(".") ? key.split(".").pop()! : key;
  const labels = LABELS as Record<string, string>;
  return labels[leaf] ?? labels[key] ?? leaf;
}

export type ColumnPresentation = Readonly<
  Record<
    string,
    Partial<
      Pick<
        DataTableColumn<AdminDataRow>,
        "header" | "pdfWidth" | "exportValue" | "exportOnly"
      >
    >
  >
>;

export function useAdminDataListView(
  rows: AdminDataRow[],
  columnKeys?: string[],
  actions?: (row: AdminDataRow, reload: () => void) => ReactNode,
  onRefresh?: () => void,
  cellOverrides?: Record<string, (row: AdminDataRow) => ReactNode>,
  enableBulkMobileSort = false,
  columnPresentation?: ColumnPresentation,
) {
  const keys = useMemo(
    () => columnKeys ?? inferAdminColumns(rows),
    [columnKeys, rows],
  );

  const columns: DataTableColumn<AdminDataRow>[] = useMemo(
    () =>
      keys.map((key) => {
        const override = cellOverrides?.[key];
        return {
          id: key,
          header: columnHeader(key),
          exportValue:
            !override && isStatusColumn(key)
              ? (row) => adminCellText(row, key).replace(/_/g, " ")
              : undefined,
          ...columnPresentation?.[key],
          mobileSortValue:
            enableBulkMobileSort && BULK_MOBILE_SORT_COLUMNS.has(key)
              ? (row) => adminCellText(row, key)
              : undefined,
          className: IDENTIFIER_COLUMNS.has(key)
            ? styles.identifierCell
            : isMoneyColumnKey(key)
              ? styles.amountCell
              : undefined,
          truncate:
            !override &&
            key !== "product" &&
            key !== "status" &&
            !key.endsWith(".status") &&
            !isImageFieldKey(key),
          // Badges and images render as components; everything else as text, so
          // the table can shorten it (desktop) or show it whole (phone cards).
          cell: (row) =>
            override ? (
              override(row)
            ) : isRichCell(key) ? (
              <AdminDataCell row={row} columnKey={key} />
            ) : (
              adminCellText(row, key)
            ),
        };
      }),
    [keys, cellOverrides, enableBulkMobileSort, columnPresentation],
  );

  const getRowId = (row: AdminDataRow, index: number) =>
    String(row.id ?? index);

  const renderActions =
    actions && onRefresh
      ? (row: AdminDataRow) => actions(row, onRefresh)
      : undefined;

  return {
    columns,
    getRowId,
    renderActions,
  };
}
