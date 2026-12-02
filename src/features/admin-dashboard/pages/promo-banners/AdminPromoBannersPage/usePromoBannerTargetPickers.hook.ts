"use client";

import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type {
  InfiniteSingleSelectOption,
  InfiniteSingleSelectPageQuery,
  InfiniteSingleSelectPageResult,
} from "@/shared/components/InfiniteSingleSelect";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import { createPageCache } from "@/shared/utils/infinite-single-select/pageCache";
import {
  pickerItemToCategory,
  productsApi,
  type CategoryOptionData,
} from "@/features/products";

const SELECTED_STALE_MS = 5 * 60 * 1000;
const productPageCache = createPageCache<InfiniteSingleSelectPageResult>();

export function usePromoBannerProductSelect({
  value,
  enabled,
}: {
  value: string;
  enabled: boolean;
}) {
  const { data: selectedOption } = useQuery<InfiniteSingleSelectOption | null>({
    queryKey: ["admin", "promo-banners", "product", value],
    queryFn: async () => {
      try {
        const product = await productsApi.detail(value);
        return {
          id: product.id,
          label: product.name,
          description:
            product.vendor?.businessName || product.brand || undefined,
        };
      } catch {
        return null;
      }
    },
    enabled: enabled && Boolean(value),
    staleTime: SELECTED_STALE_MS,
  });

  const pinnedOption = useMemo(() => selectedOption ?? null, [selectedOption]);

  const fetchPage = useCallback(
    async (
      query: InfiniteSingleSelectPageQuery,
    ): Promise<InfiniteSingleSelectPageResult> => {
      const cacheKey = `${query.search ?? ""}:${query.page}:${query.limit}`;
      const cached = productPageCache.get(cacheKey);
      if (cached) return cached;

      const res = await productsApi.list({
        page: query.page,
        limit: query.limit,
        search: query.search,
        status: PRODUCT_STATUS.LIVE,
      });

      const pageResult: InfiniteSingleSelectPageResult = {
        items: res.items.map((product) => ({
          id: product.id,
          label: product.name,
          description:
            product.vendor?.businessName || product.brand || undefined,
        })),
        page: res.page,
        totalPages: res.totalPages,
        total: res.total,
      };
      productPageCache.set(cacheKey, pageResult);
      return pageResult;
    },
    [],
  );

  return { fetchPage, pinnedOption };
}

export function usePromoBannerCategorySelected({
  value,
  enabled,
}: {
  value: string;
  enabled: boolean;
}) {
  const [picked, setPicked] = useState<CategoryOptionData | null>(null);

  const { data: fetched } = useQuery<CategoryOptionData | null>({
    queryKey: ["admin", "promo-banners", "category", value],
    queryFn: async () => {
      try {
        const res = await productsApi.categoryPicker({
          id: value,
          page: 1,
          limit: 1,
        });
        const item = res.items[0];
        return item ? pickerItemToCategory(item) : null;
      } catch {
        return null;
      }
    },
    enabled: enabled && Boolean(value) && picked?.id !== value,
    staleTime: SELECTED_STALE_MS,
  });

  const selected = !value
    ? null
    : picked?.id === value
      ? picked
      : (fetched ?? null);

  return { selected, setPicked };
}
