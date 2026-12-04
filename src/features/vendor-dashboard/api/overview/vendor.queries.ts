import { useQuery } from "@tanstack/react-query";
import type { VendorAnalyticsFilters } from "@/shared/api/types";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { vendorApi } from "./vendor.api";

export type VendorProductFilters = {
  status?: string;
  search?: string;
  categoryId?: string;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
};

export const vendorKeys = {
  all: ["vendor"] as const,
  summary: () => [...vendorKeys.all, "summary"] as const,
  analytics: () => [...vendorKeys.all, "analytics"] as const,
  lowStock: () => [...vendorKeys.all, "low-stock"] as const,
  products: {
    all: ["vendor", "products"] as const,
    page: (vendorId: string, page: number, filters?: VendorProductFilters) =>
      [...vendorKeys.products.all, vendorId, page, filters] as const,
  },
  commissions: {
    all: ["vendor", "commissions"] as const,
    page: (page: number) => [...vendorKeys.commissions.all, page] as const,
  },
  payouts: {
    all: ["vendor", "payouts"] as const,
    vendor: (vendorId: string) =>
      [...vendorKeys.payouts.all, vendorId] as const,
  },
  suborders: {
    all: ["vendor", "suborders"] as const,
    page: (
      page: number,
      filters?: { status?: string; search?: string; vendorId?: string },
    ) => [...vendorKeys.suborders.all, page, filters] as const,
  },
  returns: {
    all: ["vendor", "returns"] as const,
    page: (page: number, filters?: { status?: string; search?: string }) =>
      [...vendorKeys.returns.all, page, filters] as const,
  },
};

export function useVendorSummary(
  targetVendorId?: string,
  options?: { enabled?: boolean },
) {
  const ownVendorId = useAuthStore((state) =>
    targetVendorId ? undefined : state.currentUser?.vendorId,
  );
  return useQuery({
    queryKey: [
      ...vendorKeys.summary(),
      targetVendorId ? "admin" : "self",
      targetVendorId ?? ownVendorId,
    ],
    queryFn: ({ signal }) => vendorApi.summary(targetVendorId, signal),
    enabled:
      Boolean(targetVendorId ?? ownVendorId) && (options?.enabled ?? true),
    staleTime: 60_000,
  });
}

export function useVendorAnalytics(
  targetVendorId?: string,
  filters?: VendorAnalyticsFilters,
  options?: { enabled?: boolean },
) {
  const ownVendorId = useAuthStore((s) => s.currentUser?.vendorId);
  const vendorId = targetVendorId ?? ownVendorId;
  return useQuery({
    queryKey: [
      ...vendorKeys.analytics(),
      targetVendorId ? "admin" : "self",
      vendorId,
      filters ?? {},
    ],
    queryFn: (ctx) =>
      filters || ctx?.signal
        ? vendorApi.analytics(targetVendorId, filters, ctx?.signal)
        : vendorApi.analytics(targetVendorId),
    placeholderData: (prev) => prev,
    staleTime: 60_000,
    enabled: Boolean(vendorId) && (options?.enabled ?? true),
  });
}

export function useVendorLowStock(limit: number, targetVendorId?: string) {
  const vendorId = useAuthStore(
    (state) => targetVendorId ?? state.currentUser?.vendorId,
  );
  return useQuery({
    queryKey: [
      ...vendorKeys.lowStock(),
      targetVendorId ? "admin" : "self",
      vendorId,
      limit,
    ],
    queryFn: () => vendorApi.lowStock({ limit, vendorId: targetVendorId }),
    enabled: Boolean(vendorId),
    staleTime: 60_000,
  });
}

export function useVendorProducts(page = 1, filters?: VendorProductFilters) {
  const vendorId = useAuthStore((s) => s.currentUser?.vendorId);
  return useQuery({
    queryKey: vendorKeys.products.page(vendorId ?? "", page, filters),
    queryFn: () => vendorApi.products(vendorId!, page, filters),
    enabled: Boolean(vendorId),
    placeholderData: (prev) => prev,
  });
}

export function useVendorCommissions(page = 1) {
  return useQuery({
    queryKey: vendorKeys.commissions.page(page),
    queryFn: () => vendorApi.commissions(page),
    placeholderData: (prev) => prev,
  });
}

export function useVendorPayouts() {
  const vendorId = useAuthStore((s) => s.currentUser?.vendorId);
  return useQuery({
    queryKey: vendorKeys.payouts.vendor(vendorId ?? ""),
    queryFn: () => vendorApi.payouts(vendorId!),
    enabled: Boolean(vendorId),
    placeholderData: (prev) => prev,
  });
}
