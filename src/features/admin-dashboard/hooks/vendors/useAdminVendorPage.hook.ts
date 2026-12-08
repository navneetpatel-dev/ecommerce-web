"use client";

import { useParams } from "next/navigation";
import { useVendorById } from "@/features/vendors";
import {
  useResendUserInvite,
  useRevokeUserInvite,
} from "../../api/users/users.queries";

/** The store page's data: the store, plus the owner's invite actions. */
export function useAdminVendorPage() {
  const vendorId = useParams<{ id: string }>().id;
  const query = useVendorById(vendorId);
  const ownerId = query.data?.owner?.id ?? "";
  const resend = useResendUserInvite(ownerId);
  const revoke = useRevokeUserInvite(ownerId);
  return {
    vendor: query.data,
    isLoading: query.isPending,
    isError: query.isError,
    loadError: query.error,
    refetch: query.refetch,
    inviting: {
      resending: resend.isPending,
      revoking: revoke.isPending,
      onResend: () => resend.mutate(),
      onRevoke: () => revoke.mutate(),
    },
  };
}
