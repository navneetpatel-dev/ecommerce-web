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
import { Button } from "@/shared/components/ui/button";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import type { VendorDetail } from "@/shared/api/types";
import { creationDeliveryStatus } from "../../utils/creationDeliveryStatus";
import { creationOnboardingStatus } from "../../utils/creationOnboardingStatus";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminUserDetailStyles as profileStyles } from "../../pages/users/adminUserDetail.styles";
import {
  ProfileDetailRow,
  ProfileStatusPill,
} from "../../pages/users/ProfileDetailRow.component";

const copy = adminControlsLabels.vendor;

export interface VendorInviting {
  resending: boolean;
  revoking: boolean;
  onResend: () => void;
  onRevoke: () => void;
}

/** Who owns the store, how they were invited and where its KYC stands. */
export function VendorStoreOverviewCard({
  vendor,
  inviting,
}: {
  vendor: VendorDetail;
  inviting: VendorInviting;
}) {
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
    <section className={profileStyles.cardSection}>
      <div className={profileStyles.cardHeader}>
        <div className={panel.titleRow}>
          <IdCard className={panel.titleIcon} aria-hidden />
          <h2 className={profileStyles.cardSectionTitle}>Store Overview</h2>
        </div>
        <div className={panel.inlineActions}>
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

      <dl className={profileStyles.dlListNarrow}>
        <ProfileDetailRow icon={UserCheck} tone="brand" label={copy.ownerLabel}>
          {owner ? (
            <Link
              href={`/admin/users/${owner.id}`}
              className={profileStyles.vendorInlineLink}
            >
              <span>
                {owner.name} ({owner.email})
              </span>
              <ArrowUpRight className={panel.footerIcon} aria-hidden />
            </Link>
          ) : (
            copy.unlinked
          )}
        </ProfileDetailRow>
        <ProfileDetailRow
          icon={BadgeCheck}
          tone={ownerVerified ? "success" : "warning"}
          label="Owner Verification"
        >
          <ProfileStatusPill good={ownerVerified}>
            {ownerStatus}
          </ProfileStatusPill>
        </ProfileDetailRow>
        <ProfileDetailRow icon={Mail} tone="neutral" label="Onboarding Email">
          {creationDeliveryStatus(owner?.lastInvite)}
        </ProfileDetailRow>
        <ProfileDetailRow icon={UserCog} tone="brand" label="Created By" wide>
          {createdBy}
        </ProfileDetailRow>
        <ProfileDetailRow
          icon={FileCheck2}
          tone={vendor.kycComplete ? "success" : "warning"}
          label="KYC Status"
        >
          <ProfileStatusPill good={Boolean(vendor.kycComplete)}>
            {vendor.kycComplete ? "Complete" : "Incomplete"}
          </ProfileStatusPill>
        </ProfileDetailRow>
      </dl>
    </section>
  );
}
