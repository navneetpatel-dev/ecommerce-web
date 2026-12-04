"use client";

import { useMemo, useRef, useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import {
  deriveExportControlsState,
  getReportExportErrorMessage,
  type ExportFileFormat,
} from "@/features/reports";
import type {
  AdminAnalyticsFilters,
  AnalyticsPortal,
} from "@/shared/api/types";
import { adminApi } from "../../api/analytics/admin.api";

interface UseAdminAnalyticsExportBarParams {
  range?: { from?: string; to?: string };
  filters?: AdminAnalyticsFilters;
  portal: AnalyticsPortal;
}

export function useAdminAnalyticsExportBar({
  range,
  filters,
  portal,
}: UseAdminAnalyticsExportBarParams) {
  const [exportingFormat, setExportingFormat] =
    useState<ExportFileFormat | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const runRef = useRef<Promise<void> | null>(null);
  const controls = deriveExportControlsState(exportingFormat);

  const exportFilters = useMemo<AdminAnalyticsFilters>(
    () => ({
      ...filters,
      from: filters?.from ?? range?.from,
      to: filters?.to ?? range?.to,
    }),
    [filters, range?.from, range?.to],
  );

  const run = async (format: ExportFileFormat) => {
    if (runRef.current) return;
    setExportingFormat(format);
    setMessage(LABELS.reportExportPreparing);
    setError(null);
    const task = adminApi
      .exportAnalytics(format, exportFilters, portal)
      .then(() => setMessage(null))
      .catch((err) => {
        setError(getReportExportErrorMessage(err, LABELS.couldNotLoadReport));
      })
      .finally(() => {
        runRef.current = null;
        setExportingFormat(null);
      });
    runRef.current = task;
    await task;
  };

  const handleExportExcel = () => {
    void run("xlsx");
  };

  const handleExportCsv = () => {
    void run("csv");
  };

  const handleExportPdf = () => {
    void run("pdf");
  };

  return {
    exportingFormat,
    error,
    message,
    controlsDisabled: controls.controlsDisabled,
    handleExportExcel,
    handleExportCsv,
    handleExportPdf,
  };
}
