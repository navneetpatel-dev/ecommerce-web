import type { ReactNode } from "react";
import { DataTable } from "@/shared/components/DataTable";
import type { TableExportAction } from "@/shared/types/data-table/types";
import { LABELS } from "@/shared/constants/labels";
import type { AdminDataRow } from "../../../hooks/shared/useAdminDataList.hook";
import type { AdminListBulkActions } from "../../../types/shared/adminListPage.types";
import { useAdminBulkSelection } from "../../../hooks/shared/useAdminBulkSelection.hook";
import {
  useAdminDataListView,
  type ColumnPresentation,
} from "../../../hooks/shared/useAdminDataListView.hook";

import type { RecordDetailPresentation } from "@/shared/utils/formatting/recordDetailLayouts";

export interface AdminDataListViewProps {
  title: string;
  detailPresentation?: RecordDetailPresentation;
  tableId?: string;
  exportFilename?: string;
  exportActions?: TableExportAction[];
  rows: AdminDataRow[];
  loading: boolean;
  /** Background reload in progress — rows stay mounted with a status hint. */
  refreshing?: boolean;
  serverSorted?: boolean;
  error: string | null;
  onRefresh: () => void;
  page: number;
  totalPages: number;
  total: number;
  from: number;
  to: number;
  onPageChange: (page: number) => void;
  actions?: (row: AdminDataRow, reload: () => void) => ReactNode;
  /** Prefer explicit columns; falls back to inferred keys from the first row. */
  columnKeys?: string[];
  columnPresentation?: ColumnPresentation;
  cellOverrides?: Record<string, (row: AdminDataRow) => ReactNode>;
  titleLevel?: 1 | 2;
  onRowClick?: (row: AdminDataRow) => void;
  fetchRowDetail?: (row: AdminDataRow) => Promise<Record<string, unknown>>;
  detailFieldLinks?: Record<
    string,
    (value: unknown, record: Record<string, unknown>) => string | null
  >;
  /** Row checkboxes with a bulk-action bar; off unless a list asks for it. */
  selectable?: boolean;
  bulkActions?: AdminListBulkActions;
}

export function AdminDataListView({
  title,
  tableId,
  exportFilename,
  exportActions,
  rows,
  loading,
  refreshing,
  serverSorted = false,
  error,
  onRefresh,
  page,
  totalPages,
  total,
  from,
  to,
  onPageChange,
  actions,
  columnKeys,
  columnPresentation,
  cellOverrides,
  titleLevel,
  onRowClick,
  fetchRowDetail,
  detailPresentation,
  detailFieldLinks,
  selectable,
  bulkActions,
}: AdminDataListViewProps) {
  const enableMobileBulkControls = Boolean(selectable && bulkActions);
  const { columns, getRowId, renderActions } = useAdminDataListView(
    rows,
    columnKeys,
    actions,
    onRefresh,
    cellOverrides,
    enableMobileBulkControls,
    columnPresentation,
  );

  const selection = useAdminBulkSelection({
    rows,
    available: Boolean(selectable && !loading && !refreshing && !error),
    onRefresh,
    bulkActions,
  });

  const paginationConfig = { page, totalPages, total, from, to, onPageChange };

  return (
    <DataTable
      detailPresentation={detailPresentation}
      title={title}
      titleLevel={titleLevel}
      columns={columns}
      rows={rows}
      loading={loading}
      refreshing={refreshing}
      error={error}
      emptyMessage={LABELS.noRecordsFound}
      onRefresh={onRefresh}
      getRowId={getRowId}
      pagination={paginationConfig}
      actions={renderActions}
      showViewButton
      onRowClick={onRowClick}
      fetchRowDetail={fetchRowDetail}
      detailFieldLinks={detailFieldLinks}
      {...selection}
      enableMobileSelectAll={enableMobileBulkControls}
      exportFilename={exportFilename}
      exportActions={exportActions}
      tableId={tableId ?? `admin-${title.toLowerCase().replace(/\s+/g, "-")}`}
      enableColumnVisibility
      enableDensityToggle
      enableExport
      enableSorting={!serverSorted}
      enableFullscreen
    />
  );
}
