import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

export function adminProductListingState(row: AdminDataRow) {
  const variants = (row.variants ?? []) as Array<{ aboveMrp?: boolean }>;
  return {
    status: String(row.status ?? ""),
    offSaleReason: row.offSaleReason as string | null | undefined,
    archiveReason: row.archiveReason as string | null | undefined,
    aboveMrp: Boolean(row.aboveMrp),
    aboveMrpVariants: variants.filter((variant) => variant.aboveMrp).length,
  };
}
