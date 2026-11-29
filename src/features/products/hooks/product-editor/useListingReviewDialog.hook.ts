"use client";

import type { ReviewConfirm } from "./useListingReview.hook";

/** Closing the question any other way than "Send for approval" means keep editing. */
export function useListingReviewDialog(confirm: ReviewConfirm) {
  const handleOpenChange = (next: boolean) => {
    if (!next) confirm.cancel();
  };
  return { handleOpenChange };
}
