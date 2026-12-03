"use client";

import { RecordDetailDialog } from "@/shared/components/dialogs/RecordDetailDialog.component";
import type { DataTableProps } from "../../types/data-table/types";
import type { useRowDetailFetcher } from "./hooks/useRowDetailFetcher.hook";

import type { RecordDetailPresentation } from "@/shared/utils/formatting/recordDetailLayouts";

interface DataTableDetailDialogProps<T> {
  enabled: boolean;
  detail: ReturnType<typeof useRowDetailFetcher<T>>;
  approvedFields?: readonly string[];
  detailPresentation?: RecordDetailPresentation;
  fieldLinks?: DataTableProps<T>["detailFieldLinks"];
}

/** The record opened from a row. */
export function DataTableDetailDialog<T>({
  enabled,
  detail,
  fieldLinks,
  approvedFields,
  detailPresentation,
}: DataTableDetailDialogProps<T>) {
  if (!enabled) return null;
  const handleOpenChange = (open: boolean) => {
    if (!open) detail.close();
  };
  return (
    <RecordDetailDialog
      detailPresentation={detailPresentation}
      open={detail.detailRow != null}
      onOpenChange={handleOpenChange}
      onRetry={detail.retry}
      approvedFields={approvedFields}
      record={detail.detailRecord}
      loading={detail.isLoading}
      error={detail.error}
      fieldLinks={fieldLinks}
    />
  );
}
