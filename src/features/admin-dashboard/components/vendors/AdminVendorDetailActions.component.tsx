"use client";

import { Check, CircleX } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { VENDOR_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useAdminVendorDetailActions } from "../../hooks/vendors/useAdminVendorDetailActions.hook";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { RestrictAction } from "../controls/RestrictAction.component";
import { AdminApproveVendorAction } from "./AdminApproveVendorAction.component";
import { VendorKycDocumentsMenuAction } from "./VendorKycDocumentsMenuAction.component";
import { SuspendVendorAction } from "./SuspendVendorAction.component";

interface AdminVendorDetailActionsProps {
  vendorId: string;
  vendorName: string;
  status: string;
  kycComplete: boolean;
  restricted: boolean;
  onRefresh: () => void;
}

/**
 * The store page's review and status buttons. Approve is the Pending review tab's own dialog (commission rate,
 * disabled until KYC is complete). Restrict only means something for a store that can sell, so it is offered
 * for an approved store; a restriction already in place can always be lifted.
 */
export function AdminVendorDetailActions({
  vendorId,
  vendorName,
  status,
  kycComplete,
  restricted,
  onRefresh,
}: AdminVendorDetailActionsProps) {
  const actions = useAdminVendorDetailActions(vendorId, onRefresh);
  const approved = status === VENDOR_STATUS.APPROVED;

  return (
    <>
      <VendorKycDocumentsMenuAction
        vendorId={vendorId}
        vendorName={vendorName}
      />

      {actions.canManage && (restricted || approved) ? (
        <RestrictAction
          kind="vendor"
          id={vendorId}
          name={vendorName}
          restricted={restricted}
          onDone={onRefresh}
        />
      ) : null}

      {actions.canApprove && status === VENDOR_STATUS.PENDING ? (
        <>
          <AdminApproveVendorAction
            vendorName={formatLabel(LABELS.confirmApproveVendorBody, {
              name: vendorName,
            })}
            onApprove={actions.approve}
            disabled={!kycComplete}
            disabledHint={kycComplete ? undefined : LABELS.kycApproveBlocked}
          />
          <AdminConfirmAction
            label={LABELS.reject}
            icon={CircleX}
            dialogVariant="danger"
            tone="danger"
            title={LABELS.confirmRejectVendorTitle}
            description={formatLabel(LABELS.confirmRejectVendorBody, {
              name: vendorName,
            })}
            confirmLabel={LABELS.reject}
            requireReason
            reasonLabel={LABELS.rejectionNote}
            reasonHint={LABELS.enterRejectionNote}
            onConfirm={actions.reject}
          />
        </>
      ) : null}

      {actions.canManage && approved ? (
        <SuspendVendorAction
          vendorId={vendorId}
          vendorName={vendorName}
          onDone={onRefresh}
        />
      ) : null}

      {actions.canManage && status === VENDOR_STATUS.SUSPENDED ? (
        <AdminConfirmAction
          label={LABELS.unsuspend}
          icon={Check}
          dialogVariant="info"
          tone="success"
          title={LABELS.confirmUnsuspendVendorTitle}
          description={formatLabel(LABELS.confirmUnsuspendVendorBody, {
            name: vendorName,
          })}
          onConfirm={actions.unsuspend}
        />
      ) : null}
    </>
  );
}
