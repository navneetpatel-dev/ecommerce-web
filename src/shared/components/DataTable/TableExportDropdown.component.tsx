"use client";

import { useState } from "react";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import { mobileTableUtilityStyles as mobileStyles } from "../../styles/data-table/dataTableComponents.styles";
import { Button } from "@/shared/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import type {
  DataTableColumn,
  TableExportAction,
} from "../../types/data-table/types";
import {
  downloadTable,
  type ExportFormat,
} from "../../utils/data-table/downloadTable";

export type { ExportFormat } from "../../utils/data-table/downloadTable";

const exportScopeLabels = {
  page: "Export current page",
  loaded: "Export loaded rows",
  matching: "Export all matching",
};

export interface TableExportDropdownProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  totalRows?: number;
  disabled?: boolean;
  selectedIds?: string[];
  getRowId?: (row: T, index: number) => string;
  filename?: string;
  className?: string;
  exportActions?: TableExportAction[];
  exportScope?: keyof typeof exportScopeLabels;
  onExport?: (format: ExportFormat, rowsToExport: T[]) => void;
}

export function TableExportDropdown<T>({
  columns,
  rows,
  totalRows,
  disabled = false,
  selectedIds,
  getRowId,
  filename = "table-export",
  className,
  exportActions = [],
  exportScope = "page",
  onExport,
}: TableExportDropdownProps<T>) {
  const [open, setOpen] = useState(false);

  const exportableColumns = columns.filter(
    (col) =>
      col.id !== "actions" && !col.excludeFromExport && Boolean(col.header),
  );

  const getRowIdentifier = (row: T, index: number): string => {
    return (
      getRowId?.(row, index) ?? String((row as { id?: unknown }).id ?? index)
    );
  };

  const selectedRows =
    selectedIds && selectedIds.length > 0
      ? rows.filter((row, idx) =>
          selectedIds.includes(getRowIdentifier(row, idx)),
        )
      : [];

  const handleExport = (format: ExportFormat, useSelectedOnly: boolean) => {
    const targetRows =
      useSelectedOnly && selectedRows.length > 0 ? selectedRows : rows;

    if (onExport) {
      onExport(format, targetRows);
      setOpen(false);
      return;
    }

    downloadTable(format, exportableColumns, targetRows, filename);

    setOpen(false);
  };

  const hasSelection = selectedRows.length > 0;
  const exportRowsLabel = exportScopeLabels[exportScope];
  const exportRowCount = exportScope === "matching" ? totalRows : rows.length;
  const exportCountLabel =
    exportRowCount === undefined ? "" : ` (${exportRowCount})`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className={
            className ??
            "h-9 w-9 p-0 max-sm:h-11 max-sm:w-auto max-sm:px-2.5 sm:w-auto sm:px-3 gap-1.5 text-body-sm font-medium"
          }
          disabled={disabled}
          aria-label="Export table data"
        >
          <Download className="size-4 text-ink-muted" aria-hidden />
          <span>Export</span>
          {hasSelection ? (
            <span className="flex size-5 items-center justify-center rounded-full bg-brand/10 text-caption font-semibold text-brand">
              {selectedRows.length}
            </span>
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={6}
        className={cn(
          "w-56 p-2 space-y-1.5 z-50 bg-surface-raised border-line shadow-elevation-2",
          mobileStyles.exportPanel,
        )}
      >
        <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
          {hasSelection
            ? `Export Selected (${selectedRows.length})`
            : `${exportRowsLabel}${exportCountLabel}`}
        </p>

        <button
          type="button"
          onClick={() => handleExport("excel", hasSelection)}
          className={cn(
            "flex w-full items-center gap-2.5 rounded px-2 py-1.5 text-body-sm text-ink hover:bg-surface-muted transition-colors text-left",
            mobileStyles.exportChoice,
          )}
        >
          <FileSpreadsheet className="size-4 text-success" aria-hidden />
          <span>Excel</span>
        </button>

        <button
          type="button"
          onClick={() => handleExport("pdf", hasSelection)}
          className={cn(
            "flex w-full items-center gap-2.5 rounded px-2 py-1.5 text-body-sm text-ink hover:bg-surface-muted transition-colors text-left",
            mobileStyles.exportChoice,
          )}
        >
          <FileText className="size-4 text-danger" aria-hidden />
          <span>PDF</span>
        </button>

        {hasSelection ? (
          <>
            <div className="my-1 border-t border-line" />
            <button
              type="button"
              onClick={() => handleExport("excel", false)}
              className={cn(
                "flex w-full items-center justify-between rounded px-2 py-1.5 text-caption text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors text-left",
                mobileStyles.exportChoice,
              )}
            >
              <span>{exportRowsLabel} instead</span>
              <span className="font-mono text-[10px]">{exportCountLabel}</span>
            </button>
          </>
        ) : null}

        {exportActions.length > 0 ? (
          <div className="my-1 border-t border-line" />
        ) : null}
        {exportActions.map((action) => (
          <Button
            key={action.id}
            type="button"
            variant="ghost"
            disabled={action.disabled}
            loading={action.loading}
            onClick={action.onClick}
            className={cn("w-full justify-start", mobileStyles.exportChoice)}
          >
            {action.label}
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  );
}
