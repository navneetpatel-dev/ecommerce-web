"use client";

import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { DetailQuerySkeleton } from "@/shared/components/Skeletons/DetailQuerySkeleton.component";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { USER_STATUS } from "@/shared/constants/statuses";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { AdminDetailLayout } from "../../components/controls/AdminDetailLayout";
import { RestrictedBanner } from "../../components/controls/RestrictedBanner.component";
import { UserBlockedBanner } from "../../components/users/UserBlockedBanner.component";
import { UserHeaderActions } from "../../components/users/UserHeaderActions.component";
import { useAdminUserDetail } from "../../hooks/users/useAdminUserDetail.hook";
import { adminUserDetailStyles } from "./adminUserDetail.styles";
import { buildUserTabs } from "./userDetailTabs";

export function AdminUserDetailPage() {
  return (
    <RequirePermission permission={PERMISSIONS.USER_MANAGE}>
      <AdminUserDetailContent />
    </RequirePermission>
  );
}

function AdminUserDetailContent() {
  const page = useAdminUserDetail();
  const { query, user } = page;

  if (query.isPending)
    return <DetailQuerySkeleton className={adminUserDetailStyles.skeleton} />;
  if (query.isError || !user) {
    return (
      <div className={adminUserDetailStyles.emptyBox}>
        <QueryErrorAlert
          error={query.error}
          fallback={adminEntityDetailLabels.userCouldNotLoadDetail}
          onRetry={query.refetch}
        />
      </div>
    );
  }

  const blocked = user.status === USER_STATUS.BLOCKED;
  const banner = blocked ? (
    <UserBlockedBanner user={user} />
  ) : user.restrictedAt ? (
    <RestrictedBanner reason={user.restrictedReason} />
  ) : null;
  return (
    <AdminDetailLayout
      backHref="/admin/users"
      backLabel={adminEntityDetailLabels.backToUsers}
      title={user.name}
      subtitle={user.email}
      badges={user.status ? <StatusBadge status={user.status} /> : null}
      actions={
        <UserHeaderActions
          user={user}
          readOnly={page.readOnly}
          resending={page.resending}
          revoking={page.revoking}
          onResend={page.onResend}
          onRevoke={page.onRevoke}
          onChanged={page.onChanged}
        />
      }
      banner={banner}
      summary={[
        {
          label: adminControlsLabels.security.lastLogin,
          value: user.lastLoginAt
            ? formatDateTime(user.lastLoginAt)
            : adminControlsLabels.security.neverSignedIn,
        },
        {
          label: adminCustomerControlsLabels.restrict.badge,
          value: user.restrictedAt ? "Yes" : "No",
        },
      ]}
      tabs={buildUserTabs({
        user,
        readOnly: page.readOnly,
        onChanged: page.onChanged,
      })}
      defaultTab="profile"
    />
  );
}
