import {
  TableExportDropdown,
  type DataTableColumn,
} from "@/shared/components/DataTable";
import { useRtoQueueExport } from "../../../hooks/shipping/useRtoQueueExport.hook";
import type { useRtoQueuePanel } from "../../../hooks/shipping/useRtoQueuePanel.hook";
import type { RtoQueueShipment } from "../../../api/shipping/shipping.api";

export function RtoQueueExport({
  list,
  columns,
}: {
  list: ReturnType<typeof useRtoQueuePanel>["list"];
  columns: DataTableColumn<RtoQueueShipment>[];
}) {
  const { exporting, exportRows } = useRtoQueueExport(list.params, columns);
  return (
    <TableExportDropdown
      columns={columns}
      rows={list.query.data?.items ?? []}
      totalRows={list.pagination.total}
      disabled={exporting || list.invalidFilters || !list.pagination.total}
      filename="admin-rto-queue"
      exportScope="matching"
      onExport={exportRows}
    />
  );
}
