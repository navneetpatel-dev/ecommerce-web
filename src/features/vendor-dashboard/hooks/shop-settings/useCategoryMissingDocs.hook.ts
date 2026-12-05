"use client";

import { useEffect, useState } from "react";
import { vendorsApi } from "@/features/vendors";
import type {
  VendorDocumentType,
  VendorEntityType,
} from "@/shared/constants/statuses";

interface UseCategoryMissingDocsOptions {
  vendorId: string;
  entityType: VendorEntityType | null;
  categoryIds: string[];
  checklistKey: number;
  onBehalf?: boolean;
}

export function useCategoryMissingDocs({
  vendorId,
  entityType,
  categoryIds,
  checklistKey,
  onBehalf,
}: UseCategoryMissingDocsOptions) {
  const [requiredDocs, setRequiredDocs] = useState<VendorDocumentType[]>([]);
  const [providedDocs, setProvidedDocs] = useState<Set<VendorDocumentType>>(
    () => new Set(),
  );
  const [checklistIncomplete, setChecklistIncomplete] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!vendorId) return;
    let active = true;
    const fetchChecklist = onBehalf
      ? vendorsApi.getKycChecklist(vendorId)
      : vendorsApi.getMyKycChecklist();

    fetchChecklist
      .then((res) => {
        if (!active) return;
        const provided = new Set<VendorDocumentType>();
        for (const item of res.items) {
          if (item.status === "VERIFIED" || item.status === "PENDING_REVIEW") {
            provided.add(item.documentType);
          }
        }
        setProvidedDocs(provided);
        setChecklistIncomplete(!res.isComplete);
      })
      .catch(() => {
        if (!active) return;
        setProvidedDocs(new Set());
      });

    return () => {
      active = false;
    };
  }, [vendorId, checklistKey, onBehalf]);

  useEffect(() => {
    if (!entityType || categoryIds.length === 0) {
      return;
    }
    let active = true;
    const timer = window.setTimeout(() => {
      setLoading(true);
      vendorsApi
        .previewRequiredDocuments(entityType, categoryIds)
        .then((res) => {
          if (active) setRequiredDocs(res.requiredDocumentTypes);
        })
        .catch(() => {
          if (active) setRequiredDocs([]);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 150);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [entityType, categoryIds]);

  const missingDocs =
    entityType && categoryIds.length > 0
      ? requiredDocs.filter((docType) => !providedDocs.has(docType))
      : [];

  return {
    missingDocs,
    checklistIncomplete,
    loading,
  };
}
