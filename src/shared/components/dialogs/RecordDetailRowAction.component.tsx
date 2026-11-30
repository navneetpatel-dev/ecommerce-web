"use client";
import { Eye } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";
import { useRecordDetailAction } from "@/shared/hooks/dialogs/useRecordDetailAction.hook";
import { RecordDetailDialog } from "./RecordDetailDialog.component";

interface RecordDetailRowActionProps {
  record: object;
  fetchRecord?: (record: object) => Promise<Record<string, unknown>>;
}
export function RecordDetailRowAction({
  record,
  fetchRecord,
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
        open={view.detail.detailRow != null}
        onOpenChange={view.handleOpenChange}
        record={view.detail.detailRecord}
        loading={view.detail.isLoading}
        error={view.detail.error}
      />
    </>
  );
}
export function RecordDetailMenu({ record }: { record?: object }) {
  if (!record) return null;
  return (
    <TableRowActions>
      <RecordDetailRowAction record={record} />
    </TableRowActions>
  );
}
