import type { AnalyticsPortal } from "@/shared/api/types";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { useQuery } from "@tanstack/react-query";
import type { AdminAnalyticsFilters } from "@/shared/api/types";
import { adminApi } from "./admin.api";
import { vendorsApi } from "@/features/vendors";
import { DEFAULT_PAGE_LIMIT } from "@/shared/constants/pagination/pagination";

export type AdminCouponFilters = {
  search?: string;
  status?: string;
  vendorId?: string;
  type?: string;
  batchId?: string;
  excludeBatches?: boolean;
};

export const adminKeys = {
  all: ["admin"] as const,
  dashboard: () => [...adminKeys.all, "dashboard"] as const,
  analytics: (filters?: AdminAnalyticsFilters) =>
    [...adminKeys.all, "analytics", filters ?? {}] as const,
  vendors: {
    all: ["admin", "vendors"] as const,
    pendingMeta: () => [...adminKeys.vendors.all, "pending", "meta"] as const,
  },
  products: {
    all: ["admin", "products"] as const,
    pendingMeta: () => [...adminKeys.products.all, "pending", "meta"] as const,
  },
  coupons: {
    all: ["admin", "coupons"] as const,
    page: (
      page: number,
      limit: number,
      vendorScoped?: boolean,
      filters?: AdminCouponFilters,
    ) =>
      [...adminKeys.coupons.all, page, limit, vendorScoped, filters] as const,
  },
  couponAnalytics: (couponId: string | null | undefined) =>
    [...adminKeys.all, "coupon-analytics", couponId] as const,
  couponBatches: ["admin", "coupon-batches"] as const,
};

export function useAdminDashboard() {
  return useQuery({
    queryKey: adminKeys.dashboard(),
    queryFn: () => adminApi.dashboard(),
  });
}

/** Lightweight fetch for tab badge counts (uses pagination total). */
export function usePendingVendors() {
  return useQuery({
    queryKey: adminKeys.vendors.pendingMeta(),
    queryFn: () => adminApi.pendingVendors({ page: 1, limit: 1 }),
  });
}

export function useAdminVendorsList() {
  return useQuery({
    queryKey: [...adminKeys.vendors.all, "list"],
    queryFn: () => vendorsApi.directory({ limit: 100 }),
    staleTime: 5 * 60 * 1000,
  });
}

export function usePendingProducts() {
  return useQuery({
    queryKey: adminKeys.products.pendingMeta(),
    queryFn: () => adminApi.pendingProducts({ page: 1, limit: 1 }),
  });
}

export function useAdminCoupons(
  page = 1,
  limit = DEFAULT_PAGE_LIMIT,
  vendorScoped?: boolean,
  filters?: AdminCouponFilters,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: adminKeys.coupons.page(page, limit, vendorScoped, filters),
    queryFn: () => adminApi.coupons({ page, limit, vendorScoped, ...filters }),
    placeholderData: (prev) => prev,
    enabled: options?.enabled,
  });
}

export function useAdminAnalytics(
  filters?: AdminAnalyticsFilters,
  options?: { enabled?: boolean; portal?: AnalyticsPortal },
) {
  const portal = options?.portal ?? "platform";
  const vendorId = useAuthStore((state) =>
    portal === "vendor" ? state.currentUser?.vendorId : undefined,
  );
  const scope = portal === "vendor" ? (vendorId ?? null) : "platform";
  return useQuery({
    queryKey: [...adminKeys.analytics(filters), scope] as const,
    queryFn: ({ signal }) => adminApi.analytics(filters, signal, portal),
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[previousQuery.queryKey.length - 2] === scope
        ? previous
        : undefined,
    staleTime: 60_000,
    enabled:
      (options?.enabled ?? true) &&
      (portal === "platform" || Boolean(vendorId)),
  });
}
