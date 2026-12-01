import type { CouponBatch } from "@/shared/api/types";
interface CouponBatchFilters {
  expiryStatus: string;
  redemptions: string;
  createdFrom: string;
  createdTo: string;
  debouncedSearch: string;
  mountNow: number;
}
export function filterCouponBatches(
  list: CouponBatch[],
  {
    expiryStatus,
    redemptions,
    createdFrom,
    createdTo,
    debouncedSearch,
    mountNow,
  }: CouponBatchFilters,
) {
  return list.filter((b) => {
    if (expiryStatus === "ACTIVE") {
      if (b.expiresAt && new Date(b.expiresAt).getTime() < mountNow) {
        return false;
      }
    } else if (expiryStatus === "EXPIRED") {
      if (!b.expiresAt || new Date(b.expiresAt).getTime() >= mountNow) {
        return false;
      }
    }
    if (redemptions === "HAS_REDEMPTIONS" && (b.redemptionCount ?? 0) <= 0) {
      return false;
    }
    if (redemptions === "NO_REDEMPTIONS" && (b.redemptionCount ?? 0) > 0) {
      return false;
    }
    if (createdFrom && b.createdAt && b.createdAt.slice(0, 10) < createdFrom) {
      return false;
    }
    if (createdTo && b.createdAt && b.createdAt.slice(0, 10) > createdTo) {
      return false;
    }
    if (!debouncedSearch) return true;
    const q = debouncedSearch.toLowerCase();
    const name = String(b.name ?? "").toLowerCase();
    const id = String(b.id ?? "").toLowerCase();
    return name.includes(q) || id.includes(q);
  });
}
