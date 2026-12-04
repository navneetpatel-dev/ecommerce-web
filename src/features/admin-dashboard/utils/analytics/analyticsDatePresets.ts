import { buildSearchParams } from "@/shared/api/client/pagination";
import type { AdminAnalyticsFilters } from "@/shared/api/types";

export function buildAdminAnalyticsQuery(
  filters?: AdminAnalyticsFilters,
  format?: "xlsx" | "csv" | "pdf",
): string {
  return buildSearchParams({
    ...(format ? { format } : {}),
    from: filters?.from,
    to: filters?.to,
    vendorId: filters?.vendorId,
    categoryId: filters?.categoryId,
    orderStatus: filters?.orderStatus,
    paymentMethod: filters?.paymentMethod,
    sortBy: filters?.sortBy,
  }).toString();
}
