import { useCallback } from "react";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { useImpersonation } from "@/features/auth";

/** Starts a support session as one user, with the reason the admin wrote. */
export function useImpersonateUserButton(userId: string) {
  const { hasAnyPermission } = usePermissions();
  const { startImpersonation, starting, error } = useImpersonation();

  const isAllowed = hasAnyPermission(PERMISSIONS.USER_IMPERSONATE);

  const handleStartImpersonation = useCallback(
    (reason = "") => startImpersonation(userId, reason),
    [startImpersonation, userId],
  );

  return {
    isAllowed,
    starting,
    error,
    handleStartImpersonation,
  };
}
