"use client";

import { DataTable, type DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import type {
  ReportColumnMeta,
  ReportRunResult,
} from "../../api/table/reportsEngine.api";
import { formatReportCell } from "../../utils/table/formatReportCell";
import {
  reportColumnHeader,
  visibleReportColumns,
} from "../../utils/table/reportColumns";
import { reportTableStyles as styles } from "../../styles/table/reportTable.styles";

import { reportDetailLayout } from "../../utils/table/reportDetailLayout";

interface ReportTableProps {
  reportLabel?: string;
  result: ReportRunResult | null;
  loading: boolean;
  error: string | null;
  onPageChange: (page: number) => void;
  onRetry?: () => void;
}

function shouldIncludeReportColumn(col: ReportColumnMeta): boolean {
  if (col.key === "id" || col.key.endsWith("Id")) return false;
  return true;
}

export function ReportTable({
  result,
  loading,
  error,
  onPageChange,
  onRetry,
  reportLabel,
}: ReportTableProps) {
  const filteredColumns = visibleReportColumns(result?.columns ?? []).filter(
    shouldIncludeReportColumn,
  );

  const columns: DataTableColumn<Record<string, unknown>>[] =
    filteredColumns.map((col: ReportColumnMeta) => ({
      id: col.key,
      header: reportColumnHeader(col),
      cell: (row: Record<string, unknown>) =>
        formatReportCell(row[col.key], col.format, col.key),
    }));

  const pagination = result
    ? {
        page: result.pagination.page,
        totalPages: result.pagination.totalPages,
        onPageChange,
        total: result.pagination.total,
        from:
          result.pagination.total > 0
            ? (result.pagination.page - 1) * result.pagination.limit + 1
            : 0,
        to: Math.min(
          result.pagination.page * result.pagination.limit,
          result.pagination.total,
        ),
      }
    : undefined;

  const metaError =
    result?.meta && typeof result.meta.error === "string"
      ? result.meta.error
      : null;
  const metaMismatch = Boolean(
    result?.meta &&
    (result.meta.balanced === false ||
      String(result.meta.status ?? "") === "MISMATCH"),
  );
  const mismatchMessage = metaError || LABELS.reconciliationMismatch;
  const mismatchNotice = metaMismatch ? (
    <p className={styles.mismatchNotice}>{mismatchMessage}</p>
  ) : null;
  const rows = result?.rows ?? [];
  const detailPresentation =
    result &&
    reportDetailLayout(result.reportType, filteredColumns, reportLabel);
  const onRefresh = error ? onRetry : undefined;

  return (
    <div className={styles.container}>
      {mismatchNotice}
      <DataTable
        detailPresentation={detailPresentation || undefined}
        ariaLabel={LABELS.reportTableAria}

        columns={columns}
        rows={rows}
        loading={loading}
        error={error}
        onRefresh={onRefresh}
        emptyMessage={result ? LABELS.reportNoRowsHint : LABELS.noResults}
        pagination={pagination}
        rowDetails
        showViewButton
        tableLayout="fixed"
      />
    </div>
  );
}
