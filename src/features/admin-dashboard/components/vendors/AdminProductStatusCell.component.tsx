import { ProductAboveMrpNote, ProductStatusSummary } from "@/features/products";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";
import { adminProductListingState } from "../../utils/vendors/adminProductListingState";

/**
 * A product's status, why it is paused, off sale or archived, and a note when options stopped
 * selling above their MRP.
 */
export function AdminProductStatusCell({ row }: { row: AdminDataRow }) {
  const state = adminProductListingState(row);
  return (
    <>
      <ProductStatusSummary
        status={state.status}
        offSaleReason={state.offSaleReason}
        archiveReason={state.archiveReason}
        viewer="admin"
      />
      <ProductAboveMrpNote
        all={state.aboveMrp}
        count={state.aboveMrpVariants}
      />
    </>
  );
}
