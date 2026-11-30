"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { DetailQuerySkeleton } from "@/shared/components/Skeletons/DetailQuerySkeleton.component";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { Button } from "@/shared/components/ui/button";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS, ROLE_LABELS, type RoleName } from "@/shared/constants/labels";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import { formatOrderDate } from "@/shared/utils/formatting/orderFormat";
import {
  useAdminUser,
  useAdminUserAddresses,
  useAdminUserOrders,
  useResendUserInvite,
  useRevokeUserInvite,
} from "../../api/users/users.queries";
import { ImpersonateUserButton } from "../../components/users/ImpersonateUserButton.component";
import { UserAddressesCard } from "./UserAddressesCard.component";
import { UserRecentOrdersCard } from "./UserRecentOrdersCard.component";
import { adminUserDetailStyles } from "./adminUserDetail.styles";

export function AdminUserDetailPage() {
  return (
    <RequirePermission permission={PERMISSIONS.USER_MANAGE}>
      <AdminUserDetailContent />
    </RequirePermission>
  );
}

function AdminUserDetailContent() {
  const params = useParams<{ id: string }>();
  const userId = params.id;

  const userQuery = useAdminUser(userId);
  const addressesQuery = useAdminUserAddresses(userId);
  const ordersQuery = useAdminUserOrders(userId);
  const resendInvite = useResendUserInvite(userId);
  const revokeInvite = useRevokeUserInvite(userId);
  const handleResendInvite = () => {
    resendInvite.mutate();
  };
  const handleRevokeInvite = () => {
    revokeInvite.mutate();
  };

  if (userQuery.isPending) {
    return <DetailQuerySkeleton className={adminUserDetailStyles.skeleton} />;
  }

  const user = userQuery.data;
  if (userQuery.isError || !user) {
    return (
      <div className={adminUserDetailStyles.emptyBox}>
        <QueryErrorAlert
          error={userQuery.error}
          fallback={adminEntityDetailLabels.userCouldNotLoadDetail}
          onRetry={userQuery.refetch}
        />
      </div>
    );
  }

  const addresses = addressesQuery.data ?? [];
  const orders = ordersQuery.data?.items ?? [];
  const roleDisplay = ROLE_LABELS[user.role as RoleName] ?? user.role;
  const userPhoneDisplay = user.phone ?? "—";
  const statusBadgeElement = user.status ? (
    <StatusBadge status={user.status} />
  ) : null;

  const createdAtRow = user.createdAt ? (
    <>
      <dt className={adminUserDetailStyles.dt}>{LABELS.createdAt}</dt>
      <dd className={adminUserDetailStyles.dd}>
        {formatOrderDate(user.createdAt)}
      </dd>
    </>
  ) : null;

  const linkedVendorRow = user.vendorId ? (
    <>
      <dt className={adminUserDetailStyles.dt}>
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
  ) : null;

  const createdByDisplay = user.createdByUser
    ? `${user.createdByUser.name} (${user.createdByUser.email})`
    : "Self-registered";

  const verificationDisplay = !user.hasPassword
    ? user.inviteRevokedAt
      ? "Pending password setup (invite revoked)"
      : "Pending password setup"
    : user.emailVerified
      ? user.mustChangePassword
        ? "Email verified (must change password)"
        : "Email verified"
      : "Email not verified";

  const lastInviteDisplay = user.lastInvite
    ? `${user.lastInvite.status} (${formatOrderDate(user.lastInvite.sentAt ?? user.lastInvite.createdAt)})`
    : "—";

  const canResendInvite =
    user.status !== "BLOCKED" &&
    (user.hasPassword === false || !user.emailVerified);
  const canRevokeInvite =
    user.status !== "BLOCKED" &&
    user.hasPassword === false &&
    !user.inviteRevokedAt;

  return (
    <div className={adminUserDetailStyles.pageRoot}>
      <Link href="/admin/users" className={adminUserDetailStyles.backLink}>
        <ArrowLeft size={14} aria-hidden />
        {adminEntityDetailLabels.backToUsers}
      </Link>

      <div className={adminUserDetailStyles.headerRow}>
        <div className={adminUserDetailStyles.headerInfo}>
          <h1 className={adminUserDetailStyles.title}>{user.name}</h1>
          <p className={adminUserDetailStyles.emailText}>{user.email}</p>
        </div>
        {statusBadgeElement}
      </div>

      <div className={adminUserDetailStyles.actionsRow}>
        <ImpersonateUserButton userId={user.id} />
        {canResendInvite ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={resendInvite.isPending}
            onClick={handleResendInvite}
          >
            {user.hasPassword === false
              ? "Resend Setup Link"
              : "Resend Verification Email"}
          </Button>
        ) : null}
        {canRevokeInvite ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={revokeInvite.isPending}
            onClick={handleRevokeInvite}
          >
            Revoke Setup Link
          </Button>
        ) : null}
      </div>

      <div className={adminUserDetailStyles.gridTwoCols}>
        <section className={adminUserDetailStyles.cardSection}>
          <h2 className={adminUserDetailStyles.cardSectionTitle}>
            {adminEntityDetailLabels.profileDetails}
          </h2>
          <dl className={adminUserDetailStyles.dlGrid}>
            <dt className={adminUserDetailStyles.dt}>{LABELS.role}</dt>
            <dd className={adminUserDetailStyles.ddFlex}>
              <span>{roleDisplay}</span>
            </dd>
            <dt className={adminUserDetailStyles.dt}>{LABELS.phone}</dt>
            <dd className={adminUserDetailStyles.dd}>{userPhoneDisplay}</dd>
            <dt className={adminUserDetailStyles.dt}>Verification</dt>
            <dd className={adminUserDetailStyles.dd}>{verificationDisplay}</dd>
            <dt className={adminUserDetailStyles.dt}>Last Invite</dt>
            <dd className={adminUserDetailStyles.dd}>{lastInviteDisplay}</dd>
            <dt className={adminUserDetailStyles.dt}>Created By</dt>
            <dd className={adminUserDetailStyles.dd}>{createdByDisplay}</dd>
            {createdAtRow}
            {linkedVendorRow}
          </dl>
        </section>

        <UserAddressesCard addresses={addresses} />
      </div>

      <UserRecentOrdersCard orders={orders} />
    </div>
  );
}
