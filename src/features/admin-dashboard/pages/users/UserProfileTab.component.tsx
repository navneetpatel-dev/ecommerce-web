"use client";

import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { LABELS, ROLE_LABELS, type RoleName } from "@/shared/constants/labels";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import { formatOrderDate } from "@/shared/utils/formatting/orderFormat";
import type { CurrentUser } from "@/shared/api/types";
import { UserAccountDataCard } from "../../components/controls/AdminSecurity/UserAccountDataCard.component";
import { creationDeliveryStatus } from "../../utils/creationDeliveryStatus";
import { creationOnboardingStatus } from "../../utils/creationOnboardingStatus";
import { adminUserDetailStyles as styles } from "./adminUserDetail.styles";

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
  return (
    <div className={styles.gridTwoCols}>
      <section className={styles.cardSection}>
        <h2 className={styles.cardSectionTitle}>
          {adminEntityDetailLabels.profileDetails}
        </h2>
        <dl className={styles.dlGrid}>
          <dt className={styles.dt}>{LABELS.role}</dt>
          <dd className={styles.dd}>
            {ROLE_LABELS[user.role as RoleName] ?? user.role}
          </dd>
          <dt className={styles.dt}>{LABELS.phone}</dt>
          <dd className={styles.dd}>{user.phone ?? "—"}</dd>
          <dt className={styles.dt}>Verification</dt>
          <dd className={styles.dd}>{verification}</dd>
          <dt className={styles.dt}>Last Invite</dt>
          <dd className={styles.dd}>{lastInvite}</dd>
          <dt className={styles.dt}>Created By</dt>
          <dd className={styles.dd}>{createdBy}</dd>
          {user.createdAt ? (
            <>
              <dt className={styles.dt}>{LABELS.createdAt}</dt>
              <dd className={styles.dd}>{formatOrderDate(user.createdAt)}</dd>
            </>
          ) : null}
          {user.vendorId ? (
            <>
              <dt className={styles.dt}>
                {adminEntityDetailLabels.linkedVendor}
              </dt>
              <dd>
                <Button size="sm" variant="outline" asChild>
                  <Link href={`/admin/vendors/${user.vendorId}`}>
                    {adminEntityDetailLabels.viewVendor}
                  </Link>
                </Button>
              </dd>
            </>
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
