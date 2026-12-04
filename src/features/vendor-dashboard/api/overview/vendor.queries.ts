import { useQuery } from "@tanstack/react-query";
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

export function useVendorSummary(targetVendorId?: string) {
  return useQuery({
    queryKey: targetVendorId
      ? [...vendorKeys.summary(), targetVendorId]
      : vendorKeys.summary(),
    queryFn: () => vendorApi.summary(targetVendorId),
  });
}

export function useVendorAnalytics(targetVendorId?: string) {
  const ownVendorId = useAuthStore((s) => s.currentUser?.vendorId);
  const vendorId = targetVendorId ?? ownVendorId;
  return useQuery({
    queryKey: [
      ...vendorKeys.analytics(),
      targetVendorId ? "admin" : "self",
      vendorId,
    ],
    queryFn: () => vendorApi.analytics(targetVendorId),
    enabled: Boolean(vendorId),
  });
}

export function useVendorLowStock(limit: number, targetVendorId?: string) {
  return useQuery({
    queryKey: [...vendorKeys.lowStock(), limit, targetVendorId] as const,
    queryFn: () => vendorApi.lowStock({ limit, vendorId: targetVendorId }),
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
