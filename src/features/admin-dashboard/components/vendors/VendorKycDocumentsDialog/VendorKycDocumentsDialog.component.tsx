"use client";

import { SignedDocumentImageViewer } from "@/features/vendors";
import { FileCheck2 } from "lucide-react";
import { ViewDetailsDialog } from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { KycChecklistItems } from "./KycChecklistItems.component";
import { KycConfirmDialogs } from "./KycConfirmDialogs.component";
import { useVendorKycDialogHandlers } from "../../../hooks/vendors/useVendorKycDialogHandlers.hook";
import { vendorKycDocumentsDialogStyles as styles } from "../../../styles/vendors/vendorKycDocumentsDialog.styles";

interface VendorKycDocumentsDialogProps {
  vendorId: string;
  vendorName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VendorKycDocumentsDialog({
  vendorId,
  vendorName,
  open,
  onOpenChange,
}: VendorKycDocumentsDialogProps) {
  const {
    documentPreview,
    items,
    isComplete,
    loading,
    error,
    mode,
    activeItem,
    reason,
    setReason,
    submitting,
    actionError,
    openingDocId,
    uploadingType,
    reload,
    closeConfirm,
    runVerify,
    runReject,
    handleOpenDoc,
    handleVerify,
    handleReject,
    handleUpload,
  } = useVendorKycDialogHandlers(vendorId, open);

  const dialogSubtitle = `${vendorName} · ${
    isComplete ? LABELS.kycChecklistComplete : LABELS.kycChecklistIncomplete
  }`;

  const loadingText = loading ? (
    <div className="space-y-3 py-2" data-testid="kyc-loading-skeleton">
      <Skeleton className="h-14 w-full rounded-md" />
      <Skeleton className="h-14 w-full rounded-md" />
      <Skeleton className="h-14 w-full rounded-md" />
    </div>
  ) : null;

  const errorText =
    !loading && error ? (
      <p role="alert" className={styles.errorText}>
        {error}
      </p>
    ) : null;

  const actionErrorText = actionError ? (
    <p role="alert" className={styles.actionErrorText}>
      {actionError}
    </p>
  ) : null;

  const emptyText =
    !loading && !error && items.length === 0 ? (
      <p className={styles.emptyText}>{LABELS.noKycDocuments}</p>
    ) : null;

  const checklistContent =
    !loading && !error && items.length > 0 ? (
      <KycChecklistItems
        vendorId={vendorId}
        items={items}
        openingDocId={openingDocId}
        uploadingType={uploadingType}
        onOpenDocument={handleOpenDoc}
        onVerify={handleVerify}
        onReject={handleReject}
        onUpload={handleUpload}
        onExpiryChanged={reload}
      />
    ) : null;

  return (
    <>
      <ViewDetailsDialog
        open={open}
        onOpenChange={onOpenChange}
        icon={FileCheck2}
        title={LABELS.kycChecklist}
        description={dialogSubtitle}
        size="xl"
        hideFooter
      >
        {loadingText}
        {errorText}
        {actionErrorText}
        {emptyText}
        {checklistContent}
      </ViewDetailsDialog>

      <SignedDocumentImageViewer preview={documentPreview} />
      <KycConfirmDialogs
        vendorName={vendorName}
        mode={mode}
        activeItem={activeItem}
        reason={reason}
        onReasonChange={setReason}
        submitting={submitting}
        onClose={closeConfirm}
        onVerify={runVerify}
        onReject={runReject}
      />
    </>
  );
}
