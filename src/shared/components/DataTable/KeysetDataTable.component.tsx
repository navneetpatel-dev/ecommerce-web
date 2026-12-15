"use client";

import type { ReactNode } from "react";
import { DataTable, type DataTableColumn } from "@/shared/components/DataTable";
import { InfiniteLoadMore } from "@/shared/components/DataTable/InfiniteLoadMore.component";
import { keysetDataTableStyles } from "../../styles/data-table/dataTableComponents.styles";

type Props<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowId: (row: T, index: number) => string;
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  onRefresh?: () => void;
  onRowClick?: (row: T) => void;
  title?: ReactNode;
  mobileFilters?: ReactNode;
  toolbar?: ReactNode;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
  rowDetails?: boolean;
  exportFilename?: string;
};

export function KeysetDataTable<T>({
  columns,
  rows,
  getRowId,
  loading,
  error,
  emptyMessage,
  onRefresh,
  onRowClick,
  title,
  toolbar,
  mobileFilters,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  rowDetails = false,
  exportFilename,
}: Props<T>) {
  return (
    <div className={keysetDataTableStyles.container}>
      <DataTable
        title={title}
        toolbar={toolbar}
        mobileFilters={mobileFilters}
        columns={columns}
        rows={rows}
        getRowId={getRowId}
        loading={loading}
        error={error}
        emptyMessage={emptyMessage}
        onRefresh={onRefresh}
        rowDetails={rowDetails}
        onRowClick={onRowClick}
        enableExport={
          Boolean(exportFilename) && !loading && !error && rows.length > 0
        }
        exportFilename={exportFilename}
        exportScope="loaded"
      />
      <InfiniteLoadMore
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        onLoadMore={onLoadMore}
      />
    </div>
  );
}
