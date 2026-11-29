import { ProductAboveMrpNote, ProductStatusSummary } from "@/features/products";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";

/**
 * A product's status, why it is paused, off sale or archived, and a note when options stopped
 * selling above their MRP.
 */
export function AdminProductStatusCell({ row }: { row: AdminDataRow }) {
  const variants = (row.variants ?? []) as Array<{ aboveMrp?: boolean }>;
  return (
    <>
      <ProductStatusSummary
        status={String(row.status ?? "")}
        offSaleReason={row.offSaleReason as string | null | undefined}
        archiveReason={row.archiveReason as string | null | undefined}
        viewer="admin"
      />
      <ProductAboveMrpNote
        all={Boolean(row.aboveMrp)}
        count={variants.filter((variant) => variant.aboveMrp).length}
      />
    </>
  );
}
