"use client";
import type { ReactNode } from "react";
import { Eye } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";
import { useRecordDetailAction } from "@/shared/hooks/dialogs/useRecordDetailAction.hook";
import { RecordDetailDialog } from "./RecordDetailDialog.component";

import type { RecordDetailPresentation } from "@/shared/utils/formatting/recordDetailLayouts";

interface RecordDetailRowActionProps {
  productAudience?: "admin" | "vendor";
  detailFooter?: ReactNode;
  detailPresentation?: RecordDetailPresentation;
  record: object;
  fetchRecord?: (record: object) => Promise<Record<string, unknown>>;
}
export function RecordDetailRowAction({
  record,
  fetchRecord,
  productAudience,
  detailPresentation,
  detailFooter,
}: RecordDetailRowActionProps) {
  const view = useRecordDetailAction(record, fetchRecord);
  return (
    <>
      <RowActionButton
        kind="view"
        icon={Eye}
        label="View details"
        onClick={view.handleOpen}
      />
      <RecordDetailDialog
        detailPresentation={detailPresentation}
        detailFooter={detailFooter}
        open={view.detail.detailRow != null}
        onOpenChange={view.handleOpenChange}
        record={view.detail.detailRecord}
        loading={view.detail.isLoading}
        error={view.detail.error}
        onRetry={view.detail.retry}
        productAudience={productAudience}
      />
    </>
  );
}
export function RecordDetailMenu({
  record,
  detailPresentation,
  inline,
}: Pick<RecordDetailRowActionProps, "detailPresentation"> & {
  record?: object;
  inline?: boolean;
}) {
  if (!record) return null;
  return (
    <TableRowActions inline={inline}>
      <RecordDetailRowAction
        record={record}
        detailPresentation={detailPresentation}
      />
    </TableRowActions>
  );
}
