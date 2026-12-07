import type { AdminVendorsAllFiltersModel } from "../../types/vendors/adminVendorsPage.types";

type VendorFilters = Pick<
  AdminVendorsAllFiltersModel,
  | "status"
  | "entityType"
  | "kycVerified"
  | "codEnabled"
  | "payoutFrequency"
  | "createdFrom"
  | "createdTo"
>;

/** What the vendors list sends the API for the current filters; the CSV export sends the same. */
export function vendorListParams(
  filters: VendorFilters,
  search: string,
  state: string,
): Record<string, string | undefined> {
  return {
    search: search || undefined,
    status: filters.status || undefined,
    entityType: filters.entityType || undefined,
    kycVerified: filters.kycVerified || undefined,
    codEnabled: filters.codEnabled || undefined,
    payoutFrequency: filters.payoutFrequency || undefined,
    state: state || undefined,
    createdFrom: filters.createdFrom || undefined,
    createdTo: filters.createdTo || undefined,
  };
}
