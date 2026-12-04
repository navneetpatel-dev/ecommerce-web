import { postIdempotently } from "@/shared/api/client/idempotentWrite";
import { apiClient } from "@/shared/api/client/client";
import { postFile } from "@/shared/api/client/postFile";
import {
  unwrapPaginatedList,
  buildSearchParams,
  type PaginatedList,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import type {
  ProductListItem,
  ProductDetail,
  ProductVariant,
  ProductImage,
} from "@/shared/api/types";
import type { ProductWriteBody } from "../../schemas/listing-form/products.schema";
import type {
  BulkImportRowResult,
  CategoryPickerItem,
  GstPricePreview,
  ProductFilters,
  ProductListResponse,
  VariantWriteBody,
} from "./products.api.types";
export type {
  BulkImportRowResult,
  CategoryPickerItem,
  GstPricePreview,
  ProductFilters,
  ProductListResponse,
  VariantWriteBody,
} from "./products.api.types";

export const productsApi = {
  list: async (filters: ProductFilters): Promise<ProductListResponse> => {
    const params = buildSearchParams({
      categoryId: filters.categoryId,
      vendorId: filters.vendorId,
      search: filters.search,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      rating: filters.rating,
      inStock: filters.inStock ? true : undefined,
      sort: filters.sort,
      page: filters.page,
      limit: filters.limit,
      status: filters.status,
      includeDescendants: filters.includeDescendants ? true : undefined,
      excludeProductId: filters.excludeProductId,
      view: filters.view,
    });
    if (filters.attrs) {
      for (const [key, values] of Object.entries(filters.attrs)) {
        for (const value of values) params.append(key, value);
      }
    }
    const query = params.toString();
    const res = await apiClient.getWithResponse<ProductListItem[]>(
      API.products.list(query),
    );
    return unwrapPaginatedList(res);
  },
  publicDetail: (id: string) =>
    apiClient.get<ProductDetail>(`${API.products.detail(id)}?view=shop`),
  detail: (slugOrId: string) =>
    apiClient.get<ProductDetail>(API.products.detail(slugOrId)),
  /** Vendor/admin. The GST-inclusive price customers see for a pre-GST price. */
  gstPreview: (
    categoryId: string,
    price: number,
    compareAtPrice?: number,
    variantPrices?: number[],
  ) =>
    apiClient.get<GstPricePreview>(
      API.products.gstPreview(
        buildSearchParams({
          categoryId,
          price,
          compareAtPrice,
          variantPrices: variantPrices?.length
            ? variantPrices.join(",")
            : undefined,
        }).toString(),
      ),
    ),
  /** Vendor/admin: one page of the category picker (the tree, or a search), or one category by id. */
  categoryPicker: async (params: {
    parentId?: string;
    page: number;
    limit: number;
    search?: string;
    id?: string;
  }): Promise<PaginatedList<CategoryPickerItem>> => {
    const res = await apiClient.getWithResponse<CategoryPickerItem[]>(
      API.categories.picker(buildSearchParams(params).toString()),
    );
    return unwrapPaginatedList(res);
  },
  detailBySlug: (slug: string) =>
    apiClient.get<ProductDetail>(API.products.bySlug(slug)),
  /** Authenticated-only. Upserts a view so a repeat view refreshes recency instead of duplicating. */
  trackRecentlyViewed: (productId: string) =>
    apiClient.post<void>(API.products.recentlyViewed, { productId }),
  /** Authenticated-only. Caller's most recently viewed products, newest first. */
  recentlyViewed: () =>
    apiClient.get<ProductListItem[]>(API.products.recentlyViewed),
  /** Public. Precomputed "frequently bought together" products for the given product, ranked by score. */
  frequentlyBoughtTogether: (productId: string) =>
    apiClient.get<ProductListItem[]>(
      API.products.frequentlyBoughtTogether(productId),
    ),
  create: (body: ProductWriteBody, key?: string) =>
    postIdempotently<ProductDetail>(API.products.list(), body, key),
  /** Admin: list a draft product for an approved vendor. */
  createOnBehalf: (
    vendorId: string | undefined,
    product: ProductWriteBody,
    key?: string,
  ) =>
    postIdempotently<ProductDetail>(
      API.products.onBehalf,
      { vendorId, product },
      key,
    ),
  /** Admin: submit a platform-listed product, recording how the vendor agreed. */
  submitOnBehalf: (id: string, consentNote: string) =>
    apiClient.post<ProductDetail>(API.products.submitOnBehalf(id), {
      consentNote,
    }),
  /** Vendor-scoped CSV bulk import — one row per product, text/numeric fields only. */
  bulkImport: (file: File) =>
    postFile<BulkImportRowResult[]>(API.products.bulkImport, file),
  /** Vendor: take an approved listing off sale, and put it back. */
  pause: (id: string) =>
    apiClient.post<ProductDetail>(API.products.pause(id), {}),
  resume: (id: string) =>
    apiClient.post<ProductDetail>(API.products.resume(id), {}),
  update: (
    id: string,
    body: Partial<ProductWriteBody> & {
      changeReason?: string;
      sendForReview?: boolean;
    },
  ) => apiClient.patch<ProductDetail>(API.products.detail(id), body),
  delete: (id: string) => apiClient.delete(API.products.detail(id)),
  submitForApproval: (id: string) =>
    apiClient.post<{ message: string }>(API.products.submit(id), {}),
  addVariant: (productId: string, body: VariantWriteBody, key?: string) =>
    postIdempotently<ProductVariant>(
      API.products.variants(productId),
      body,
      key,
    ),
  updateVariant: (variantId: string, body: Partial<VariantWriteBody>) =>
    apiClient.patch<ProductVariant>(API.products.variant(variantId), body),
  deleteVariant: (variantId: string) =>
    apiClient.delete(API.products.variant(variantId)),
  addImage: (
    productId: string,
    body: { url: string; isPrimary?: boolean; variantId?: string | null },
    key?: string,
  ) =>
    postIdempotently<ProductImage>(API.products.images(productId), body, key),
  replaceImage: (
    imageId: string,
    body: { url?: string; isPrimary?: boolean; variantId?: string | null },
  ) => apiClient.patch<ProductImage>(API.products.image(imageId), body),
  deleteImage: (imageId: string) =>
    apiClient.delete(API.products.image(imageId)),
  setPrimaryImage: (imageId: string) =>
    apiClient.patch<{ message: string }>(
      API.products.imagePrimary(imageId),
      {},
    ),
};
