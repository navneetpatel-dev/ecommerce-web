"use client";

import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ImpersonateUserButton } from "../users/ImpersonateUserButton.component";
import { AdminVendorDetailActions } from "./AdminVendorDetailActions.component";

interface VendorHeaderActionsProps {
  vendorId: string;
  vendorName: string;
  status: string;
  kycComplete: boolean;
  restricted: boolean;
  ownerId: string | undefined;
  onRefresh: () => void;
}

/** A store's header buttons: the existing review actions, restrict mode, and logging in as the owner. */
export function VendorHeaderActions({
  vendorId,
  vendorName,
  status,
  kycComplete,
  restricted,
  ownerId,
  onRefresh,
}: VendorHeaderActionsProps) {
  return (
    <>
      {ownerId ? (
        <ImpersonateUserButton
          userId={ownerId}
          label={adminCustomerControlsLabels.impersonate.asOwner}
        />
      ) : null}
      <AdminVendorDetailActions
        vendorId={vendorId}
        vendorName={vendorName}
        status={status}
        kycComplete={kycComplete}
        restricted={restricted}
        onRefresh={onRefresh}
      />
    </>
  );
}
