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
  mobileFilters,
  secondaryToolbar,
  onRefresh,
  pagination,
  actions,
  renderActionCell,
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
  enableMobileSelectAll,
  selectedIds: controlledSelectedIds,
  onSelectionChange,
  bulkActions,
  enableExport = false,
  exportActions,
  exportFilename,
  exportScope,
  stickyHeader = true,
  enableKeyboardNavigation = true,
  enableSorting = false,
  sortStates: controlledSortStates,
  onSortChange,
  enableFullscreen = true,
}: DataTableProps<T>) {
  const label = ariaLabel ?? (typeof title === "string" ? title : undefined);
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
  const sorting = useTableSorting({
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
    sortedRows: sorting.sortedRows,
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
  const showHeader = shouldShowTableHeader({
    title,
    onRefresh,
    toolbar: toolbar ?? mobileFilters ?? secondaryToolbar,
    pagination,
    hasExtraHeaderTools:
      enableDensityToggle || enableColumnVisibility || enableExport,
  });
  const headerToolbar = (
    <DataTableHeaderTools
      {...view}
      toolbar={toolbar}
      mobileFilters={mobileFilters}
      secondaryToolbar={secondaryToolbar}
      onRefresh={onRefresh}
      isFullscreen={isFullscreen}
      onToggleFullscreen={enableFullscreen ? toggleFullscreen : undefined}
      enableDensityToggle={enableDensityToggle}
      enableColumnVisibility={enableColumnVisibility}
      enableExport={enableExport}
      {...sorting}
      selectedIds={selection.selectedIds}
      getRowId={getRowId}
      exportActions={exportActions}
      exportFilename={exportFilename}
      exportScope={exportScope}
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
            from={pagination?.from}
            to={pagination?.to}
            total={pagination?.total}
            isFiltered={pagination?.isFiltered}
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
          {...sorting}
          getRowId={getRowId}
          tableLayout={tableLayout}
          selectable={selectable}
          enableMobileSelectAll={enableMobileSelectAll}
          stickyHeader={stickyHeader}
          resolvedAriaLabel={label}
          actions={actions}
          renderActionCell={renderActionCell}
          actionsHeader={actionsHeader}
          actionsClassName={actionsClassName}
          enableSorting={enableSorting}
        />
        <DataTableFooter
          pagination={pagination}
          selectable={selectable}
          selectedIds={selection.selectedIds}
          totalCount={pagination?.total ?? sorting.sortedRows.length}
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
