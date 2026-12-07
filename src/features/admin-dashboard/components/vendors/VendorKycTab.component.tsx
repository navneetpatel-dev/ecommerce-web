"use client";

import { useState } from "react";
import { FileCheck2 } from "lucide-react";
import { SignedDocumentImageViewer } from "@/features/vendors";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { useVendorKycDialogHandlers } from "../../hooks/vendors/useVendorKycDialogHandlers.hook";
import { AdminSectionCard } from "../controls/AdminSectionCard.component";
import { KycChecklistItems } from "./VendorKycDocumentsDialog/KycChecklistItems.component";
import { KycConfirmDialogs } from "./VendorKycDocumentsDialog/KycConfirmDialogs.component";

interface VendorKycTabProps {
  vendorId: string;
  vendorName: string;
}

/** The store's KYC/KYB documents: open, approve or reject each one with a note, and set when it expires. */
export function VendorKycTab({ vendorId, vendorName }: VendorKycTabProps) {
  // Changing an expiry date loads the checklist again by starting the list fresh.
  const [version, setVersion] = useState(0);
  const reload = () => setVersion((current) => current + 1);
  return (
    <VendorKycChecklist
      key={version}
      vendorId={vendorId}
      vendorName={vendorName}
      reload={reload}
    />
  );
}

function VendorKycChecklist({
  vendorId,
  vendorName,
  reload,
}: VendorKycTabProps & { reload: () => void }) {
  const state = useVendorKycDialogHandlers(vendorId, true);
  return (
    <AdminSectionCard
      id={`kyc-${vendorId}`}
      title={LABELS.kycChecklist}
      icon={FileCheck2}
      hint={
        state.isComplete
          ? LABELS.kycChecklistComplete
          : LABELS.kycChecklistIncomplete
      }
      error={state.error}
      errorFallback={LABELS.couldNotLoadKycChecklist}
      onRetry={reload}
    >
      {state.loading ? <Skeleton className={panel.skeletonLg} /> : null}
      {state.actionError ? (
        <p role="alert" className={panel.errorText}>
          {state.actionError}
        </p>
      ) : null}
      {!state.loading && !state.error && state.items.length === 0 ? (
        <div className={panel.emptyBox}>
          <div className={panel.emptyIconWrap}>
            <FileCheck2 className={panel.emptyIcon} aria-hidden />
          </div>
          <p className={panel.empty}>{LABELS.noKycDocuments}</p>
        </div>
      ) : null}
      {!state.loading && !state.error && state.items.length > 0 ? (
        <KycChecklistItems
          vendorId={vendorId}
          items={state.items}
          openingDocId={state.openingDocId}
          uploadingType={state.uploadingType}
          onOpenDocument={state.handleOpenDoc}
          onVerify={state.handleVerify}
          onReject={state.handleReject}
          onUpload={state.handleUpload}
          onExpiryChanged={reload}
        />
      ) : null}
      <SignedDocumentImageViewer preview={state.documentPreview} />
      <KycConfirmDialogs
        vendorName={vendorName}
        mode={state.mode}
        activeItem={state.activeItem}
        reason={state.reason}
        onReasonChange={state.setReason}
        submitting={state.submitting}
        onClose={state.closeConfirm}
        onVerify={state.runVerify}
        onReject={state.runReject}
      />
    </AdminSectionCard>
  );
}
