"use client";

import { RecordDetailRelations } from "@/shared/components/dialogs/RecordDetailRelations.component";
import { VENDOR_STATUS } from "@/shared/constants/statuses";
import type { VendorDetail } from "@/shared/api/types";
import { VendorAccountCard } from "../../components/vendors/VendorAccountCard.component";
import {
  VendorStoreOverviewCard,
  type VendorInviting,
} from "../../components/vendors/VendorStoreOverviewCard.component";
import { AdminVendorWorkspaceLinks } from "../../components/vendors/AdminVendorWorkspaceLinks.component";
import { SuspendedSellerOrders } from "../../components/vendors/SuspendedSellerOrders/SuspendedSellerOrders.component";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminUserDetailStyles as profile } from "../users/adminUserDetail.styles";

const CATEGORIES_SHOWN = 8;

interface VendorStorefrontTabProps {
  vendor: VendorDetail;
  inviting: VendorInviting;
  onChanged: () => void;
}

/** The store's profile: who owns it, what can be done to the account, its seller tools and categories. */
export function VendorStorefrontTab({
  vendor,
  inviting,
  onChanged,
}: VendorStorefrontTabProps) {
  return (
    <div className={panel.stack}>
      {vendor.status === VENDOR_STATUS.SUSPENDED ? (
        <SuspendedSellerOrders vendorId={vendor.id} />
      ) : null}
      <div className={profile.gridTwoCols}>
        <VendorStoreOverviewCard vendor={vendor} inviting={inviting} />
        <VendorAccountCard vendor={vendor} onChanged={onChanged} />
      </div>
      <AdminVendorWorkspaceLinks vendorId={vendor.id} />
      <div className={panel.card}>
        <RecordDetailRelations
          record={vendor as unknown as Record<string, unknown>}
          limit={CATEGORIES_SHOWN}
        />
      </div>
    </div>
  );
}
