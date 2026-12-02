"use client";
import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { vendorsApi } from "@/features/vendors";
import type { InfiniteSingleSelectPageQuery } from "@/shared/components/InfiniteSingleSelect";
export function useImportVendor(value: string) {
  const selected = useQuery({
    queryKey: ["product-import-vendor", value],
    enabled: !!value,
    queryFn: () => vendorsApi.directory({ id: value, page: 1, limit: 1 }),
  });
  const item = selected.data?.items[0];
  const fetchPage = useCallback(
    async (query: InfiniteSingleSelectPageQuery) => {
      const result = await vendorsApi.directory(query);
      return {
        items: result.items.map((vendor) => ({
          id: vendor.id,
          label: vendor.businessName,
        })),
        page: result.page,
        totalPages: result.totalPages,
        total: result.total,
      };
    },
    [],
  );
  return {
    fetchPage,
    pinnedOption: item ? { id: item.id, label: item.businessName } : null,
  };
}
