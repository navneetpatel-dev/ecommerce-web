export interface SearchProductsRouteParams {
  q: string;
  page?: number;
  limit?: number;
  categoryId?: string;
  vendorId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  rating?: number;
  sort?: string;
  /** The category's filters: filterKey → values. */
  attrs?: Record<string, string[]>;
}

/** Frontend discovery/misc API path builders — must stay aligned with backend mounts under `/api`. */
export const searchRoutes = {
  root: "/api/search",
  autocomplete: (term: string) =>
    `/api/search/autocomplete?q=${encodeURIComponent(term)}`,
  query: (params: SearchProductsRouteParams) => {
    const sp = new URLSearchParams();
    sp.set("q", params.q);
    if (params.page) sp.set("page", String(params.page));
    if (params.limit) sp.set("limit", String(params.limit));
    if (params.categoryId) sp.set("categoryId", params.categoryId);
    if (params.vendorId) sp.set("vendorId", params.vendorId);
    if (params.minPrice != null) sp.set("minPrice", String(params.minPrice));
    if (params.maxPrice != null) sp.set("maxPrice", String(params.maxPrice));
    if (params.inStock) sp.set("inStock", "true");
    if (params.rating != null) sp.set("rating", String(params.rating));
    if (params.sort) sp.set("sort", params.sort);
    for (const [key, values] of Object.entries(params.attrs ?? {})) {
      for (const value of values) sp.append(key, value);
    }
    return `/api/search?${sp.toString()}`;
  },
} as const;

export const newsletterRoutes = {
  subscribe: "/api/newsletter/subscribe",
  confirm: "/api/newsletter/confirm",
} as const;

export const contactRoutes = {
  send: "/api/contact",
} as const;

export const webVitalsRoutes = {
  record: "/api/web-vitals",
  summary: "/api/web-vitals/summary",
} as const;
