import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import {
  inventoryApi,
  type LowStockInventoryRow,
} from "@/shared/api/inventory.api";
import {
  asClientPaginatedList,
  buildSearchParams,
  type PaginatedList,
} from "@/shared/api/client/pagination";
import type {
  VendorSummary,
  VendorAnalytics,
  VendorAnalyticsFilters,
  CommissionLedgerEntry,
  PayoutEntry,
} from "@/shared/api/types";
import type { VendorEntityType } from "@/shared/constants/statuses";
import { productsApi } from "@/features/products";
import { commissionsApi } from "@/features/admin-dashboard";

export type { LowStockInventoryRow };

export type VendorPayoutFrequency = "WEEKLY" | "BIWEEKLY" | "MONTHLY";

export type VendorBankDetails = {
  accountHolderName?: string | null;
  accountNumber?: string | null;
  ifscCode?: string | null;
  bankName?: string | null;
};

export type VendorShop = {
  id: string;
  businessName: string;
  returnShippingFee: number | null;
  logoUrl?: string | null;
  bannerUrl?: string | null;
  entityType?: VendorEntityType | null;
  categoryIds?: string[];
  status?: string;
  codEnabled?: boolean;
  payoutFrequency?: VendorPayoutFrequency | null;
  bankDetails?: VendorBankDetails | null;
  /** True while a new payout account waits for a Super Admin; payouts still go to the old one. */
  bankChangePending?: boolean;
};

export const vendorApi = {
  summary: (target?: string, signal?: AbortSignal) =>
    apiClient.get<VendorSummary>(
      target
        ? API.vendors.adminDashboardSummary(target)
        : API.vendors.dashboardSummary,
      { signal },
    ),
  analytics: (
    target?: string,
    filters?: VendorAnalyticsFilters,
    signal?: AbortSignal,
  ) => {
    const query = buildSearchParams({
      from: filters?.from,
      to: filters?.to,
      windowDays:
        filters?.from || filters?.to ? undefined : filters?.windowDays,
      categoryId: filters?.categoryId,
      paymentMethod: filters?.paymentMethod,
      sortBy: filters?.sortBy,
    }).toString();
    return apiClient.get<VendorAnalytics>(
      target
        ? API.vendors.adminDashboardAnalytics(target, query)
        : API.vendors.dashboardAnalytics(query),
      { signal },
    );
  },
  lowStock: inventoryApi.lowStock,
  getMyShop: () => apiClient.get<VendorShop>(API.vendors.me),
  getShopById: (id: string) =>
    apiClient.get<VendorShop>(API.vendors.detail(id)),
  updateShopById: (id: string, body: Record<string, unknown>) =>
    apiClient.patch<VendorShop>(API.vendors.detail(id), body),
  updateMyShop: (body: {
    returnShippingFee?: number | null;
    logoUrl?: string | null;
    bannerUrl?: string | null;
    entityType?: VendorEntityType;
    categoryIds?: string[];
    codEnabled?: boolean;
    payoutFrequency?: VendorPayoutFrequency | null;
    bankDetails?: VendorBankDetails | null;
  }) => apiClient.patch<VendorShop>(API.vendors.me, body),
  /** The shop's own catalogue, every status: the API lists unpublished items only for the vendor's own id. */
  products: (
    vendorId: string,
    page = 1,
    filters?: {
      status?: string;
      search?: string;
      categoryId?: string;
      inStock?: boolean;
      minPrice?: number;
      maxPrice?: number;
      sort?: string;
    },
  ) =>
    productsApi.list({
      vendorId,
      page,
      status: filters?.status,
      search: filters?.search,
      categoryId: filters?.categoryId,
      includeDescendants: filters?.categoryId ? true : undefined,
      inStock: filters?.inStock,
      minPrice: filters?.minPrice,
      maxPrice: filters?.maxPrice,
      sort: filters?.sort,
    }),
  commissions: (page = 1): Promise<PaginatedList<CommissionLedgerEntry>> =>
    commissionsApi.list({ page }),
  payouts: async (vendorId: string): Promise<PaginatedList<PayoutEntry>> => {
    const res = await apiClient.getWithResponse<PayoutEntry[]>(
      API.payouts.vendor(vendorId),
    );
    return asClientPaginatedList(Array.isArray(res.data) ? res.data : []);
  },
};
