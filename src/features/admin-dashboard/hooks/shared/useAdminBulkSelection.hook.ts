import { useState } from "react";
import type { AdminDataRow } from "./useAdminDataList.hook";
import type { AdminListBulkActions } from "../../types/shared/adminListPage.types";

interface Options {
  rows: AdminDataRow[];
  available: boolean;
  onRefresh: () => void;
  bulkActions?: AdminListBulkActions;
}

export function useAdminBulkSelection({
  rows,
  available,
  onRefresh,
  bulkActions,
}: Options) {
  const [selection, setSelection] = useState<{
    rows: AdminDataRow[];
    ids: string[];
  }>();
  const selectedIds =
    available && selection?.rows === rows ? selection.ids : [];
  const onSelectionChange = (ids: string[]) => setSelection({ rows, ids });

  return {
    selectable: available,
    selectedIds,
    onSelectionChange,
    bulkActions: bulkActions
      ? (ids: string[], clear: () => void) =>
          bulkActions(ids, clear, rows, onRefresh)
      : undefined,
  };
}
