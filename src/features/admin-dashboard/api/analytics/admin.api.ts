import { apiClient } from "@/shared/api/client/client";
import type { ReviewChange } from "../../types/vendors/reviewChange.types";
import {
  unwrapPaginatedList,
  buildSearchParams,
  type PaginatedList,
  type PaginationQuery,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import { VENDOR_STATUS, PRODUCT_STATUS } from "@/shared/constants/statuses";
import { downloadReportFile } from "@/features/reports";
import { buildReportExportFilenameFallback } from "@/shared/utils/files/downloadFilename";
import type {
  AdminAnalytics,
  AdminAnalyticsFilters,
  AnalyticsPortal,
  VendorInfo,
  VendorDetail,
  ProductDetail,
} from "@/shared/api/types";
import { buildAdminAnalyticsQuery } from "../../utils/analytics/analyticsDatePresets";
import { adminCouponsApi } from "./adminCoupons.api";

export interface AdminCreateVendorPayload {
  ownerMode: "NEW_USER" | "EXISTING_USER";
  existingUserId?: string;
  owner?: {
    name: string;
    email: string;
    phone?: string | null;
    onboardingMode: "INVITE" | "PASSWORD";
    password?: string;
    emailVerified?: boolean;
    mustChangePassword?: boolean;
  };
  businessName: string;
  entityType: string;
  categoryIds: string[];
  gstNumber?: string;
  state?: string;
  addressLine1?: string | null;
  city?: string | null;
  pincode?: string | null;
  description?: string;
  bankDetails: {
    accountHolderName: string;
    accountNumber: string;
    ifscCode: string;
    bankName: string;
  };
  panHolderName?: string;
  bankAccountHolderName?: string;
  commissionRate?: number | null;
  payoutFrequency?: "WEEKLY" | "BIWEEKLY" | "MONTHLY" | null;
  codEnabled?: boolean;
  returnShippingFee?: number | null;
}

export const adminApi = {
  ...adminCouponsApi,
  dashboard: () =>
    apiClient.get<{
      totalOrders: number;
      totalRevenue: number;
      totalVendors: number;
      totalCustomers: number;
      pendingApprovals: number;
    }>(API.admin.dashboard),

  pendingVendors: async (
    params: PaginationQuery & { search?: string } = {},
  ): Promise<PaginatedList<VendorInfo>> => {
    const res = await apiClient.getWithResponse<VendorInfo[]>(
      API.vendors.list(
        buildSearchParams({
          status: VENDOR_STATUS.PENDING,
          ...params,
        }).toString(),
      ),
    );
    return unwrapPaginatedList(res);
  },

  vendors: async (
    params: PaginationQuery & {
      search?: string;
      status?: string;
      entityType?: string;
      kycVerified?: string;
      codEnabled?: string;
      payoutFrequency?: string;
      state?: string;
      createdFrom?: string;
      createdTo?: string;
    } = {},
  ): Promise<PaginatedList<VendorInfo>> => {
    const res = await apiClient.getWithResponse<VendorInfo[]>(
      API.vendors.list(buildSearchParams({ ...params }).toString()),
    );
    return unwrapPaginatedList(res);
  },

  approveVendor: (id: string, commissionRate?: number) =>
    apiClient.patch(
      API.vendors.approve(id),
      commissionRate != null ? { commissionRate } : {},
    ),
  rejectVendor: (id: string, reason: string) =>
    apiClient.patch(API.vendors.reject(id), { reason }),
  suspendVendor: (id: string, reason: string, cancelActiveOrders = false) =>
    apiClient.patch(API.vendors.suspend(id), {
      reason,
      ...(cancelActiveOrders ? { cancelActiveOrders } : {}),
    }),
  unsuspendVendor: (id: string) => apiClient.patch(API.vendors.unsuspend(id)),
  deleteVendor: (id: string) => apiClient.delete(API.vendors.delete(id)),
  createVendor: (payload: AdminCreateVendorPayload, operationKey?: string) =>
    apiClient.post<{
      vendor: VendorDetail;
      requiredDocumentTypes: string[];
      nameMismatchWarning: boolean;
    }>(API.vendors.create, payload, {
      headers: operationKey ? { "Idempotency-Key": operationKey } : {},
    }),

  pendingProducts: async (
    params: PaginationQuery & {
      search?: string;
      categoryId?: string;
      includeDescendants?: boolean;
      vendorId?: string;
      inStock?: boolean;
      minPrice?: number;
      maxPrice?: number;
      sort?: string;
    } = {},
  ): Promise<PaginatedList<ProductDetail>> => {
    const res = await apiClient.getWithResponse<ProductDetail[]>(
      API.products.list(
        buildSearchParams({
          status: PRODUCT_STATUS.PENDING_APPROVAL,
          ...params,
          inStock: params.inStock ? true : undefined,
        }).toString(),
      ),
    );
    return unwrapPaginatedList(res);
  },

  /** What a waiting listing's vendor changed about its pricing since it was approved. */
  reviewChanges: (id: string) =>
    apiClient.get<ReviewChange[]>(API.products.reviewChanges(id)),

  /** `ownWorkReason`: a Super Admin approving a listing they prepared themselves. */
  approveProduct: (
    id: string,
    ownWorkReason?: string,
    reviewRevision?: string,
  ) =>
    apiClient.post<{ message: string }>(API.products.approve(id), {
      reviewRevision,
      ...(ownWorkReason ? { ownWorkReason } : {}),
    }),
  rejectProduct: (id: string, rejectionNote: string, reviewRevision?: string) =>
    apiClient.post<{ message: string }>(API.products.reject(id), {
      rejectionNote,
      reviewRevision,
    }),
  /** The vendor is emailed `reason`. */
  archiveProduct: (id: string, reason: string) =>
    apiClient.post<{ message: string }>(API.products.archive(id), { reason }),
  unarchiveProduct: (id: string) =>
    apiClient.post<{ message: string }>(API.products.unarchive(id), {}),

  analytics: (
    filters?: AdminAnalyticsFilters,
    signal?: AbortSignal,
    portal: AnalyticsPortal = "platform",
  ) => {
    const query = buildAdminAnalyticsQuery(filters);
    const endpoint =
      portal === "vendor"
        ? API.vendors.dashboardAnalyticsWorkspace
        : API.admin.analytics;
    return apiClient.get<AdminAnalytics>(endpoint(query), { signal });
  },
  exportAnalytics: (
    format: "xlsx" | "csv" | "pdf" = "xlsx",
    filters?: AdminAnalyticsFilters,
    portal: AnalyticsPortal = "platform",
  ) => {
    const endpoint =
      portal === "vendor"
        ? API.vendors.dashboardAnalyticsExport
        : API.admin.analyticsExport;
    return downloadReportFile(
      endpoint(buildAdminAnalyticsQuery(filters, format)),
      buildReportExportFilenameFallback(
        `${portal}-analytics`,
        filters?.from ?? "",
        filters?.to ?? "",
        format,
      ),
    );
  },
};
