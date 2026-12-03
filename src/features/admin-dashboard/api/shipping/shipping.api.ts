import { apiClient } from "@/shared/api/client/client";
import {
  unwrapPaginatedList,
  withQuery,
  type PaginatedList,
  type PaginationQuery,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import type {
  ShipmentQueueFilters,
  ZoneCoverageFilters,
} from "../../types/shipping/shippingListFilters.types";

export interface CreateShippingRateBody {
  zoneId: string;
  method: "STANDARD" | "EXPRESS";
  minWeightGrams?: number;
  maxWeightGrams: number;
  price: number;
  estimatedDays: number;
  freeShippingThreshold?: number;
  vendorId?: string;
}

type UpdateShippingRateBody = Partial<
  Omit<CreateShippingRateBody, "freeShippingThreshold" | "vendorId"> & {
    freeShippingThreshold: number | null;
    vendorId: string | null;
  }
>;

/** Statuses an admin may move a shipment to (backend `ADMIN_SHIPMENT_STATUSES`). */
export type AdminShipmentStatus =
  | "IN_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "FAILED"
  | "RTO_INITIATED"
  | "RTO_DELIVERED";

export interface AdminShipmentStatusBody {
  status: AdminShipmentStatus;
  /** Required for FAILED. */
  reason?: string;
  /** Required when marking a cash-on-delivery parcel DELIVERED. */
  codCollected?: boolean;
  codCollectedAmount?: number;
}

/** A parcel returning to (or already back with) the seller, from GET /shipping/admin/rto-shipments. */
export interface RtoQueueShipment {
  id: string;
  trackingNumber: string;
  carrier: string;
  status: string;
  failedAttemptCount: number;
  failureReason: string | null;
  subOrder?: {
    id: string;
    vendor?: { id: string; businessName: string } | null;
    order?: { id: string; user?: { name: string | null } | null } | null;
  } | null;
}

export const adminShippingKeys = {
  zones: ["admin", "shipping", "zones"] as const,
  rates: ["admin", "shipping", "rates"] as const,
  zoneOptions: ["admin", "shipping", "zone-options"] as const,
  rtoQueue: ["admin", "shipping", "rto-queue"] as const,
  redeliveryQueue: ["admin", "shipping", "redelivery-queue"] as const,
};

export interface PendingRedelivery {
  id: string;
  trackingNumber: string;
  carrier: string;
  preferredRedeliverySlot: string;
  status: string;
  failedAttemptCount: number;
  subOrder?: RtoQueueShipment["subOrder"];
}

export const adminShippingApi = {
  zones: async (
    params: PaginationQuery & ZoneCoverageFilters = {},
    signal?: AbortSignal,
  ): Promise<PaginatedList<Record<string, unknown>>> => {
    const res = await apiClient.getWithResponse<Record<string, unknown>[]>(
      withQuery(API.shipping.zones, { ...params }),
      { signal },
    );
    return unwrapPaginatedList(res);
  },
  createZone: (body: {
    name: string;
    states?: string[];
    pincodePrefixes?: string[];
  }) => apiClient.post<unknown>(API.shipping.zones, body),
  updateZone: (
    id: string,
    body: { name?: string; states?: string[]; pincodePrefixes?: string[] },
  ) => apiClient.patch<unknown>(API.shipping.zone(id), body),
  deleteZone: (id: string) => apiClient.delete(API.shipping.zone(id)),
  ratesPage: async (
    params: PaginationQuery & Record<string, string | number | undefined>,
    signal?: AbortSignal,
  ) =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<Record<string, unknown>[]>(
        withQuery(API.shipping.adminRatesPage, params),
        { signal },
      ),
    ),
  rates: () =>
    apiClient.get<Record<string, unknown>[]>(API.shipping.adminRates),
  createRate: (body: CreateShippingRateBody) =>
    apiClient.post<Record<string, unknown>>(API.shipping.createRate, body),
  updateRate: (id: string, body: UpdateShippingRateBody) =>
    apiClient.patch<Record<string, unknown>>(API.shipping.rate(id), body),
  deleteRate: (id: string) => apiClient.delete(API.shipping.rate(id)),
  rtoShipments: async (
    params: PaginationQuery & ShipmentQueueFilters,
    signal?: AbortSignal,
  ) => {
    const result = await apiClient.getWithResponse<RtoQueueShipment[]>(
      withQuery(API.shipping.adminRtoShipments, { ...params, summary: 1 }),
      { signal },
    );
    const pendingCount = result.meta?.pendingCount;
    return {
      ...unwrapPaginatedList(result),
      pendingCount: typeof pendingCount === "number" ? pendingCount : 0,
    };
  },
  redeliveries: async (
    params: PaginationQuery & ShipmentQueueFilters,
    signal?: AbortSignal,
  ) =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<PendingRedelivery[]>(
        withQuery(API.shipping.adminRedeliveries, { ...params }),
        { signal },
      ),
    ),
  rtoDetail: (id: string) =>
    apiClient.get<Record<string, unknown>>(API.shipping.adminRtoDetail(id)),
  confirmRedelivery: (id: string, slot: string) =>
    apiClient.post(API.shipping.confirmRedelivery(id), { slot }),
  updateShipmentStatus: (shipmentId: string, body: AdminShipmentStatusBody) =>
    apiClient.patch<unknown>(
      API.shipping.adminShipmentStatus(shipmentId),
      body,
    ),
};
