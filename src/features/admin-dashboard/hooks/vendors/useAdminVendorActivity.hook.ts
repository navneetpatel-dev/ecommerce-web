"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { ExportJobListItem } from "@/shared/types/exports.types";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";

export interface SellerNotice {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  ctaUrl: string | null;
  ctaLabel: string | null;
}

const reportError = (error: unknown) =>
  notifyError(
    getApiErrorMessage(error, "Could not update the seller’s activity."),
  );

export function useAdminVendorActivity(vendorId: string) {
  const { hasPermission } = usePermissions();
  const canReadExports = hasPermission(PERMISSIONS.COMMISSION_VIEW);
  const exportPath = API.exports.adminVendor(vendorId);
  const noticePath = API.notifications.inAppVendor(vendorId);
  const exportsQuery = useQuery({
    queryKey: ["seller-exports", vendorId],
    enabled: canReadExports,
    queryFn: () => apiClient.get<ExportJobListItem[]>(exportPath),
    refetchInterval: (query) =>
      query.state.data?.some(
        (job) => job.status === "QUEUED" || job.status === "PROCESSING",
      )
        ? 2500
        : false,
  });
  const notices = useQuery({
    queryKey: ["seller-notices", vendorId],
    queryFn: () =>
      apiClient.get<{ items: SellerNotice[]; unreadCount: number }>(noticePath),
  });

  const action = (request: Promise<unknown>, refresh: () => unknown) => {
    void request.then(refresh).catch(reportError);
  };
  const download = async (jobId: string) => {
    try {
      const { url } = await apiClient.get<{ url: string }>(
        `${exportPath}/${encodeURIComponent(jobId)}/download`,
      );
      const link = document.createElement("a");
      link.href = url;
      link.rel = "noopener noreferrer";
      link.click();
      action(
        apiClient.post(`${exportPath}/${encodeURIComponent(jobId)}/ack`, {}),
        exportsQuery.refetch,
      );
    } catch (error) {
      reportError(error);
    }
  };

  return {
    canReadExports,
    jobs: (exportsQuery.data ?? [])
      .filter((job) => !job.acknowledgedAt)
      .map((job) => ({
        ...job,
        label: job.filename ?? job.exportType,
        jobId: job.id,
      })),
    exportError: exportsQuery.isError,
    noticeError: notices.isError,
    notices: notices.data?.items ?? [],
    unread: notices.data?.unreadCount ?? 0,
    download,
    cancel: (jobId: string) =>
      action(
        apiClient.delete(`${exportPath}/${encodeURIComponent(jobId)}`),
        exportsQuery.refetch,
      ),
    acknowledge: (jobId: string) =>
      action(
        apiClient.post(`${exportPath}/${encodeURIComponent(jobId)}/ack`, {}),
        exportsQuery.refetch,
      ),
    markRead: (id: string) =>
      action(
        apiClient.patch(`${noticePath}/${encodeURIComponent(id)}/read`, {}),
        notices.refetch,
      ),
    markAllRead: () =>
      action(apiClient.post(`${noticePath}/read-all`, {}), notices.refetch),
  };
}
