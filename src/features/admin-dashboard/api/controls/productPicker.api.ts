import { apiClient } from "@/shared/api/client/client";
import {
  buildSearchParams,
  unwrapPaginatedList,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import type { ProductVariant } from "@/shared/api/types";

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
  detail: (id: string) =>
    apiClient.get<PickableProductDetail>(API.products.detail(id)),
};
