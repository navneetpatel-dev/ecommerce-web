"use client";

import { useState } from "react";
import {
  useSignedDocumentPreview,
  vendorsApi,
  type KycChecklistItem,
} from "@/features/vendors";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

export function useVendorKycDocumentPreview(
  items: KycChecklistItem[],
  setActionError: (error: string | null) => void,
) {
  const documentPreview = useSignedDocumentPreview();
  const [openingDocId, setOpeningDocId] = useState<string | null>(null);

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

  return { documentPreview, openingDocId, openDocument };
}
