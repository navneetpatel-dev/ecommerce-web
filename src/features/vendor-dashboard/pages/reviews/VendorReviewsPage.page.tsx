"use client";

import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { VendorReviewsView } from "../../components/reviews/VendorReviewsView.component";
import { useVendorReviewsPage } from "../../hooks/reviews/useVendorReviewsPage.hook";

export function VendorReviewsPage({
  targetVendorId,
}: { targetVendorId?: string } = {}) {
  const {
    reviews,
    isLoading,
    refresh,
    loadError,
    submitting,
    handleRespond,
    handleFlagReview,
  } = useVendorReviewsPage(targetVendorId);

  return (
    <RequirePermission
      permission={
        targetVendorId
          ? PERMISSIONS.REVIEW_MODERATE
          : PERMISSIONS.REVIEW_RESPOND
      }
    >
      <VendorReviewsView
        reviews={reviews}
        isLoading={isLoading}
        onRefresh={refresh}
        embedded={Boolean(targetVendorId)}
        loadError={loadError}
        submitting={submitting}
        onRespond={handleRespond}
        onFlag={handleFlagReview}
      />
    </RequirePermission>
  );
}
