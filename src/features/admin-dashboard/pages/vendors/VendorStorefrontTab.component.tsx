"use client";

import Link from "next/link";
import { RecordDetailRelations } from "@/shared/components/dialogs/RecordDetailRelations.component";
import { Button } from "@/shared/components/ui/button";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { VENDOR_STATUS } from "@/shared/constants/statuses";
import type { VendorDetail } from "@/shared/api/types";
import { VendorAnonymizeAction } from "../../components/vendors/VendorAnonymizeAction.component";
import { VendorDetailEditForm } from "../../components/vendors/VendorDetailEditForm.component";
import { AdminVendorWorkspaceLinks } from "../../components/vendors/AdminVendorWorkspaceLinks.component";
import { SuspendedSellerOrders } from "../../components/vendors/SuspendedSellerOrders/SuspendedSellerOrders.component";
import { creationDeliveryStatus } from "../../utils/creationDeliveryStatus";
import { creationOnboardingStatus } from "../../utils/creationOnboardingStatus";
import type { VendorEditForm } from "../../hooks/vendors/useAdminVendorDetail.hook";
import { adminPagesStyles } from "../shared/adminPages.styles";

const copy = adminControlsLabels.vendor;

interface VendorStorefrontTabProps {
  vendor: VendorDetail;
  form: VendorEditForm;
  patchForm: (patch: Partial<VendorEditForm>) => void;
  save: () => void;
  saving: boolean;
  leadingMessage: string | null;
  inviting: {
    resending: boolean;
    revoking: boolean;
    onResend: () => void;
    onRevoke: () => void;
  };
  onChanged: () => void;
}

/** The store's profile: who owns it, its workspace links and the editable settings. */
export function VendorStorefrontTab({
  vendor,
  form,
  patchForm,
  save,
  saving,
  leadingMessage,
  inviting,
  onChanged,
}: VendorStorefrontTabProps) {
  const { canResend, canRevoke } = creationOnboardingStatus(vendor.owner);
  const owner = vendor.owner;
  return (
    <div className={adminPagesStyles.stack5}>
      {vendor.status === VENDOR_STATUS.SUSPENDED ? (
        <SuspendedSellerOrders vendorId={vendor.id} />
      ) : null}
      <div className={adminPagesStyles.hint}>
        <span>
          {copy.ownerLabel}:{" "}
          {owner ? (
            <Link
              href={`/admin/users/${owner.id}`}
              className={adminPagesStyles.inlineLink}
            >
              {owner.name} ({owner.email})
            </Link>
          ) : (
            copy.unlinked
          )}
          {owner && !owner.hasPassword && !owner.hasGoogleAccount
            ? ` — ${copy.pendingSetup}`
            : owner && !owner.emailVerified
              ? ` — ${copy.emailNotVerified}`
              : ""}
        </span>
        {" · "}
        <span>
          {copy.createdBy}{" "}
          {vendor.createdByUser
            ? `${vendor.createdByUser.name} (${vendor.createdByUser.email})`
            : copy.selfRegistered}
        </span>
        <span>
          {" · "}
          {copy.onboardingEmail} {creationDeliveryStatus(owner?.lastInvite)}
        </span>
        {canResend ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={inviting.resending}
            onClick={inviting.onResend}
          >
            {owner?.hasPassword === false
              ? copy.inviteResendOwner
              : copy.inviteResendOwnerVerification}
          </Button>
        ) : null}
        {canRevoke ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={inviting.revoking}
            onClick={inviting.onRevoke}
          >
            {copy.inviteRevokeOwner}
          </Button>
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
        formLeadingMessage={leadingMessage}
        onSave={save}
      />
      {vendor.anonymizedAt ? null : (
        <VendorAnonymizeAction
          vendorId={vendor.id}
          name={vendor.businessName}
          onChanged={onChanged}
        />
      )}
    </div>
  );
}
