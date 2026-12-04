"use client";

import type {
  AdminAnalyticsFilters,
  AnalyticsPortal,
} from "@/shared/api/types";
import { ReportExportMenu, ReportExportStatus } from "@/features/reports";
import { useAdminAnalyticsExportBar } from "../../hooks/analytics/useAdminAnalyticsExportBar.hook";
import { adminAnalyticsExportBarStyles as styles } from "../../styles/analytics/adminAnalyticsExportBar.styles";

interface AdminAnalyticsExportBarProps {
  range?: { from?: string; to?: string };
  filters?: AdminAnalyticsFilters;
  disabled?: boolean;
  portal?: AnalyticsPortal;
}

export function AdminAnalyticsExportBar({
  range,
  filters,
  disabled = false,
  portal = "platform",
}: AdminAnalyticsExportBarProps) {
  const {
    exportingFormat,
    error,
    message,
    controlsDisabled,
    handleExportExcel,
    handleExportCsv,
    handleExportPdf,
  } = useAdminAnalyticsExportBar({ range, filters, portal });

  return (
    <div className={styles.container}>
      <ReportExportMenu
        disabled={disabled}
        controlsDisabled={controlsDisabled}
        onExcel={handleExportExcel}
        onCsv={handleExportCsv}
        onPdf={handleExportPdf}
      />
      <ReportExportStatus
        className={styles.status}
        exportingFormat={exportingFormat}
        error={error}
        message={message}
        controlsDisabled={controlsDisabled}
      />
    </div>
  );
}
