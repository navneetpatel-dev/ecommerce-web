import { useCallback } from "react";
import { adminApi } from "../../api/analytics/admin.api";

export function useVendorRowActionsHandlers(
  vendorId: string,
  onReload: () => void,
) {
  const handleUnsuspend = useCallback(async () => {
    await adminApi.unsuspendVendor(vendorId);
    onReload();
  }, [vendorId, onReload]);

  const handleDelete = useCallback(
    async (reason?: string) => {
      await adminApi.deleteVendor(vendorId, reason ?? "");
      onReload();
    },
    [vendorId, onReload],
  );

  return {
    handleUnsuspend,
    handleDelete,
  };
}
