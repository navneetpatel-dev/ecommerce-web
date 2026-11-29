import { LABELS } from "@/shared/constants/labels";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";

export interface ListingState {
  status: string;
  /** Why an approved or waiting listing cannot be bought although its status does not say so. */
  offSaleReason?: string | null;
  /** Why the platform archived it. */
  archiveReason?: string | null;
}

/** Whose screen the note is read on. */
export type ListingViewer = "vendor" | "admin";

/** What the team is told under a product's status badge. */
export function listingNotes(
  { status, offSaleReason, archiveReason }: ListingState,
  viewer: ListingViewer,
): string[] {
  const own = viewer === "vendor";
  const notes: string[] = [];
  if (status === PRODUCT_STATUS.PAUSED) {
    notes.push(own ? LABELS.listingPausedByYou : LABELS.listingPausedBySeller);
  }
  if (offSaleReason === "CATEGORY_ARCHIVED") {
    notes.push(LABELS.listingCategoryArchived);
  }
  if (status === PRODUCT_STATUS.ARCHIVED && archiveReason) {
    const template = own
      ? LABELS.listingArchivedForVendor
      : LABELS.listingArchivedForPlatform;
    notes.push(formatLabel(template, { reason: archiveReason }));
  }
  return notes;
}

/** A listing that says it is on sale but cannot be bought. */
export const isOffSale = ({ status, offSaleReason }: ListingState): boolean =>
  status === PRODUCT_STATUS.LIVE && Boolean(offSaleReason);
