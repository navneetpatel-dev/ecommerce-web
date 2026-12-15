"use client";

import { InlineTableCardActions } from "@/shared/components/DataTable/InlineTableCardActions.component";
import { VendorLayout } from "@/shared/components/layout/VendorLayout.component";
import { HeaderContainer } from "@/features/storefront";

export default function VendorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VendorLayout
      renderHeader={(openWorkspaceNav) => (
        <HeaderContainer
          showStorefrontChrome={false}
          showWorkspaceMenu
          onOpenWorkspaceNav={openWorkspaceNav}
        />
      )}
    >
      <InlineTableCardActions>{children}</InlineTableCardActions>
    </VendorLayout>
  );
}
