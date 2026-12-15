"use client";

import { TableExportDropdown } from "./TableExportDropdown.component";
import type { DataTableColumn } from "@/shared/types/data-table/types";
import {
  useCustomerListExport,
  type CustomerExportPage,
} from "@/shared/hooks/exports/useCustomerListExport.hook";

interface CustomerListExportProps<T> {
  columns: DataTableColumn<T>[];
  filename: string;
  fetchPage: CustomerExportPage<T>;
  rows: T[];
  totalRows?: number;
  disabled?: boolean;
}

export function CustomerListExport<T extends { id: string }>({
  columns,
  filename,
  fetchPage,
  rows,
  totalRows,
  disabled,
}: CustomerListExportProps<T>) {
  const { allowed, exporting, onExport } = useCustomerListExport(
    columns,
    filename,
    fetchPage,
  );
  if (!allowed) return null;

  return (
    <TableExportDropdown
      columns={columns}
      filename={filename}
      rows={rows}
      totalRows={totalRows}
      disabled={disabled || exporting || !rows.length}
      exportScope="matching"
      onExport={onExport}
    />
  );
}
