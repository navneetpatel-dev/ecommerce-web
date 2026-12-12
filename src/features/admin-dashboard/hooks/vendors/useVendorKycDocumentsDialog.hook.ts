"use client";

import { useSignedDocumentPreview } from "@/features/vendors";
import { useCallback, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { LABELS } from "@/shared/constants/labels";
import type { VendorDocumentType } from "@/shared/constants/statuses";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import {
  vendorKeys,
  vendorsApi,
  type KycChecklistItem,
} from "@/features/vendors";
import { adminKeys } from "../../api/analytics/admin.queries";

export type VendorKycConfirmMode = "verify" | "reject" | null;

/** Owns the admin vendor-KYC-review dialog's checklist data + verify/reject actions. */
export function useVendorKycDocumentsDialog(vendorId: string, open: boolean) {
  const queryClient = useQueryClient();
  const [items, setItems] = useState<KycChecklistItem[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  // Starts loading when opened at once (the KYC tab), so "No documents" never flashes before the first answer.
  const [loading, setLoading] = useState(open);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<VendorKycConfirmMode>(null);
  const [activeItem, setActiveItem] = useState<KycChecklistItem | null>(null);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [actionError, setActionError] = useState<string | null>(null);
  const [openingDocId, setOpeningDocId] = useState<string | null>(null);
  const [uploadingType, setUploadingType] = useState<VendorDocumentType | null>(
    null,
  );

  const load = useCallback(() => {
    return vendorsApi
      .getKycChecklist(vendorId)
      .then((checklist) => {
        setError(null);
        setItems(checklist.items);
        setIsComplete(checklist.isComplete);
      })
      .catch((err) => {
        setError(getApiErrorMessage(err, LABELS.couldNotLoadKycChecklist));
        setItems([]);
      })
      .finally(() => setLoading(false));
  }, [vendorId]);

  useEffect(() => {
    if (!open) return;
    void load();
  }, [open, load]);

  /** Loads the checklist again (after a document's expiry changes, or to retry). */
  const reload = () => {
    setLoading(true);
    void load();
  };

  /**
   * A decision or upload can complete the KYC checklist, which unlocks Approve on the store page and changes the
   * Pending review list, so both are refreshed with the checklist.
   */
  const refreshAfterChange = async () => {
    setLoading(true);
    void queryClient.invalidateQueries({ queryKey: vendorKeys.byId(vendorId) });
    void queryClient.invalidateQueries({ queryKey: adminKeys.vendors.all });
    await load();
  };

  // Re-arm the spinner while the dialog is closed so the next open starts
  // fresh (during render — keeps `load` free of synchronous setState).
  const [syncedOpen, setSyncedOpen] = useState(open);
  if (open !== syncedOpen) {
    setSyncedOpen(open);
    if (!open) {
      setLoading(true);
      setError(null);
    }
  }

  const documentPreview = useSignedDocumentPreview();

  const openDocument = async (documentId: string) => {
    setOpeningDocId(documentId);
    setActionError(null);
    const opener = document.activeElement;
    try {
      const { url } = await vendorsApi.getDocumentViewUrl(documentId);
      const originalUrl = items.find(
        (item) => item.documentId === documentId,
      )?.url;
      documentPreview.openDocument(documentId, url, originalUrl, opener);
    } catch (err) {
      setActionError(getApiErrorMessage(err, LABELS.couldNotOpenDocument));
    } finally {
      setOpeningDocId(null);
    }
  };

  const closeConfirm = () => {
    if (submitting) return;
    setMode(null);
    setActiveItem(null);
    setReason("");
  };

  /** Sends the verify or reject decision for the open document, then reloads the checklist. */
  const decide = async (send: (documentId: string) => Promise<unknown>) => {
    if (!activeItem?.documentId) return;
    setSubmitting(true);
    setActionError(null);
    try {
      await send(activeItem.documentId);
      closeConfirm();
      await refreshAfterChange();
    } catch (err) {
      setActionError(getApiErrorMessage(err, LABELS.couldNotLoadKycChecklist));
    } finally {
      setSubmitting(false);
    }
  };
  const runVerify = () => decide((id) => vendorsApi.verifyDocument(id));
  const runReject = async () => {
    if (reason.trim())
      await decide((id) => vendorsApi.rejectDocument(id, reason.trim()));
  };

  const runUpload = async (documentType: VendorDocumentType, url: string) => {
    setUploadingType(documentType);
    setActionError(null);
    try {
      await vendorsApi.uploadDocument(vendorId, { type: documentType, url });
      notifySuccess(LABELS.kycDocumentUploaded);
      await refreshAfterChange();
    } catch (err) {
      setActionError(getApiErrorMessage(err, LABELS.couldNotUploadKycDocument));
    } finally {
      setUploadingType(null);
    }
  };

  return {
    documentPreview,
    items,
    isComplete,
    loading,
    error,
    mode,
    setMode,
    activeItem,
    setActiveItem,
    reason,
    setReason,
    submitting,
    actionError,
    openingDocId,
    uploadingType,
    openDocument,
    reload,
    closeConfirm,
    runVerify,
    runReject,
    runUpload,
  };
}
