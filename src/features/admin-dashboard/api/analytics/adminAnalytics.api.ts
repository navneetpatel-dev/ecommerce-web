import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { downloadReportFile } from "@/features/reports";
import { buildReportExportFilenameFallback } from "@/shared/utils/files/downloadFilename";
import type {
  AdminAnalytics,
  AdminAnalyticsFilters,
  AnalyticsPortal,
} from "@/shared/api/types";
import { buildAdminAnalyticsQuery } from "../../utils/analytics/analyticsDatePresets";

/** Platform and vendor-workspace analytics: the numbers and their file export. */
export const adminAnalyticsApi = {
  analytics: (
    filters?: AdminAnalyticsFilters,
    signal?: AbortSignal,
    portal: AnalyticsPortal = "platform",
  ) => {
    const query = buildAdminAnalyticsQuery(filters);
    const endpoint =
      portal === "vendor"
        ? API.vendors.dashboardAnalyticsWorkspace
        : API.admin.analytics;
    return apiClient.get<AdminAnalytics>(endpoint(query), { signal });
  },
  exportAnalytics: (
    format: "xlsx" | "csv" | "pdf" = "xlsx",
    filters?: AdminAnalyticsFilters,
    portal: AnalyticsPortal = "platform",
  ) => {
    const endpoint =
      portal === "vendor"
        ? API.vendors.dashboardAnalyticsExport
        : API.admin.analyticsExport;
    return downloadReportFile(
      endpoint(buildAdminAnalyticsQuery(filters, format)),
      buildReportExportFilenameFallback(
        `${portal}-analytics`,
        filters?.from ?? "",
        filters?.to ?? "",
        format,
      ),
    );
  },
};
