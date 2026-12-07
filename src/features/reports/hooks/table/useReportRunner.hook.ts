"use client";

import { useState } from "react";
import { useWorkspaceFilterDrawer } from "@/shared/hooks/filters/useWorkspaceFilterDrawer.hook";
import { formatWorkspaceDateRange } from "@/shared/utils/formatting/workspaceDateRange";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import {
  reportsEngineApi,
  type ReportFiltersInput,
  type ReportRunResult,
} from "../../api/table/reportsEngine.api";

interface LoadedReport {
  result: ReportRunResult;
  dateLabel?: string;
}

interface ReportRunnerInput {
  reportType: string | null | undefined;
  dateError: string;
  currentOnly: boolean;
  blocked: boolean;
  buildFilters: () => ReportFiltersInput;
  onStart: () => void;
}

/** Runs the chosen report a page at a time and keeps what came back (rows, date label, error, page). */
export function useReportRunner({
  reportType,
  dateError,
  currentOnly,
  blocked,
  buildFilters,
  onStart,
}: ReportRunnerInput) {
  const [page, setPage] = useState(1);
  const [loadedReport, setLoadedReport] = useState<LoadedReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const drawer = useWorkspaceFilterDrawer();
  const result = loadedReport?.result ?? null;

  /**
   * Pagination and clearing filters leave the panel in its current position.
   * A fresh load collapses the panel when rows came back and keeps it open on
   * empty results or errors so the user can adjust filters straight away.
   */
  const load = (
    nextPage = page,
    syncPanel = true,
    filters: ReportFiltersInput = buildFilters(),
  ) => {
    if (!reportType || dateError || loading || blocked) return;
    setLoading(true);
    setError(null);
    onStart();
    reportsEngineApi
      .run(reportType, {
        ...filters,
        page: nextPage,
        limit: 50,
      })
      .then((data) => {
        setLoadedReport({
          result: data,
          dateLabel: currentOnly
            ? undefined
            : formatWorkspaceDateRange(filters.from, filters.to),
        });
        setPage(nextPage);
        if (syncPanel) {
          if (data.rows.length === 0) drawer.open();
          else drawer.close();
        }
      })
      .catch((err) => {
        setError(getApiErrorMessage(err, LABELS.reportLoadError));
        if (syncPanel) drawer.open();
      })
      .finally(() => setLoading(false));
  };

  /** Forgets the loaded report (and, on a report change, goes back to page one). */
  const clear = (resetPage = false) => {
    setLoadedReport(null);
    setError(null);
    if (resetPage) setPage(1);
  };

  return {
    page,
    setPage,
    loadedReport,
    result,
    loading,
    error,
    drawer,
    load,
    clear,
  };
}
