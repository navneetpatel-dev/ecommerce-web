"use client";

import type { ReactNode } from "react";
import { useCallback } from "react";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import type { PermissionKey } from "@/shared/constants/permissions/permissions";
import type { TableExportAction } from "@/shared/types/data-table/types";
import {
  useAdminDataList,
  type AdminDataRow,
  type AdminListLoadFn,
} from "../../hooks/shared/useAdminDataList.hook";
import {
  AdminDataListView,
  type AdminDataListViewProps,
} from "../../components/shared/AdminDataListView.component";

import type { RecordDetailPresentation } from "@/shared/utils/formatting/recordDetailLayouts";

interface AdminDataPageProps {
  title: string;
  permission: PermissionKey | PermissionKey[];
  load: AdminListLoadFn;
  actions?: (row: AdminDataRow, reload: () => void) => ReactNode;
  columnKeys?: string[];
  columnPresentation?: AdminDataListViewProps["columnPresentation"];
  cellOverrides?: Record<string, (row: AdminDataRow) => ReactNode>;
  /** Hide the list title when the parent page already provides one (e.g. tabs). */
  hideTitle?: boolean;
  titleLevel?: 1 | 2;
  onRowClick?: (row: AdminDataRow) => void;
  fetchRowDetail?: (row: AdminDataRow) => Promise<Record<string, unknown>>;
  detailFieldLinks?: Record<
    string,
    (value: unknown, record: Record<string, unknown>) => string | null
  >;
  exportActions?: TableExportAction[];
  exportFilename?: string;
  detailPresentation?: RecordDetailPresentation;
  /** Row checkboxes with a bulk-action bar; off unless a list asks for it. */
  selectable?: boolean;
  bulkActions?: AdminDataListViewProps["bulkActions"];
}

export function AdminDataPage({
  title,
  permission,
  load,
  actions,
  columnKeys,
  columnPresentation,
  cellOverrides,
  hideTitle = false,
  titleLevel,
  onRowClick,
  fetchRowDetail,
  detailPresentation,
  detailFieldLinks,
  exportActions,
  exportFilename,
  selectable,
  bulkActions,
}: AdminDataPageProps) {
  const stableLoad = useCallback<AdminListLoadFn>(
    (params) => load(params),
    [load],
  );
  const list = useAdminDataList(stableLoad);
  const displayTitle = hideTitle ? "" : title;
  const derivedSlug = title.toLowerCase().replace(/\s+/g, "-");

  return (
    <RequirePermission permission={permission}>
      <AdminDataListView
        detailPresentation={detailPresentation}
        title={displayTitle}
        tableId={derivedSlug ? `admin-${derivedSlug}` : undefined}
        exportFilename={exportFilename ?? (derivedSlug || undefined)}
        titleLevel={titleLevel}
        rows={list.rows}
        loading={list.loading}
        refreshing={list.refreshing}
        error={list.error}
        onRefresh={list.reload}
        page={list.page}
        totalPages={list.totalPages}
        total={list.total}
        from={list.from}
        to={list.to}
        onPageChange={list.onPageChange}
        actions={actions}
        columnKeys={columnKeys}
        columnPresentation={columnPresentation}
        cellOverrides={cellOverrides}
        onRowClick={onRowClick}
        fetchRowDetail={fetchRowDetail}
        detailFieldLinks={detailFieldLinks}
        exportActions={exportActions}
        selectable={selectable}
        bulkActions={bulkActions}
      />
    </RequirePermission>
  );
}
