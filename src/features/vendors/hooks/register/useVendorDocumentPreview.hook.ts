"use client";

import { useQuery } from "@tanstack/react-query";
import { vendorsApi } from "../../api/directory/vendors.api";
import type { VendorEntityType } from "@/shared/constants/statuses";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";

/** Preview only settled inputs; query identity prevents late responses replacing newer selections. */
export function useVendorDocumentPreview(
  entityType: VendorEntityType,
  categoryIds: string[],
) {
  const categories = JSON.stringify([...new Set(categoryIds)].sort());
  const signature = JSON.stringify([entityType, categories]);
  const settled = useDebouncedValue(signature, 300);
  const waiting = signature !== settled;
  const enabled = Boolean(entityType) && categoryIds.length > 0;
  const query = useQuery({
    queryKey: ["vendor-document-preview", entityType, categories],
    queryFn: () =>
      vendorsApi.previewRequiredDocuments(
        entityType,
        JSON.parse(categories) as string[],
      ),
    enabled: enabled && !waiting,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const retryDocumentPreview = () => {
    void query.refetch();
  };
  return {
    requiredDocs:
      enabled && !waiting && !query.isError
        ? (query.data?.requiredDocumentTypes ?? [])
        : [],
    documentPreviewLoading:
      enabled && (waiting || query.isPending || query.isFetching),
    documentPreviewError: enabled && !waiting ? query.error : null,
    retryDocumentPreview,
  };
}
