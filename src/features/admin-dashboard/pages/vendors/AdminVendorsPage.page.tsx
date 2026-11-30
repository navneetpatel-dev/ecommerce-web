"use client";

import Link from "next/link";
import { Store } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { VendorApprovalQueue } from "./VendorApprovalQueue.page";
import { AdminSectionTabs } from "../../components/shared/AdminSectionTabs.component";
import { AdminVendorsFilters } from "../../components/vendors/AdminVendorsFilters.component";
import { useAdminVendorsPage } from "../../hooks/vendors/useAdminVendorsPage";
import { adminPagesStyles } from "../shared/adminPages.styles";
import { adminCreateUserDialogStyles } from "../../components/users/AdminCreateUserDialog/AdminCreateUserDialog.styles";
import { LABELS } from "@/shared/constants/labels";

export function AdminVendorsPage() {
  const page = useAdminVendorsPage();

  const allVendors = (
    <div className={adminPagesStyles.stack6}>
      <AdminVendorsFilters {...page.filters} />
      <AdminDataPage
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        columnKeys={page.columnKeys}
        hideTitle={page.showApprovalQueue}
        fetchRowDetail={page.fetchDetail}
      />
    </div>
  );

  const hasFilter = Boolean(page.filters.search);
  const defaultTab =
    page.filters.status === "PENDING"
      ? "pending"
      : hasFilter || page.filters.status
        ? "all"
        : page.pendingCount > 0
          ? "pending"
          : "all";

  return (
    <RequirePermission permission={page.gatePermission}>
      <div className={adminPagesStyles.stack6}>
        <RequirePermission permission={PERMISSIONS.VENDOR_MANAGE}>
          <div className={adminCreateUserDialogStyles.headerActions}>
            <Button asChild>
              <Link href="/admin/vendors/new">
                <Store size={16} aria-hidden />
                Create Vendor
              </Link>
            </Button>
          </div>
        </RequirePermission>
        {page.showApprovalQueue ? (
          <AdminSectionTabs
            title={page.title}
            defaultValue={defaultTab}
            tabs={[
              {
                value: "pending",
                label: LABELS.pendingReview,
                count: page.pendingCount,
                content: <VendorApprovalQueue />,
              },
              {
                value: "all",
                label: LABELS.allVendors,
                content: allVendors,
              },
            ]}
          />
        ) : (
          allVendors
        )}
      </div>
    </RequirePermission>
  );
}
