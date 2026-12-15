"use client";

import { useCallback, useRef, useState } from "react";
import { useExportJob } from "@/shared/hooks/exports/useExportJob.hook";
import { LABELS, formatExportProcessing } from "@/shared/constants/labels";
import { USE_DIRECT_REPORT_EXPORTS } from "@/shared/config/appConfig";
import {
  reportsEngineApi,
  type ReportFiltersInput,
} from "../../api/table/reportsEngine.api";
import {
  defaultRange,
  type ExportFileFormat,
} from "../table/useReportHubHelpers/index";
import { deriveExportControlsState } from "../../utils/export/exportControlsState";
import { getReportExportErrorMessage } from "../../utils/export/reportExportErrorMessage";

const directDownloads = {
  xlsx: reportsEngineApi.exportExcel,
  csv: reportsEngineApi.exportCsv,
  pdf: reportsEngineApi.exportPdf,
};

export function useReportExport(
  reportType: string,
  buildFilters: () => ReportFiltersInput,
) {
  const [pendingFormat, setPendingFormat] = useState<ExportFileFormat | null>(
    null,
  );
  const [directError, setDirectError] = useState<string | null>(null);
  const directDownloadInProgress = useRef(false);
  const job = useExportJob("report", reportType);

  const runExport = useCallback(
    async (format: ExportFileFormat) => {
      if (!reportType || directDownloadInProgress.current) return;
      setPendingFormat(format);
      if (!USE_DIRECT_REPORT_EXPORTS) {
        await job.start(reportType, format, buildFilters());
        return;
      }

      directDownloadInProgress.current = true;
      setDirectError(null);
      try {
        await directDownloads[format](reportType, buildFilters());
      } catch (err) {
        setDirectError(
          getReportExportErrorMessage(err, LABELS.exportStartFailed),
        );
      } finally {
        directDownloadInProgress.current = false;
        setPendingFormat(null);
      }
    },
    [buildFilters, job, reportType],
  );

  const exportingFormat =
    USE_DIRECT_REPORT_EXPORTS || job.inProgress ? pendingFormat : null;
  const controls = deriveExportControlsState(exportingFormat);
  const queuedMessage =
    job.status === "PROCESSING"
      ? formatExportProcessing(job.progressPercent)
      : job.status === "QUEUED"
        ? LABELS.exportQueued
        : null;
  const message = USE_DIRECT_REPORT_EXPORTS
    ? exportingFormat
      ? LABELS.reportExportPreparing
      : null
    : queuedMessage;

  const clearMessages = () => {
    setDirectError(null);
    job.reset();
  };

  return {
    exporting: controls.controlsDisabled,
    ...controls,
    message,
    error: USE_DIRECT_REPORT_EXPORTS ? directError : job.errorMessage,
    exportExcel: () => void runExport("xlsx"),
    exportCsv: () => void runExport("csv"),
    exportPdf: () => void runExport("pdf"),
    clearMessages,
  };
}

export { defaultRange };
