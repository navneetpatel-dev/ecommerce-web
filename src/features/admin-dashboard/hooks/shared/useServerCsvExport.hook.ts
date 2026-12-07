"use client";

import { useState } from "react";
import { downloadFile } from "@/shared/api/client/downloadFile";
import { buildSearchParams } from "@/shared/api/client/pagination";
import type { TableExportAction } from "@/shared/types/data-table/types";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

const copy = adminControlsLabels.listExport;

/**
 * One "Export all matching (CSV)" action for a list: the server sends every row the current filters match,
 * not just the page on screen. `pathFor` turns the filters into the download's address.
 */
export function useServerCsvExport(
  pathFor: (query: string) => string,
  filters: Record<string, string | undefined>,
  fileName: string,
): TableExportAction[] {
  const [exporting, setExporting] = useState(false);
  const run = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      await downloadFile(
        pathFor(buildSearchParams(filters).toString()),
        fileName,
      );
      notifySuccess(copy.started);
    } catch (error) {
      notifyError(getApiErrorMessage(error, copy.failed));
    } finally {
      setExporting(false);
    }
  };
  return [
    {
      id: `export-all-${fileName}`,
      label: copy.label,
      format: "csv",
      loading: exporting,
      onClick: run,
    },
  ];
}
