import type { ReactNode } from "react";
import type { TableExportAction } from "@/shared/types/data-table/types";
import type { PermissionKey } from "@/shared/constants/permissions/permissions";
import type {
  AdminDataRow,
  AdminListLoadFn,
} from "../../hooks/shared/useAdminDataList.hook";

/** Shared shape returned by admin list-page hooks. */
export type AdminListPageModel = {
  title: string;
  permission: PermissionKey | PermissionKey[];
  load: AdminListLoadFn;
  actions?: (row: AdminDataRow, reload: () => void) => ReactNode;
  columnKeys?: string[];
  fetchDetail?: (row: AdminDataRow) => Promise<Record<string, unknown>>;
  /** Clicking a row, or "View", opens that record's own page. */
  onRowClick?: (row: AdminDataRow) => void;
  exportActions?: TableExportAction[];
  /** Row checkboxes with a bulk-action bar. */
  selectable?: boolean;
  bulkActions?: (selectedIds: string[], deselectAll: () => void) => ReactNode;
};
