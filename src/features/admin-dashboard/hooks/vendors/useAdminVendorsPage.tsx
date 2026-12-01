"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { useUrlTabState } from "@/shared/hooks/navigation/useUrlTabState.hook";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { adminApi } from "../../api/analytics/admin.api";
import { usePendingVendors } from "../../api/analytics/admin.queries";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { vendorsApi } from "@/features/vendors";
import { renderVendorRowActions } from "../../components/vendors/VendorRowActions.component";
import { useVendorApprovalQueue } from "./useVendorApprovalQueue.hook";
import { useAdminVendorsFiltersState } from "./useAdminVendorsFiltersState.hook";
import type { AdminDataRow } from "../shared/useAdminDataList.hook";
import type { AdminVendorsPageModel } from "../../types/vendors/adminVendorsPage.types";

export type { AdminVendorsPageModel };

export function useAdminVendorsPage(
  initialCreateOpen = false,
): AdminVendorsPageModel {
  const router = useRouter();
  const [createDialogOpen, setCreateDialogOpen] = useState(initialCreateOpen);
  const [allCount, setAllCount] = useState<number | undefined>(undefined);
  const openCreateDialog = useCallback(() => setCreateDialogOpen(true), []);
  const closeCreateDialog = useCallback(() => {
    setCreateDialogOpen(false);
    if (initialCreateOpen) router.replace("/admin/vendors");
  }, [initialCreateOpen, router]);

  const { hasPermission } = usePermissions();
  const { data: pendingVendors } = usePendingVendors();
  const { filters, debouncedSearch, debouncedState } =
    useAdminVendorsFiltersState();

  const load = useCallback(
    async ({ page, limit }: { page: number; limit: number }) => {
      const res = await adminApi.vendors({
        page,
        limit,
        search: debouncedSearch || undefined,
        status: filters.status || undefined,
        entityType: filters.entityType || undefined,
        kycVerified: filters.kycVerified || undefined,
        codEnabled: filters.codEnabled || undefined,
        payoutFrequency: filters.payoutFrequency || undefined,
        state: debouncedState || undefined,
        createdFrom: filters.createdFrom || undefined,
        createdTo: filters.createdTo || undefined,
      });
      if (
        !debouncedSearch &&
        filters.activeFilterCount === 0 &&
        typeof res.total === "number"
      ) {
        setAllCount(res.total);
      }
      return res;
    },
    [
      debouncedSearch,
      debouncedState,
      filters.status,
      filters.entityType,
      filters.kycVerified,
      filters.codEnabled,
      filters.payoutFrequency,
      filters.createdFrom,
      filters.createdTo,
      filters.activeFilterCount,
    ],
  );

  const approvalQueue = useVendorApprovalQueue();
  const pendingFilters = useResponsiveTableFilters({
    onSearchChange: approvalQueue.onSearchChange,
    onClear: approvalQueue.onClear,
  });

  const showApprovalQueue = hasPermission(PERMISSIONS.VENDOR_APPROVE);
  const pendingCount = pendingVendors?.total ?? 0;
  const defaultTab =
    filters.status === "PENDING"
      ? "pending"
      : filters.search || filters.activeFilterCount > 0
        ? "all"
        : pendingCount > 0
          ? "pending"
          : "all";

  const [activeTab, setActiveTab] = useUrlTabState(
    ["all", "pending"],
    defaultTab,
  );

  const actions = useCallback(
    (row: AdminDataRow, reload: () => void) =>
      renderVendorRowActions({ row, onReload: reload }),
    [],
  );

  const fetchDetail = useCallback(
    async (row: AdminDataRow) =>
      (await vendorsApi.getById(String(row.id))) as unknown as Record<
        string,
        unknown
      >,
    [],
  );

  return {
    createDialogOpen,
    openCreateDialog,
    closeCreateDialog,
    gatePermission: [PERMISSIONS.VENDOR_MANAGE, PERMISSIONS.VENDOR_APPROVE],
    title: LABELS.vendors,
    permission: [PERMISSIONS.VENDOR_MANAGE, PERMISSIONS.VENDOR_APPROVE],
    load,
    actions,
    fetchDetail,
    columnKeys: [
      "businessName",
      "slug",
      "gstNumber",
      "state",
      "status",
      "rejectionReason",
      "suspensionReason",
    ],
    showApprovalQueue,
    pendingCount,
    allCount,
    activeTab,
    setActiveTab,
    defaultTab,
    approvalQueue,
    pendingFilters,
    filters,
  };
}
