"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  IdCard,
  Mail,
  Phone,
  Store,
  UserCheck,
  UserCog,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  LABELS,
  ROLE_LABELS,
  ROLES,
  type RoleName,
} from "@/shared/constants/labels";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import type { CurrentUser } from "@/shared/api/types";
import { UserAccountDataCard } from "../../components/controls/AdminSecurity/UserAccountDataCard.component";
import { creationDeliveryStatus } from "../../utils/creationDeliveryStatus";
import { creationOnboardingStatus } from "../../utils/creationOnboardingStatus";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminUserDetailStyles as styles } from "./adminUserDetail.styles";
import {
  ProfileDetailRow,
  ProfileStatusPill,
} from "./ProfileDetailRow.component";

interface UserProfileTabProps {
  user: CurrentUser & {
    lastInvite?: Parameters<typeof creationDeliveryStatus>[0];
  };
  readOnly: boolean;
  onChanged: () => void;
}

/** A user's profile facts, and (for a customer) the controls that correct or anonymize the account. */
export function UserProfileTab({
  user,
  readOnly,
  onChanged,
}: UserProfileTabProps) {
  const { description: verification } = creationOnboardingStatus(user);
  const createdBy = user.createdByUser
    ? `${user.createdByUser.name} (${user.createdByUser.email})`
    : "Self-registered";
  const lastInvite = user.lastInvite
    ? creationDeliveryStatus(user.lastInvite)
    : "—";
  const isCustomer = user.role === ROLES.CUSTOMER;
  const isVerified = Boolean(user.emailVerified);

  return (
    <div className={isCustomer ? styles.gridTwoCols : styles.singleCol}>
      <section className={styles.cardSection}>
        <div className={styles.cardHeader}>
          <div className={panel.titleRow}>
            <IdCard className={panel.titleIcon} aria-hidden />
            <h2 className={styles.cardSectionTitle}>
              {adminEntityDetailLabels.profileDetails}
            </h2>
          </div>
          {user.vendorId ? (
            <Button
              size="sm"
              variant="outline"
              className={styles.headerActionButton}
              asChild
            >
              <Link href={`/admin/vendors/${user.vendorId}`}>
                <span>{adminEntityDetailLabels.viewVendor}</span>
                <ArrowUpRight aria-hidden />
              </Link>
            </Button>
          ) : null}
        </div>
        <dl className={styles.dlList}>
          <ProfileDetailRow icon={UserCheck} tone="brand" label={LABELS.role}>
            <span className={styles.rolePill}>
              {ROLE_LABELS[user.role as RoleName] ?? user.role}
            </span>
          </ProfileDetailRow>
          <ProfileDetailRow icon={Phone} tone="info" label={LABELS.phone}>
            {user.phone ?? "—"}
          </ProfileDetailRow>
          <ProfileDetailRow
            icon={BadgeCheck}
            tone={isVerified ? "success" : "warning"}
            label="Verification"
          >
            <ProfileStatusPill good={isVerified}>
              {verification}
            </ProfileStatusPill>
          </ProfileDetailRow>
          <ProfileDetailRow icon={Mail} tone="neutral" label="Last Invite">
            {lastInvite}
          </ProfileDetailRow>
          <ProfileDetailRow icon={UserCog} tone="brand" label="Created By" wide>
            {createdBy}
          </ProfileDetailRow>
          {user.createdAt ? (
            <ProfileDetailRow
              icon={Calendar}
              tone="info"
              label={LABELS.createdAt}
            >
              {formatDateTime(user.createdAt)}
            </ProfileDetailRow>
          ) : null}
          {user.vendorId ? (
            <ProfileDetailRow
              icon={Store}
              tone="brand"
              label={adminEntityDetailLabels.linkedVendor}
            >
              <Link
                href={`/admin/vendors/${user.vendorId}`}
                className={styles.vendorInlineLink}
              >
                <span>{adminEntityDetailLabels.viewVendor}</span>
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </ProfileDetailRow>
          ) : null}
        </dl>
      </section>
      <UserAccountDataCard
        user={user}
        readOnly={readOnly}
        onChanged={onChanged}
      />
    </div>
  );
}
