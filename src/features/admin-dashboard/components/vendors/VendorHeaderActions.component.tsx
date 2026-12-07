"use client";

import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { RestrictAction } from "../controls/RestrictAction.component";
import { ImpersonateUserButton } from "../users/ImpersonateUserButton.component";
import { AdminVendorDetailActions } from "./AdminVendorDetailActions.component";

interface VendorHeaderActionsProps {
  vendorId: string;
  vendorName: string;
  status: string;
  restricted: boolean;
  ownerId: string | undefined;
  onRefresh: () => void;
}

/** A store's header buttons: the existing review actions, restrict mode, and logging in as the owner. */
export function VendorHeaderActions({
  vendorId,
  vendorName,
  status,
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
      <RestrictAction
        kind="vendor"
        id={vendorId}
        name={vendorName}
        restricted={restricted}
        onDone={onRefresh}
      />
      <AdminVendorDetailActions
        vendorId={vendorId}
        vendorName={vendorName}
        status={status}
        onRefresh={onRefresh}
      />
    </>
  );
}
