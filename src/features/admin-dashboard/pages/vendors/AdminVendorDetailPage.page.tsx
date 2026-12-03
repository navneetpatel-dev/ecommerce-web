"use client";
import { AdminVendorWorkspaceLinks } from "../../components/vendors/AdminVendorWorkspaceLinks.component";
import { creationOnboardingStatus } from "../../utils/creationOnboardingStatus";
import { creationDeliveryStatus } from "../../utils/creationDeliveryStatus";

import { RecordDetailRelations } from "@/shared/components/dialogs/RecordDetailRelations.component";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { DetailQuerySkeleton } from "@/shared/components/Skeletons/DetailQuerySkeleton.component";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { Button } from "@/shared/components/ui/button";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { VENDOR_STATUS } from "@/shared/constants/statuses";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import {
  useResendUserInvite,
  useRevokeUserInvite,
} from "../../api/users/users.queries";
import { useAdminVendorDetail } from "../../hooks/vendors/useAdminVendorDetail.hook";
import { adminPagesStyles } from "../shared/adminPages.styles";
import { AdminVendorDetailActions } from "../../components/vendors/AdminVendorDetailActions.component";
import { VendorDetailEditForm } from "../../components/vendors/VendorDetailEditForm.component";
import { SuspendedSellerOrders } from "../../components/vendors/SuspendedSellerOrders/SuspendedSellerOrders.component";

export function AdminVendorDetailPage() {
  return (
    <RequirePermission
      permission={[PERMISSIONS.VENDOR_MANAGE, PERMISSIONS.VENDOR_APPROVE]}
    >
      <AdminVendorDetailContent />
    </RequirePermission>
  );
}

function AdminVendorDetailContent() {
  const params = useParams<{ id: string }>();
  const vendorId = params.id;
  const {
    vendor,
    isLoading,
    isError,
    loadError,
    form,
    patchForm,
    save,
    saving,
    message,
    error,
    refetch,
  } = useAdminVendorDetail(vendorId);
  const resendOwnerInvite = useResendUserInvite(vendor?.owner?.id ?? "");
  const revokeOwnerInvite = useRevokeUserInvite(vendor?.owner?.id ?? "");

  if (isLoading)
    return <DetailQuerySkeleton className={adminPagesStyles.skeletonPy4} />;

  if (isError || !vendor || !form) {
    return (
      <div className={adminPagesStyles.borderBoxEmpty}>
        <QueryErrorAlert
          error={loadError}
          fallback={adminEntityDetailLabels.vendorCouldNotLoadDetail}
          onRetry={refetch}
        />
      </div>
    );
  }

  const statusBadgeElement = vendor.status ? (
    <StatusBadge status={vendor.status} />
  ) : null;
  const formLeadingMessage = message ?? error;

  const handleSave = () => {
    void save();
  };
  const handleResendOwnerInvite = () => {
    resendOwnerInvite.mutate();
  };
  const handleRevokeOwnerInvite = () => {
    revokeOwnerInvite.mutate();
  };
  const { canResend: canResendOwnerInvite, canRevoke: canRevokeOwnerInvite } =
    creationOnboardingStatus(vendor.owner);

  return (
    <div className={adminPagesStyles.pageRoot}>
      <Link href="/admin/vendors" className={adminPagesStyles.backLink}>
        <ArrowLeft size={14} aria-hidden />
        {adminEntityDetailLabels.backToVendors}
      </Link>

      <div className={adminPagesStyles.borderBottomRow}>
        <div className={adminPagesStyles.headerInfo}>
          <h1 className={adminPagesStyles.pageHeadingXl}>
            {vendor.businessName}
          </h1>
          <p className={adminPagesStyles.hint}>{vendor.slug}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {statusBadgeElement}
          <AdminVendorDetailActions
            vendorId={vendor.id}
            vendorName={vendor.businessName}
            status={vendor.status ?? ""}
            onRefresh={refetch}
          />
        </div>
      </div>

      {vendor.status === VENDOR_STATUS.SUSPENDED ? (
        <SuspendedSellerOrders vendorId={vendor.id} />
      ) : null}

      <div className={adminPagesStyles.hint}>
        <span>
          Owner:{" "}
          {vendor.owner ? (
            <Link
              href={`/admin/users/${vendor.owner.id}`}
              className={adminPagesStyles.inlineLink}
            >
              {vendor.owner.name} ({vendor.owner.email})
            </Link>
          ) : (
            "Unlinked"
          )}
          {vendor.owner &&
          !vendor.owner.hasPassword &&
          !vendor.owner.hasGoogleAccount
            ? " — Pending password setup"
            : vendor.owner && !vendor.owner.emailVerified
              ? " — Email not verified"
              : ""}
        </span>
        {" · "}
        <span>
          Created by:{" "}
          {vendor.createdByUser
            ? `${vendor.createdByUser.name} (${vendor.createdByUser.email})`
            : "Self-registered"}
        </span>
        <span>
          {" · "}Onboarding email:{" "}
          {creationDeliveryStatus(vendor.owner?.lastInvite)}
        </span>
        {canResendOwnerInvite ? (
          <>
            {" · "}
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={resendOwnerInvite.isPending}
              onClick={handleResendOwnerInvite}
            >
              {vendor.owner?.hasPassword === false
                ? "Resend Owner Invite"
                : "Resend Owner Verification"}
            </Button>
          </>
        ) : null}
        {canRevokeOwnerInvite ? (
          <>
            {" · "}
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={revokeOwnerInvite.isPending}
              onClick={handleRevokeOwnerInvite}
            >
              Revoke Owner Invite
            </Button>
          </>
        ) : null}
      </div>

      <AdminVendorWorkspaceLinks vendorId={vendor.id} />
      <RecordDetailRelations
        record={vendor as unknown as Record<string, unknown>}
      />
      <VendorDetailEditForm
        form={form}
        patchForm={patchForm}
        saving={saving}
        formLeadingMessage={formLeadingMessage}
        onSave={handleSave}
      />
    </div>
  );
}
