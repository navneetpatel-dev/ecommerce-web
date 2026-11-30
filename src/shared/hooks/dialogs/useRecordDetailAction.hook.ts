import { useCallback } from "react";
import { useRowDetailFetcher } from "@/shared/components/DataTable/hooks/useRowDetailFetcher.hook";

export function useRecordDetailAction(
  record: object,
  fetchRecord?: (record: object) => Promise<Record<string, unknown>>,
) {
  const detail = useRowDetailFetcher({ fetchRowDetail: fetchRecord });
  const { openRow, close } = detail;
  const handleOpen = useCallback(() => openRow(record, 0), [openRow, record]);
  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) close();
    },
    [close],
  );
  return { detail, handleOpen, handleOpenChange };
}
