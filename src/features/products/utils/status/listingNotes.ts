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

export function aboveMrpNote(all = false, count = 0): string | undefined {
  if (all) return LABELS.aboveMrpAll;
  return count === 0 ? undefined : formatLabel(LABELS.aboveMrpSome, { count });
}

export function rejectionNote(
  status?: string | null,
  note?: string | null,
): string | undefined {
  if (status === PRODUCT_STATUS.REJECTED && note) {
    return formatLabel(LABELS.productRejectedBecause, { note });
  }
  return undefined;
}

export function productStatusExportText(
  state: ListingState & {
    aboveMrp?: boolean;
    aboveMrpVariants?: number;
    rejectionNote?: string | null;
  },
  viewer: ListingViewer,
): string {
  const status = isOffSale(state)
    ? LABELS.listingOffSale
    : state.status.replace(/_/g, " ") || LABELS.emptyCell;
  return [
    status,
    ...listingNotes(state, viewer),
    rejectionNote(state.status, state.rejectionNote),
    aboveMrpNote(state.aboveMrp, state.aboveMrpVariants),
  ]
    .filter(Boolean)
    .join("\n");
}
