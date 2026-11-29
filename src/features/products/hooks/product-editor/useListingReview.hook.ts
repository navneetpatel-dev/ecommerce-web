"use client";

import { useCallback, useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { isApprovedListing } from "../../utils/product-editor/listingRules";

type Proceed = () => unknown;

/** The question asked before a change takes a listing off sale. */
export interface ReviewConfirm {
  open: boolean;
  proceed: () => Promise<void>;
  cancel: () => void;
}

/**
 * Mirrors the API's review rule: a vendor changing the pricing of an approved listing (on sale or
 * paused) sends it back for approval, so they are told on the form and asked before it is sent.
 * The platform's own edits are never sent back.
 */
export function useListingReview(
  product: { status?: string | null } | null | undefined,
) {
  const inOwnStore = Boolean(
    useAuthStore((state) => state.currentUser)?.vendorId,
  );
  const applies = inOwnStore && isApprovedListing(product?.status);
  const [pending, setPending] = useState<{ proceed: Proceed } | null>(null);

  const ask = useCallback((proceed: Proceed) => setPending({ proceed }), []);
  const cancel = useCallback(() => setPending(null), []);
  const proceed = async () => {
    setPending(null);
    await pending?.proceed();
  };

  let notice: string | null = null;
  if (applies) {
    notice =
      product?.status === PRODUCT_STATUS.PAUSED
        ? LABELS.listingReviewNoticePaused
        : LABELS.listingReviewNoticeLive;
  }
  const confirm: ReviewConfirm = {
    open: pending !== null,
    proceed,
    cancel,
  };

  return { applies, notice, ask, confirm };
}
