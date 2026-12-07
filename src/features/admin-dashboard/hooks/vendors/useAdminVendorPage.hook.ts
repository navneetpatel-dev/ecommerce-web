"use client";

import { useParams } from "next/navigation";
import {
  useResendUserInvite,
  useRevokeUserInvite,
} from "../../api/users/users.queries";
import { useAdminVendorDetail } from "./useAdminVendorDetail.hook";

/** The store page's data: the store and its edit form, plus the owner's invite actions. */
export function useAdminVendorPage() {
  const vendorId = useParams<{ id: string }>().id;
  const detail = useAdminVendorDetail(vendorId);
  const resend = useResendUserInvite(detail.vendor?.owner?.id ?? "");
  const revoke = useRevokeUserInvite(detail.vendor?.owner?.id ?? "");
  return {
    vendor: detail.vendor,
    form: detail.form,
    isLoading: detail.isLoading,
    isError: detail.isError,
    loadError: detail.loadError,
    refetch: detail.refetch,
    patchForm: detail.patchForm,
    save: () => void detail.save(),
    saving: detail.saving,
    leadingMessage: detail.message ?? detail.error,
    inviting: {
      resending: resend.isPending,
      revoking: revoke.isPending,
      onResend: () => resend.mutate(),
      onRevoke: () => revoke.mutate(),
    },
  };
}
