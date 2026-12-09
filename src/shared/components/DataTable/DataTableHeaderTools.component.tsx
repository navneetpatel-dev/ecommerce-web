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
  visibleColumnIds: string[];
  sortedRows: T[];
  sortStates: ColumnSortState[];
  onMobileSort?: (sort: ColumnSortState | null) => void;
  selectedIds: string[];
  getRowId?: (row: T, index: number) => string;
  exportFilename?: string;
  title?: ReactNode;
  handleDensityChange: (density: TableDensity) => void;
  handleVisibleColumnIdsChange: (ids: string[]) => void;
  handleResetColumnVisibility: () => void;
  handleColumnOrderChange: (ids: string[]) => void;
}

/** Keeps primary controls visible and groups table utilities on phones. */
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
  visibleColumnIds,
  sortedRows,
  sortStates,
  onMobileSort,
  selectedIds,
  getRowId,
  exportFilename,
  title,
  handleDensityChange,
  handleVisibleColumnIdsChange,
  handleResetColumnVisibility,
  handleColumnOrderChange,
}: DataTableHeaderToolsProps<T>) {
  const isPhone = useMediaQuery("(width < 40rem)");
  const compact =
    isPhone &&
    Boolean(
      mobileFilters ||
      secondaryToolbar ||
      enableColumnVisibility ||
      enableExport,
    );
  const sort = onMobileSort && (
    <DataTableMobileSort
      columns={orderedColumns}
      compact={compact}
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
      columns={orderedColumns}
      rows={sortedRows}
      selectedIds={selectedIds}
      getRowId={getRowId}
      exportActions={exportActions}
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
      <>
        {toolbar}
        <div data-compact-table-toolbar="" className={styles.mobileToolbar}>
          {mobileFilters}
          {sort}
          <DataTableMoreTools>
            {columns}
            {tableExport}
            {secondaryToolbar}
            {actions}
          </DataTableMoreTools>
        </div>
      </>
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
