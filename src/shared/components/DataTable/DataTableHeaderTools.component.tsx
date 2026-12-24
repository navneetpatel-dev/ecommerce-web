"use client";

import type { ReactNode } from "react";
import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import { dataTableHeaderStyles as styles } from "../../styles/data-table/dataTable.styles";
import { DataTableMoreTools } from "./DataTableMoreTools.component";
import {
  DataTableHeaderActions,
  type DataTableHeaderActionsProps,
} from "./DataTableHeaderActions.component";
import type {
  ColumnSortState,
  DataTableColumn,
  TableDensity,
  TableExportAction,
} from "../../types/data-table/types";
import { ColumnVisibilityDropdown } from "./ColumnVisibilityDropdown.component";
import { RowDensityToggle } from "./RowDensityToggle.component";
import { DataTableMobileSort } from "./DataTableMobileSort.component";
import { TableExportDropdown } from "./TableExportDropdown.component";

interface DataTableHeaderToolsProps<T> extends DataTableHeaderActionsProps {
  toolbar?: ReactNode;
  mobileFilters?: ReactNode;
  secondaryToolbar?: ReactNode;
  enableDensityToggle: boolean;
  enableColumnVisibility: boolean;
  enableExport: boolean;
  exportActions?: TableExportAction[];
  density: TableDensity;
  orderedColumns: DataTableColumn<T>[];
  exportColumns: DataTableColumn<T>[];
  visibleColumnIds: string[];
  sortedRows: T[];
  sortStates: ColumnSortState[];
  onMobileSort?: (sort: ColumnSortState | null) => void;
  selectedIds: string[];
  getRowId?: (row: T, index: number) => string;
  exportFilename?: string;
  exportScope?: "page" | "loaded";
  title?: ReactNode;
  handleDensityChange: (density: TableDensity) => void;
  handleVisibleColumnIdsChange: (ids: string[]) => void;
  handleResetColumnVisibility: () => void;
  handleColumnOrderChange: (ids: string[]) => void;
}

/** Keeps filters and sort visible, with secondary table tools grouped on card layouts. */
export function DataTableHeaderTools<T>({
  toolbar,
  mobileFilters,
  secondaryToolbar,
  onRefresh,
  isFullscreen,
  onToggleFullscreen,
  enableDensityToggle,
  enableColumnVisibility,
  enableExport,
  exportActions,
  density,
  orderedColumns,
  exportColumns,
  visibleColumnIds,
  sortedRows,
  sortStates,
  onMobileSort,
  selectedIds,
  getRowId,
  exportFilename,
  exportScope,
  title,
  handleDensityChange,
  handleVisibleColumnIdsChange,
  handleResetColumnVisibility,
  handleColumnOrderChange,
}: DataTableHeaderToolsProps<T>) {
  const isPhone = useMediaQuery("(width < 40rem)");
  const usesCards = useMediaQuery("(width < 64rem)");
  const compact =
    usesCards &&
    Boolean(
      mobileFilters ||
      secondaryToolbar ||
      enableColumnVisibility ||
      enableExport,
    );
  // With no filters beside it, sort joins "Table tools" instead of taking its own row.
  const sortWithTools = compact && !toolbar && !mobileFilters;
  const sort = onMobileSort && (
    <DataTableMobileSort
      columns={orderedColumns}
      compact={compact && isPhone && !sortWithTools}
      iconOnPhone={sortWithTools}
      sortStates={sortStates}
      onSort={onMobileSort}
    />
  );
  const columns = enableColumnVisibility && (
    <ColumnVisibilityDropdown
      columns={orderedColumns}
      visibleColumnIds={visibleColumnIds}
      onChange={handleVisibleColumnIdsChange}
      onReset={handleResetColumnVisibility}
      onReorder={handleColumnOrderChange}
    />
  );
  const tableExport = enableExport && (
    <TableExportDropdown
      columns={exportColumns}
      rows={sortedRows}
      selectedIds={selectedIds}
      getRowId={getRowId}
      exportActions={exportActions}
      exportScope={exportScope}
      filename={
        exportFilename ??
        (typeof title === "string"
          ? title.toLowerCase().replace(/\s+/g, "-")
          : undefined)
      }
    />
  );
  const actions = (
    <DataTableHeaderActions
      insideMore={compact}
      onRefresh={onRefresh}
      isFullscreen={isFullscreen}
      onToggleFullscreen={onToggleFullscreen}
    />
  );

  if (compact) {
    return (
      <div data-compact-table-toolbar="" className={styles.compactToolbar}>
        <div className={styles.compactControls}>
          {toolbar}
          {mobileFilters}
          {sortWithTools ? null : sort}
        </div>
        <div className={styles.compactTools}>
          {sortWithTools ? sort : null}
          <DataTableMoreTools>
            {columns}
            {tableExport}
            {secondaryToolbar}
            {actions}
          </DataTableMoreTools>
        </div>
      </div>
    );
  }

  return (
    <>
      {toolbar}
      {secondaryToolbar}
      {sort}
      {enableDensityToggle && (
        <RowDensityToggle density={density} onChange={handleDensityChange} />
      )}
      {columns}
      {tableExport}
      {actions}
    </>
  );
}
