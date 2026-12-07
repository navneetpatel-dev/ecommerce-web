"use client";

import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { dataTableStyles } from "../../styles/data-table/dataTable.styles";
import { DataTableBody } from "./DataTableBody.component";
import { approvedDetailFields } from "./utils.component";
import { shouldShowTableHeader } from "./dataTableHeaderVisibility";
import { DataTableDetailDialog } from "./DataTableDetailDialog.component";
import { DataTableFooter } from "./DataTableFooter.component";
import { DataTableHeader } from "./DataTableHeader.component";
import { DataTableHeaderTools } from "./DataTableHeaderTools.component";
import { useRowDetailFetcher } from "./hooks/useRowDetailFetcher.hook";
import { useTableFullscreen } from "./hooks/useTableFullscreen.hook";
import { useTableRowActivation } from "./hooks/useTableRowActivation.hook";
import { useTableSelection } from "./hooks/useTableSelection.hook";
import { useTableSorting } from "./hooks/useTableSorting.hook";
import { useTableViewPreferences } from "./hooks/useTableViewPreferences.hook";
import type { DataTableProps } from "../../types/data-table/types";

export function DataTable<T>({
  columns,
  rows,
  getRowId,
  loading = false,
  refreshing = false,
  error = null,
  emptyMessage = LABELS.noRecordsFound,
  ariaLabel,
  title,
  titleLevel = 1,
  toolbar,
  onRefresh,
  pagination,
  actions,
  actionsHeader = LABELS.actions,
  actionsClassName,
  className,
  tableLayout = "auto",
  rowDetails = true,
  showViewButton,
  fetchRowDetail,
  detailFieldLinks,
  detailFields,
  detailPresentation,
  onRowClick,
  tableId,
  enableColumnVisibility = false,
  visibleColumnIds: controlledVisibleColumnIds,
  onVisibleColumnIdsChange,
  enableDensityToggle = false,
  density: controlledDensity,
  onDensityChange,
  selectable = false,
  selectedIds: controlledSelectedIds,
  onSelectionChange,
  bulkActions,
  enableExport = false,
  exportActions,
  exportFilename,
  stickyHeader = true,
  enableKeyboardNavigation = true,
  enableSorting = false,
  sortStates: controlledSortStates,
  onSortChange,
  enableFullscreen = true,
}: DataTableProps<T>) {
  const detail = useRowDetailFetcher({ fetchRowDetail, getRowId });
  const { isFullscreen, toggleFullscreen } = useTableFullscreen();
  const view = useTableViewPreferences({
    columns,
    tableId,
    density: controlledDensity,
    onDensityChange,
    visibleColumnIds: controlledVisibleColumnIds,
    onVisibleColumnIdsChange,
  });
  const { sortStates, sortedRows, handleSortColumn } = useTableSorting({
    rows,
    enableSorting,
    sortStates: controlledSortStates,
    onSortChange,
    orderedColumns: view.orderedColumns,
  });
  const selection = useTableSelection({
    rows,
    getRowId,
    selectedIds: controlledSelectedIds,
    onSelectionChange,
  });
  const rowActivation = useTableRowActivation({
    sortedRows,
    getRowId,
    onRowClick,
    actions,
    showViewButton,
    rowDetails,
    selectable,
    enableKeyboardNavigation,
    openDetailRow: detail.openRow,
    onToggleSelectRow: selection.handleToggleSelectRow,
  });

  const resolvedAriaLabel =
    ariaLabel ?? (typeof title === "string" ? title : undefined);

  const showHeader = shouldShowTableHeader({
    title,
    onRefresh,
    toolbar,
    pagination,
    hasExtraHeaderTools:
      enableDensityToggle || enableColumnVisibility || enableExport,
  });
  const headerToolbar = (
    <DataTableHeaderTools
      {...view}
      toolbar={toolbar}
      enableDensityToggle={enableDensityToggle}
      enableColumnVisibility={enableColumnVisibility}
      enableExport={enableExport}
      sortedRows={sortedRows}
      selectedIds={selection.selectedIds}
      getRowId={getRowId}
      exportActions={exportActions}
      exportFilename={exportFilename}
      title={title}
    />
  );

  return (
    <TooltipProvider delayDuration={250}>
      <section
        data-row-focus-scope=""
        aria-busy={loading || refreshing || undefined}
        className={cn(
          dataTableStyles.section,
          isFullscreen && dataTableStyles.sectionFullscreen,
          className,
        )}
      >
        {showHeader && (
          <DataTableHeader
            title={title}
            titleLevel={titleLevel}
            toolbar={headerToolbar}
            onRefresh={onRefresh}
            from={pagination?.from}
            to={pagination?.to}
            total={pagination?.total}
            isFiltered={pagination?.isFiltered}
            isFullscreen={isFullscreen}
            onToggleFullscreen={enableFullscreen ? toggleFullscreen : undefined}
          />
        )}

        <DataTableBody
          {...view}
          {...selection}
          {...rowActivation}
          loading={loading}
          refreshing={refreshing}
          error={error}
          emptyMessage={emptyMessage}
          onRefresh={onRefresh}
          sortedRows={sortedRows}
          getRowId={getRowId}
          tableLayout={tableLayout}
          selectable={selectable}
          stickyHeader={stickyHeader}
          resolvedAriaLabel={resolvedAriaLabel}
          actions={actions}
          actionsHeader={actionsHeader}
          actionsClassName={actionsClassName}
          enableSorting={enableSorting}
          sortStates={sortStates}
          handleSortColumn={handleSortColumn}
        />

        <DataTableFooter
          pagination={pagination}
          selectable={selectable}
          selectedIds={selection.selectedIds}
          totalCount={pagination?.total ?? sortedRows.length}
          onClearSelection={selection.handleClearSelection}
          bulkActions={bulkActions}
        />

        <DataTableDetailDialog
          detailPresentation={detailPresentation}
          enabled={rowDetails}
          detail={detail}
          fieldLinks={detailFieldLinks}
          approvedFields={approvedDetailFields(columns, detailFields)}
        />
      </section>
    </TooltipProvider>
  );
}
