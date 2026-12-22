import { apiClient } from "@/shared/api/client/client";
import {
  unwrapPaginatedList,
  buildSearchParams,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import { DEFAULT_PAGE_LIMIT } from "@/shared/constants/pagination/pagination";
import type { Order } from "@/shared/api/types";
import type { OrderStatus } from "@/shared/constants/statuses";

export const ordersApi = {
  /** `userId` is admin-only — the backend ignores it for non-admin callers, scoping to their own orders instead. */
  myOrders: async (
    page = 1,
    limit = DEFAULT_PAGE_LIMIT,
    userId?: string,
    options?: {
      status?: string;
      paymentStatus?: string;
      paymentMethod?: string;
      createdFrom?: string;
      createdTo?: string;
      search?: string;
    },
  ) => {
    const query = buildSearchParams({
      page,
      limit,
      userId,
      status: options?.status,
      paymentStatus: options?.paymentStatus,
      paymentMethod: options?.paymentMethod,
      createdFrom: options?.createdFrom,
      createdTo: options?.createdTo,
      search: options?.search,
    }).toString();
    const res = await apiClient.getWithResponse<Order[]>(
      API.orders.list(query),
    );
    return unwrapPaginatedList(res);
  },
  detail: (id: string) => apiClient.get<Order>(API.orders.detail(id)),
  cancel: (id: string) =>
    apiClient.post<{
      orderId: string;
      cancelled: boolean;
      /** What went back into the cart: its items, and its coupons when the cart had none. */
      restoredToCart?: { items: number; coupons: string[] };
    }>(API.orders.cancel(id)),
  create: (body: { shippingAddressId: string; couponId?: string }) =>
    apiClient.post<Order>(API.orders.list(), body),
  updateStatus: (id: string, status: OrderStatus) =>
    apiClient.patch<{ message: string }>(API.orders.status(id), { status }),
  retryOrderRefund: (id: string) => apiClient.post(API.orders.retryRefund(id)),
  /** Admin: retry a cancelled or RTO'd part's failed card refund. */
  retryPartRefund: (subOrderId: string) =>
    apiClient.post<{ id: string; cancelRefundStatus: string | null }>(
      API.suborders.retryRefund(subOrderId),
    ),
};

export const subOrdersApi = {
  vendorSubOrders: async (
    page = 1,
    limit = DEFAULT_PAGE_LIMIT,
    filters?: {
      search?: string;
      status?: string;
      vendorId?: string;
      paymentStatus?: string;
      paymentMethod?: string;
      createdFrom?: string;
      createdTo?: string;
      /** Only the parts still to be shipped or cancelled. */
      open?: boolean;
    },
  ) => {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    if (filters?.search?.trim()) params.set("search", filters.search.trim());
    if (filters?.status?.trim()) params.set("status", filters.status.trim());
    if (filters?.paymentStatus)
      params.set("paymentStatus", filters.paymentStatus);
    if (filters?.paymentMethod)
      params.set("paymentMethod", filters.paymentMethod);
    if (filters?.createdFrom) params.set("createdFrom", filters.createdFrom);
    if (filters?.createdTo) params.set("createdTo", filters.createdTo);
    if (filters?.open) params.set("open", "true");
    // Platform only: one seller's parts (a seller's own requests are already scoped).
    if (filters?.vendorId) params.set("vendorId", filters.vendorId);
    const res = await apiClient.getWithResponse<Order[]>(
      API.suborders.list(params.toString()),
    );
    return unwrapPaginatedList(res);
  },
  updateStatus: (id: string, body: { status: string; trackingId?: string }) =>
    apiClient.patch<{
      id: string;
      status: string;
      taxInvoiceNumber?: string | null;
      shipment?: {
        id: string;
        status: string;
        trackingId?: string | null;
      } | null;
    }>(API.suborders.status(id), body),
};
