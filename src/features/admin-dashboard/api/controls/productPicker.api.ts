import { apiClient } from "@/shared/api/client/client";
import {
  buildSearchParams,
  unwrapPaginatedList,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import type { ProductVariant } from "@/shared/api/types";
import type {
  InfiniteMultiSelectPageQuery,
  InfiniteMultiSelectPageResult,
} from "@/shared/components/InfiniteMultiSelect";

export interface PickableProduct {
  id: string;
  name: string;
}

export interface PickableProductDetail extends PickableProduct {
  variants: ProductVariant[];
}

/** Finding something to put in a customer's cart: only what is on sale, so every pick can be bought. */
export const productPickerApi = {
  search: async (search: string): Promise<PickableProduct[]> =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<PickableProduct[]>(
        API.products.list(
          buildSearchParams({ view: "shop", search, limit: 8 }).toString(),
        ),
      ),
    ).items,
  searchPage: async ({
    page,
    limit,
    search,
  }: InfiniteMultiSelectPageQuery): Promise<InfiniteMultiSelectPageResult> => {
    const result = unwrapPaginatedList(
      await apiClient.getWithResponse<PickableProduct[]>(
        API.products.list(
          buildSearchParams({
            view: "shop",
            search: search?.trim() || undefined,
            page,
            limit,
          }).toString(),
        ),
      ),
    );
    return {
      items: result.items.map((item) => ({ id: item.id, label: item.name })),
      page: result.page,
      totalPages: result.totalPages,
      total: result.total,
    };
  },
  detail: (id: string) =>
    apiClient.get<PickableProductDetail>(API.products.detail(id)),
};
