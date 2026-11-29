import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import { isOffSale, type ListingState } from "../../utils/status/listingNotes";

/** A product's status, or "Off sale" when it is live in name only. */
export function ProductStatusBadge(state: ListingState) {
  if (isOffSale(state)) {
    return <StatusBadge status="OFF_SALE" label={LABELS.listingOffSale} />;
  }
  return <StatusBadge status={state.status} />;
}
