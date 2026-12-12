"use client";

import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { adminApi } from "../../api/analytics/admin.api";
import { useVendorApproval } from "./useVendorApproval.hook";

/**
 * What the store page's header may do, and the requests behind it. Approve and reject go through the same
 * mutations as the Pending review tab, so its count and list refresh too. Each one rejects on failure, so its
 * dialog stays open and shows why.
 */
export function useAdminVendorDetailActions(
  vendorId: string,
  onRefresh: () => void,
) {
  const { hasPermission } = usePermissions();
  const { approve, reject } = useVendorApproval();

  return {
    canManage: hasPermission(PERMISSIONS.VENDOR_MANAGE),
    canApprove: hasPermission(PERMISSIONS.VENDOR_APPROVE),
    approve: async (commissionRate?: number) => {
      await approve.mutateAsync({ id: vendorId, commissionRate });
      onRefresh();
    },
    reject: async (reason?: string) => {
      await reject.mutateAsync({ id: vendorId, reason: reason ?? "" });
      onRefresh();
    },
    unsuspend: async () => {
      await adminApi.unsuspendVendor(vendorId);
      onRefresh();
    },
  };
}
