"use client";

import { useQuery } from "@tanstack/react-query";
import { adminApi } from "../../api/analytics/admin.api";
import { adminKeys } from "../../api/analytics/admin.queries";
import { reviewChangeRows } from "../../utils/vendors/reviewChangeRows";

/** What the vendor changed about a waiting listing's pricing since it was approved. */
export function useReviewChanges(productId: string) {
  const query = useQuery({
    queryKey: [...adminKeys.products.all, "review-changes", productId],
    queryFn: () => adminApi.reviewChanges(productId),
    // The vendor may edit again while it waits.
    staleTime: 0,
  });

  return {
    rows: reviewChangeRows(query.data ?? []),
    failed: query.isError,
  };
}
