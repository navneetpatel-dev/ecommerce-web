"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Store } from "lucide-react";
import { SidebarNav } from "@/shared/components/layout/SidebarNav.component";
import { EmptyState } from "@/shared/components/display/EmptyState.component";
import { WorkspaceNavDrawer } from "@/shared/components/layout/WorkspaceNavDrawer.component";
import { VendorOnboardingStatusBanner } from "@/shared/components/layout/VendorOnboardingStatusBanner.component";
import { useVendorLayout } from "@/shared/hooks/navigation/useVendorLayout.hook";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { vendorPermissionsForPath } from "@/shared/constants/navigation/vendorNav";
import { PATHS } from "@/shared/constants/paths/paths";
import { MAIN_CONTENT_ID } from "@/shared/constants/a11y/landmarks";
import { LABELS } from "@/shared/constants/labels";
import { workspaceLayoutStyles as styles } from "./workspaceLayout.styles";

export function VendorLayoutContainer({
  children,
  renderHeader,
}: {
  children: React.ReactNode;
  /** Renders the top header; receives the callback that opens the workspace nav drawer. */
  renderHeader: (openWorkspaceNav: () => void) => React.ReactNode;
}) {
  const router = useRouter();
  const {
    pathname,
    navItems,
    hasVendorAccess,
    isStoreApproved,
    vendorStatus,
    kycComplete,
    rejectionReason,
    suspensionReason,
  } = useVendorLayout();
  const [navOpen, setNavOpen] = useState(false);

  const closeNav = () => setNavOpen(false);

  // Close the drawer when the route changes (during render — no sync-in-effect).
  const [syncedPathname, setSyncedPathname] = useState(pathname);
  if (pathname !== syncedPathname) {
    setSyncedPathname(pathname);
    setNavOpen(false);
  }

  const mustRedirectToShopSettings =
    hasVendorAccess &&
    !isStoreApproved &&
    pathname !== PATHS.vendor.shopSettings;

  useEffect(() => {
    if (mustRedirectToShopSettings) {
      router.replace(PATHS.vendor.shopSettings);
    }
  }, [mustRedirectToShopSettings, router]);

  const sidebarHeader = (
    <div className={styles.adminSidebarHeader}>
      <Store className={styles.adminSidebarIcon} aria-hidden />
      <span className={styles.adminSidebarTitle}>{LABELS.vendorDashboard}</span>
    </div>
  );

  return (
    <div className={styles.root}>
      {renderHeader(() => setNavOpen(true))}
      <div className={styles.bodyFlex}>
        <SidebarNav
          items={navItems}
          currentPath={pathname}
          header={sidebarHeader}
        />
        <WorkspaceNavDrawer
          open={navOpen}
          onClose={closeNav}
          items={navItems}
          currentPath={pathname}
          title={LABELS.vendorDashboard}
        />
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.main}>
          {mustRedirectToShopSettings ? null : (
            <>
              {hasVendorAccess && !isStoreApproved && vendorStatus ? (
                <VendorOnboardingStatusBanner
                  status={vendorStatus}
                  kycComplete={kycComplete}
                  rejectionReason={rejectionReason}
                  suspensionReason={suspensionReason}
                />
              ) : null}
              {pathname === PATHS.vendor.root ||
              pathname === PATHS.vendor.profile ? (
                children
              ) : hasVendorAccess ? (
                <RequirePermission
                  permission={vendorPermissionsForPath(pathname)}
                >
                  {children}
                </RequirePermission>
              ) : (
                <EmptyState
                  heading={LABELS.accessDeniedHeading}
                  message={LABELS.accessDeniedMessage}
                  actionLabel={LABELS.goToHomepage}
                  actionTo={PATHS.home}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
