"use client";

import {
  Banknote,
  Percent,
  ShieldAlert,
  ShieldCheck,
  Store,
  UserCheck,
} from "lucide-react";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { DetailQuerySkeleton } from "@/shared/components/Skeletons/DetailQuerySkeleton.component";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { VENDOR_STATUS } from "@/shared/constants/statuses";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import { AdminDetailLayout } from "../../components/controls/AdminDetailLayout";
import { RestrictedBanner } from "../../components/controls/RestrictedBanner.component";
import { VendorHeaderActions } from "../../components/vendors/VendorHeaderActions.component";
import { VendorSuspendedBanner } from "../../components/vendors/VendorSuspendedBanner.component";
import { useAdminVendorPage } from "../../hooks/vendors/useAdminVendorPage.hook";
import { adminPagesStyles } from "../shared/adminPages.styles";
import { buildVendorTabs } from "./vendorDetailTabs";

export function AdminVendorDetailPage() {
  return (
    <RequirePermission
      permission={[PERMISSIONS.VENDOR_MANAGE, PERMISSIONS.VENDOR_APPROVE]}
    >
      <AdminVendorDetailContent />
    </RequirePermission>
  );
}

function AdminVendorDetailContent() {
  const page = useAdminVendorPage();
  const { vendor, form } = page;

  if (page.isLoading)
    return <DetailQuerySkeleton className={adminPagesStyles.skeletonPy4} />;
  if (page.isError || !vendor || !form) {
    return (
      <div className={adminPagesStyles.borderBoxEmpty}>
        <QueryErrorAlert
          error={page.loadError}
          fallback={adminEntityDetailLabels.vendorCouldNotLoadDetail}
          onRetry={page.refetch}
        />
      </div>
    );
  }

  const suspended = vendor.status === VENDOR_STATUS.SUSPENDED;
  const banner = suspended ? (
    <VendorSuspendedBanner vendor={vendor} />
  ) : vendor.restrictedAt ? (
    <RestrictedBanner reason={vendor.restrictedReason} />
  ) : null;
  return (
    <AdminDetailLayout
      backHref="/admin/vendors"
      backLabel={adminEntityDetailLabels.backToVendors}
      leading={
        <div
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand shadow-elevation-1"
        >
          <Store className="size-5" />
        </div>
      }
      title={vendor.businessName}
      subtitle={vendor.slug}
      badges={vendor.status ? <StatusBadge status={vendor.status} /> : null}
      actions={
        <VendorHeaderActions
          vendorId={vendor.id}
          vendorName={vendor.businessName}
          status={vendor.status ?? ""}
          restricted={Boolean(vendor.restrictedAt)}
          ownerId={vendor.owner?.id}
          onRefresh={page.refetch}
        />
      }
      banner={banner}
      summary={[
        {
          label: adminControlsLabels.vendor.ownerLabel,
          value: vendor.owner?.name ?? adminControlsLabels.vendor.unlinked,
          icon: UserCheck,
          tone: "brand",
        },
        {
          label: "Commission",
          value:
            vendor.commissionRate != null
              ? `${vendor.commissionRate}%`
              : "Platform default",
          icon: Percent,
          tone: "info",
        },
        {
          label: adminCustomerControlsLabels.restrict.badge,
          value: vendor.restrictedAt ? "Yes" : "No",
          icon: vendor.restrictedAt ? ShieldAlert : ShieldCheck,
          tone: vendor.restrictedAt ? "warning" : "success",
        },
        {
          label: "Cash on Delivery",
          value: vendor.codEnabled ? "Enabled" : "Disabled",
          icon: Banknote,
          tone: vendor.codEnabled ? "success" : "neutral",
        },
      ]}
      tabs={buildVendorTabs({
        vendorId: vendor.id,
        vendorName: vendor.businessName,
        storefront: {
          vendor,
          form,
          patchForm: page.patchForm,
          save: page.save,
          saving: page.saving,
          leadingMessage: page.leadingMessage,
          inviting: page.inviting,
          onChanged: page.refetch,
        },
      })}
      defaultTab="storefront"
    />
  );
}
