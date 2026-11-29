/** Frontend catalog API path builders — must stay aligned with backend mounts under `/api`. */
export const productsRoutes = {
  list: (query = "") => `/api/products${query ? `?${query}` : ""}`,
  detail: (id: string) => `/api/products/${id}`,
  bySlug: (slug: string) => `/api/products/slug/${slug}`,
  recentlyViewed: "/api/products/recently-viewed",
  frequentlyBoughtTogether: (id: string) =>
    `/api/products/${id}/frequently-bought-together`,
  bulkImport: "/api/products/bulk-import",
  gstPreview: (query: string) => `/api/products/gst-preview?${query}`,
  approve: (id: string) => `/api/products/${id}/approve`,
  reject: (id: string) => `/api/products/${id}/reject`,
  archive: (id: string) => `/api/products/${id}/archive`,
  unarchive: (id: string) => `/api/products/${id}/unarchive`,
  reviewChanges: (id: string) => `/api/products/${id}/review-changes`,
  submit: (id: string) => `/api/products/${id}/submit`,
  pause: (id: string) => `/api/products/${id}/pause`,
  resume: (id: string) => `/api/products/${id}/resume`,
  onBehalf: "/api/products/on-behalf",
  submitOnBehalf: (id: string) => `/api/products/${id}/submit-on-behalf`,
  variants: (productId: string) => `/api/products/${productId}/variants`,
  variant: (variantId: string) => `/api/products/variants/${variantId}`,
  images: (productId: string) => `/api/products/${productId}/images`,
  image: (imageId: string) => `/api/products/images/${imageId}`,
  imagePrimary: (imageId: string) => `/api/products/images/${imageId}/primary`,
} as const;

export const categoriesRoutes = {
  picker: (query = "") => `/api/categories/picker${query ? `?${query}` : ""}`,
  list: "/api/categories",
  detail: (id: string) => `/api/categories/${id}`,
  resolve: (path: string) =>
    `/api/categories/resolve?path=${encodeURIComponent(path)}`,
  facets: (idOrSlug: string, query = "") =>
    `/api/categories/${idOrSlug}/facets${query ? `?${query}` : ""}`,
  productCount: (id: string) => `/api/categories/${id}/product-count`,
  variantOptions: (id: string) => `/api/categories/${id}/variant-options`,
  admin: (query = "") => `/api/categories/admin${query ? `?${query}` : ""}`,
  adminDetail: (id: string) => `/api/categories/admin/${id}`,
  impact: (id: string) => `/api/categories/admin/${id}/impact`,
  move: (id: string) => `/api/categories/${id}/move`,
  reorder: "/api/categories/reorder",
  rateImpact: (query: string) => `/api/categories/rate-impact?${query}`,
  attributes: (categoryId: string) =>
    `/api/categories/${categoryId}/attributes`,
  attribute: (categoryId: string, attributeId: string) =>
    `/api/categories/${categoryId}/attributes/${attributeId}`,
  attributesReorder: (categoryId: string) =>
    `/api/categories/${categoryId}/attributes/reorder`,
} as const;
