import { useEffect, useRef, useState } from "react";
import type { DataTableColumn } from "@/shared/components/DataTable";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import {
  downloadTable,
  type ExportFormat,
} from "@/shared/utils/data-table/downloadTable";
import {
  adminShippingApi,
  type RtoQueueShipment,
} from "../../api/shipping/shipping.api";
import type { ShippingListParams } from "./useShippingList.hook";

export function useRtoQueueExport(
  params: ShippingListParams,
  columns: DataTableColumn<RtoQueueShipment>[],
) {
  const [exporting, setExporting] = useState(false);
  const activeRequest = useRef<AbortController | null>(null);
  useEffect(() => () => activeRequest.current?.abort(), []);

  const exportRows = async (format: ExportFormat) => {
    if (activeRequest.current) return;
    const controller = new AbortController();
    activeRequest.current = controller;
    setExporting(true);
    try {
      const records: RtoQueueShipment[] = [];
      let page = 1;
      let totalPages = 1;
      do {
        const result = await adminShippingApi.rtoShipments(
          { ...params, page, limit: 100, excludePendingCount: "1" },
          controller.signal,
        );
        records.push(...result.items);
        totalPages = result.totalPages;
        page += 1;
      } while (page <= totalPages);
      downloadTable(format, columns, records, "admin-rto-queue");
    } catch (error) {
      if (!controller.signal.aborted)
        notifyError(
          getApiErrorMessage(error, "Could not export RTO shipments."),
        );
    } finally {
      activeRequest.current = null;
      if (!controller.signal.aborted) setExporting(false);
    }
  };
  return { exporting, exportRows };
}
