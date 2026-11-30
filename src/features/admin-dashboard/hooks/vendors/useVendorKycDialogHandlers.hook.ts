"use client";

import type { KycChecklistItem } from "@/features/vendors";
import type { VendorDocumentType } from "@/shared/constants/statuses";
import { useVendorKycDocumentsDialog } from "./useVendorKycDocumentsDialog.hook";

export function useVendorKycDialogHandlers(vendorId: string, open: boolean) {
  const dialogState = useVendorKycDocumentsDialog(vendorId, open);

  const handleOpenDoc = (documentId: string) => {
    void dialogState.openDocument(documentId);
  };

  const handleVerify = (item: KycChecklistItem) => {
    dialogState.setActiveItem(item);
    dialogState.setMode("verify");
  };

  const handleReject = (item: KycChecklistItem) => {
    dialogState.setActiveItem(item);
    dialogState.setMode("reject");
  };

  const handleUpload = (documentType: VendorDocumentType, url: string) => {
    void dialogState.runUpload(documentType, url);
  };

  return {
    ...dialogState,
    handleOpenDoc,
    handleVerify,
    handleReject,
    handleUpload,
  };
}
