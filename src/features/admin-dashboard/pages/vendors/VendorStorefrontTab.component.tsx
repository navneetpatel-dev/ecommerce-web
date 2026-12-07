"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  FileCheck2,
  IdCard,
  Mail,
  UserCheck,
  UserCog,
} from "lucide-react";
import { RecordDetailRelations } from "@/shared/components/dialogs/RecordDetailRelations.component";
import { Button } from "@/shared/components/ui/button";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { VENDOR_STATUS } from "@/shared/constants/statuses";
import { cn } from "@/shared/utils/dom/cn";
import type { VendorDetail } from "@/shared/api/types";
import { VendorAnonymizeAction } from "../../components/vendors/VendorAnonymizeAction.component";
import { VendorDetailEditForm } from "../../components/vendors/VendorDetailEditForm.component";
import { AdminVendorWorkspaceLinks } from "../../components/vendors/AdminVendorWorkspaceLinks.component";
import { SuspendedSellerOrders } from "../../components/vendors/SuspendedSellerOrders/SuspendedSellerOrders.component";
import { creationDeliveryStatus } from "../../utils/creationDeliveryStatus";
import { creationOnboardingStatus } from "../../utils/creationOnboardingStatus";
import type { VendorEditForm } from "../../hooks/vendors/useAdminVendorDetail.hook";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminUserDetailStyles as profileStyles } from "../users/adminUserDetail.styles";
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
  const ownerStatus = !owner
    ? copy.unlinked
    : !owner.hasPassword && !owner.hasGoogleAccount
      ? copy.pendingSetup
      : !owner.emailVerified
        ? copy.emailNotVerified
        : "Verified";
  const ownerVerified = Boolean(owner && owner.emailVerified);
  const createdBy = vendor.createdByUser
    ? `${vendor.createdByUser.name} (${vendor.createdByUser.email})`
    : copy.selfRegistered;

  return (
    <div className={adminPagesStyles.stack5}>
      {vendor.status === VENDOR_STATUS.SUSPENDED ? (
        <SuspendedSellerOrders vendorId={vendor.id} />
      ) : null}

      <section className={profileStyles.cardSection}>
        <div className={profileStyles.cardHeader}>
          <div className={panel.titleRow}>
            <IdCard className={panel.titleIcon} aria-hidden />
            <h2 className={profileStyles.cardSectionTitle}>Store Overview</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {canResend ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className={profileStyles.headerActionButton}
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
                className={profileStyles.headerActionButton}
                disabled={inviting.revoking}
                onClick={inviting.onRevoke}
              >
                {copy.inviteRevokeOwner}
              </Button>
            ) : null}
            {owner ? (
              <Button
                size="sm"
                variant="outline"
                className={profileStyles.headerActionButton}
                asChild
              >
                <Link href={`/admin/users/${owner.id}`}>
                  <span>View Owner</span>
                  <ArrowUpRight aria-hidden />
                </Link>
              </Button>
            ) : null}
          </div>
        </div>

        <dl className={profileStyles.dlList}>
          <div className={profileStyles.dlRow}>
            <span
              className={cn(
                profileStyles.dtIconBox,
                profileStyles.dtTone.brand,
              )}
              aria-hidden
            >
              <UserCheck className={profileStyles.dtIcon} />
            </span>
            <div className={profileStyles.dlContent}>
              <dt className={profileStyles.dtLabel}>{copy.ownerLabel}</dt>
              <dd className={profileStyles.dd}>
                {owner ? (
                  <Link
                    href={`/admin/users/${owner.id}`}
                    className={profileStyles.vendorInlineLink}
                  >
                    <span>
                      {owner.name} ({owner.email})
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                  </Link>
                ) : (
                  copy.unlinked
                )}
              </dd>
            </div>
          </div>

          <div className={profileStyles.dlRow}>
            <span
              className={cn(
                profileStyles.dtIconBox,
                ownerVerified
                  ? profileStyles.dtTone.success
                  : profileStyles.dtTone.warning,
              )}
              aria-hidden
            >
              <BadgeCheck className={profileStyles.dtIcon} />
            </span>
            <div className={profileStyles.dlContent}>
              <dt className={profileStyles.dtLabel}>Owner Verification</dt>
              <dd className={profileStyles.dd}>
                <span
                  className={cn(
                    profileStyles.statusPill,
                    ownerVerified
                      ? profileStyles.statusPillSuccess
                      : profileStyles.statusPillWarning,
                  )}
                >
                  {ownerStatus}
                </span>
              </dd>
            </div>
          </div>

          <div className={profileStyles.dlRow}>
            <span
              className={cn(
                profileStyles.dtIconBox,
                profileStyles.dtTone.neutral,
              )}
              aria-hidden
            >
              <Mail className={profileStyles.dtIcon} />
            </span>
            <div className={profileStyles.dlContent}>
              <dt className={profileStyles.dtLabel}>Onboarding Email</dt>
              <dd className={profileStyles.dd}>
                {creationDeliveryStatus(owner?.lastInvite)}
              </dd>
            </div>
          </div>

          <div className={profileStyles.dlRowWide}>
            <span
              className={cn(
                profileStyles.dtIconBox,
                profileStyles.dtTone.brand,
              )}
              aria-hidden
            >
              <UserCog className={profileStyles.dtIcon} />
            </span>
            <div className={profileStyles.dlContent}>
              <dt className={profileStyles.dtLabel}>Created By</dt>
              <dd className={profileStyles.dd}>{createdBy}</dd>
            </div>
          </div>

          <div className={profileStyles.dlRow}>
            <span
              className={cn(
                profileStyles.dtIconBox,
                vendor.kycComplete
                  ? profileStyles.dtTone.success
                  : profileStyles.dtTone.warning,
              )}
              aria-hidden
            >
              <FileCheck2 className={profileStyles.dtIcon} />
            </span>
            <div className={profileStyles.dlContent}>
              <dt className={profileStyles.dtLabel}>KYC Status</dt>
              <dd className={profileStyles.dd}>
                <span
                  className={cn(
                    profileStyles.statusPill,
                    vendor.kycComplete
                      ? profileStyles.statusPillSuccess
                      : profileStyles.statusPillWarning,
                  )}
                >
                  {vendor.kycComplete ? "Complete" : "Incomplete"}
                </span>
              </dd>
            </div>
          </div>
        </dl>
      </section>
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
