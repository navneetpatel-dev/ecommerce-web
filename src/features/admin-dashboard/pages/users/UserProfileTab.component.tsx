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
import { cn } from "@/shared/utils/dom/cn";
import type { CurrentUser } from "@/shared/api/types";
import { UserAccountDataCard } from "../../components/controls/AdminSecurity/UserAccountDataCard.component";
import { creationDeliveryStatus } from "../../utils/creationDeliveryStatus";
import { creationOnboardingStatus } from "../../utils/creationOnboardingStatus";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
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
          <div className={styles.dlRow}>
            <span
              className={cn(styles.dtIconBox, styles.dtTone.brand)}
              aria-hidden
            >
              <UserCheck className={styles.dtIcon} />
            </span>
            <div className={styles.dlContent}>
              <dt className={styles.dtLabel}>{LABELS.role}</dt>
              <dd className={styles.dd}>
                <span className={styles.rolePill}>
                  {ROLE_LABELS[user.role as RoleName] ?? user.role}
                </span>
              </dd>
            </div>
          </div>

          <div className={styles.dlRow}>
            <span
              className={cn(styles.dtIconBox, styles.dtTone.info)}
              aria-hidden
            >
              <Phone className={styles.dtIcon} />
            </span>
            <div className={styles.dlContent}>
              <dt className={styles.dtLabel}>{LABELS.phone}</dt>
              <dd className={styles.dd}>{user.phone ?? "—"}</dd>
            </div>
          </div>

          <div className={styles.dlRow}>
            <span
              className={cn(
                styles.dtIconBox,
                isVerified ? styles.dtTone.success : styles.dtTone.warning,
              )}
              aria-hidden
            >
              <BadgeCheck className={styles.dtIcon} />
            </span>
            <div className={styles.dlContent}>
              <dt className={styles.dtLabel}>Verification</dt>
              <dd className={styles.dd}>
                <span
                  className={cn(
                    styles.statusPill,
                    isVerified
                      ? styles.statusPillSuccess
                      : styles.statusPillWarning,
                  )}
                >
                  {verification}
                </span>
              </dd>
            </div>
          </div>

          <div className={styles.dlRow}>
            <span
              className={cn(styles.dtIconBox, styles.dtTone.neutral)}
              aria-hidden
            >
              <Mail className={styles.dtIcon} />
            </span>
            <div className={styles.dlContent}>
              <dt className={styles.dtLabel}>Last Invite</dt>
              <dd className={styles.dd}>{lastInvite}</dd>
            </div>
          </div>

          <div className={styles.dlRowWide}>
            <span
              className={cn(styles.dtIconBox, styles.dtTone.brand)}
              aria-hidden
            >
              <UserCog className={styles.dtIcon} />
            </span>
            <div className={styles.dlContent}>
              <dt className={styles.dtLabel}>Created By</dt>
              <dd className={styles.dd}>{createdBy}</dd>
            </div>
          </div>

          {user.createdAt ? (
            <div className={styles.dlRow}>
              <span
                className={cn(styles.dtIconBox, styles.dtTone.info)}
                aria-hidden
              >
                <Calendar className={styles.dtIcon} />
              </span>
              <div className={styles.dlContent}>
                <dt className={styles.dtLabel}>{LABELS.createdAt}</dt>
                <dd className={styles.dd}>{formatDateTime(user.createdAt)}</dd>
              </div>
            </div>
          ) : null}

          {user.vendorId ? (
            <div className={styles.dlRow}>
              <span
                className={cn(styles.dtIconBox, styles.dtTone.brand)}
                aria-hidden
              >
                <Store className={styles.dtIcon} />
              </span>
              <div className={styles.dlContent}>
                <dt className={styles.dtLabel}>
                  {adminEntityDetailLabels.linkedVendor}
                </dt>
                <dd className={styles.dd}>
                  <Link
                    href={`/admin/vendors/${user.vendorId}`}
                    className={styles.vendorInlineLink}
                  >
                    <span>{adminEntityDetailLabels.viewVendor}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                </dd>
              </div>
            </div>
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
