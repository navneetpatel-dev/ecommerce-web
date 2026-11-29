import { useQuery, useQueryClient } from "@tanstack/react-query";
import { searchApi } from "@/features/search";
import {
  productsApi,
  type ProductFilters,
  type ProductListResponse,
} from "./products.api";
import { RELEVANCE_SORT } from "../../constants/listing/searchSort";

export const productKeys = {
  all: ["products"] as const,
  list: (filters: ProductFilters) =>
    [...productKeys.all, "list", filters] as const,
  detail: (idOrSlug: string) =>
    [...productKeys.all, "detail", idOrSlug] as const,
  /** Authenticated caller's server-backed recently-viewed history. */
  recentlyViewed: () => [...productKeys.all, "recently-viewed"] as const,
  /** Precomputed "frequently bought together" rail for one product. */
  frequentlyBoughtTogether: (productId: string) =>
    [...productKeys.all, "frequently-bought-together", productId] as const,
  gstPreview: (
    categoryId: string,
    price: number,
    compareAtPrice?: number,
    variantPrices?: number[],
  ) =>
    [
      ...productKeys.all,
      "gst-preview",
      categoryId,
      price,
      compareAtPrice,
      variantPrices?.join(","),
    ] as const,
};

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function fetchProduct(idOrSlug: string) {
  return UUID_RE.test(idOrSlug)
    ? productsApi.detail(idOrSlug)
    : productsApi.detailBySlug(idOrSlug);
}

/**
 * The shop's product list (team screens call `productsApi.list` themselves). A search term routes
 * to the ranked full-text `GET /api/search`; both take the same filters and answer in the same
 * shape, so the listing page and grid don't need to branch.
 */
function fetchProductList(
  filters: ProductFilters,
): Promise<ProductListResponse> {
  const term = filters.search?.trim();
  if (term) {
    return searchApi.search({
      q: term,
      page: filters.page,
      limit: filters.limit,
      categoryId: filters.categoryId,
      vendorId: filters.vendorId,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      inStock: filters.inStock,
      rating: filters.rating,
      sort: filters.sort,
      attrs: filters.attrs,
    });
  }
  const sort = filters.sort === RELEVANCE_SORT ? undefined : filters.sort;
  return productsApi.list({ ...filters, sort, view: "shop" });
}

export function useProduct(
  idOrSlug: string,
  options: { enabled?: boolean } = {},
) {
  return useQuery({
    queryKey: productKeys.detail(idOrSlug),
    queryFn: () => fetchProduct(idOrSlug),
    enabled: !!idOrSlug && (options.enabled ?? true),
    staleTime: 1000 * 60,
  });
}

export function useProductList(
  filters: ProductFilters,
  options: { enabled?: boolean } = {},
) {
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => fetchProductList(filters),
    placeholderData: (prev) => prev,
    enabled: options.enabled ?? true,
    staleTime: 1000 * 30,
  });
}

/** Authenticated-only. Server-backed recently-viewed history — the guest fallback is localStorage. */
export function useRecentlyViewedQuery(enabled: boolean) {
  return useQuery({
    queryKey: productKeys.recentlyViewed(),
    queryFn: () => productsApi.recentlyViewed(),
    enabled,
    staleTime: 1000 * 60,
  });
}

/** Public. Precomputed "frequently bought together" products for the PDP rail. */
export function useFrequentlyBoughtTogether(
  productId: string,
  options: { enabled?: boolean } = {},
) {
  return useQuery({
    queryKey: productKeys.frequentlyBoughtTogether(productId),
    queryFn: () => productsApi.frequentlyBoughtTogether(productId),
    enabled: !!productId && (options.enabled ?? true),
    staleTime: 1000 * 60,
  });
}

/** Vendor form: what customers will pay (GST included) for the entered pre-GST price. */
export function useGstPricePreview(
  categoryId: string,
  price: number,
  compareAtPrice?: number,
  variantPrices?: number[],
) {
  return useQuery({
    queryKey: productKeys.gstPreview(
      categoryId,
      price,
      compareAtPrice,
      variantPrices,
    ),
    queryFn: () =>
      productsApi.gstPreview(categoryId, price, compareAtPrice, variantPrices),
    enabled: Boolean(categoryId) && Number.isFinite(price) && price >= 1,
    staleTime: 1000 * 60,
    placeholderData: (previous) => previous,
  });
}

export function usePrefetchProduct() {
  const queryClient = useQueryClient();
  return (idOrSlug: string) => {
    queryClient.prefetchQuery({
      queryKey: productKeys.detail(idOrSlug),
      queryFn: () => fetchProduct(idOrSlug),
    });
  };
}
