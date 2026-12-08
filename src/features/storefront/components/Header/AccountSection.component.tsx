"use client";

import Link from "next/link";
import { cn } from "@/shared/utils/dom/cn";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import { isAdminRole, isVendorRole } from "@/shared/utils/roles/roles";
import type { CurrentUser } from "@/shared/api/types";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { useIsAuthenticated } from "@/shared/hooks/auth/useRequireAuth.hook";
import { InAppNotificationsBell } from "@/shared/components/notifications/InAppNotificationsBell.component";
import { AccountMenu } from "./AccountMenu.component";
import { AccountMenuSkeleton } from "./HeaderActionSkeletons.component";
import { headerStyles as styles } from "../../styles/header/header.styles";

interface AccountSectionProps {
  currentUser: CurrentUser | null;
  /** The bottom tab bar is there below `lg`, so the photo menu is not. */
  hasTabBar?: boolean;
}

export function AccountSection({
  currentUser,
  hasTabBar = false,
}: AccountSectionProps) {
  const authBootstrapped = useAuthStore((s) => s.authBootstrapped);
  const isAuthenticated = useIsAuthenticated();

  if (!authBootstrapped) {
    return (
      <div className={hasTabBar ? styles.accountDesktopOnly : undefined}>
        <AccountMenuSkeleton />
      </div>
    );
  }

  if (!isAuthenticated || !currentUser) {
    return (
      <Link
        href={PATHS.login}
        className={cn(styles.loginLink, styles.loginLinkSolid)}
      >
        {LABELS.logIn}
      </Link>
    );
  }

  return (
    <>
      <InAppNotificationsBell />

      {isVendorRole(currentUser.role) ? (
        <Link
          href={PATHS.vendor.analytics}
          className={cn(styles.dashboardLink, styles.dashboardLinkSolid)}
        >
          {LABELS.vendorDashboard}
        </Link>
      ) : null}

      {isAdminRole(currentUser.role) ? (
        <Link
          href={PATHS.admin.root}
          className={cn(styles.dashboardLink, styles.dashboardLinkSolid)}
        >
          {LABELS.adminPanel}
        </Link>
      ) : null}

      <div className={hasTabBar ? styles.accountDesktopOnly : undefined}>
        <AccountMenu currentUser={currentUser} />
      </div>
    </>
  );
}
