import type {
  ListingState,
  ListingViewer,
} from "../../utils/status/listingNotes";
import { ProductListingNotes } from "./ProductListingNotes.component";
import { ProductStatusBadge } from "./ProductStatusBadge.component";

/** A product's status badge with the reason under it, as team tables show it. */
export function ProductStatusSummary(
  props: ListingState & { viewer: ListingViewer },
) {
  return (
    <>
      <ProductStatusBadge {...props} />
      <ProductListingNotes {...props} />
    </>
  );
}
