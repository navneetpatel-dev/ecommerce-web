"use client";

import { useParams } from "next/navigation";
import { ROLES } from "@/shared/constants/labels";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import {
  useAdminUser,
  useResendUserInvite,
  useRevokeUserInvite,
} from "../../api/users/users.queries";

/** Everything the user detail page needs: the user, the invite actions, and whether the page is read-only for this account. */
export function useAdminUserDetail() {
  const userId = useParams<{ id: string }>().id;
  const currentUserId = useAuthStore((s) => s.currentUser?.id);
  const query = useAdminUser(userId);
  const resend = useResendUserInvite(userId);
  const revoke = useRevokeUserInvite(userId);
  const user = query.data;
  // Never one's own account, and never a Super Admin's: the API refuses both, so the page does not offer them.
  const readOnly = Boolean(
    user && (user.id === currentUserId || user.role === ROLES.SUPER_ADMIN),
  );
  return {
    query,
    user,
    readOnly,
    resending: resend.isPending,
    revoking: revoke.isPending,
    onResend: () => resend.mutate(),
    onRevoke: () => revoke.mutate(),
    onChanged: () => void query.refetch(),
  };
}
