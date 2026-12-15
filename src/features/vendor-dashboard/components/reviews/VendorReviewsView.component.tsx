"use client";

import { VendorDataTable } from "../shared/VendorDataTable.component";
import { VendorReviewActions } from "./VendorReviewsView/VendorReviewActions.component";
import { vendorReviewColumns } from "./VendorReviewsView/vendorReviewColumns";
import { LABELS } from "@/shared/constants/labels";
import type { Review } from "@/shared/api/types";
import { VendorReviewRespondDialog } from "./VendorReviewRespondDialog.component";
import { VendorReviewFlagDialog } from "./VendorReviewFlagDialog.component";
import { useVendorReviewsViewState } from "../../hooks/reviews/useVendorReviewsViewState.hook";
import { useVendorReviewFilters } from "../../hooks/reviews/useVendorReviewFilters.hook";
import { VendorReviewFilters } from "./VendorReviewFilters.component";
import { vendorFeedbackViewsStyles as styles } from "../../styles/reviews/vendorFeedbackViews.styles";

interface VendorReviewsViewProps {
  reviews: Review[];
  isLoading?: boolean;
  embedded?: boolean;
  loadError?: string | null;
  onRefresh?: () => void;
  submitting?: boolean;
  onRespond: (reviewId: string, response: string) => void | Promise<void>;
  onFlag?: (reviewId: string, reason: string) => void | Promise<void>;
}

export function VendorReviewsView({
  reviews,
  isLoading = false,
  embedded = false,
  loadError = null,
  onRefresh,
  submitting = false,
  onRespond,
  onFlag,
}: VendorReviewsViewProps) {
  const Heading = embedded ? "h2" : "h1";
  const {
    targetId,
    flagTargetId,
    activeReview,
    handleOpenRespond,
    handleOpenFlag,
    handleRespondOpenChange,
    handleFlagOpenChange,
    handleRespondSubmit,
    handleFlagSubmit,
    handleRemoveReply,
  } = useVendorReviewsViewState({ reviews, onRespond, onFlag });

  const filters = useVendorReviewFilters(reviews);

  const renderActions = (review: Review) => (
    <VendorReviewActions
      review={review}
      onOpenRespond={handleOpenRespond}
      onOpenFlag={handleOpenFlag}
      onRemoveReply={handleRemoveReply}
      canFlag={Boolean(onFlag)}
    />
  );

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <Heading className={styles.title}>{LABELS.reviews}</Heading>
        </div>
      </div>

      <VendorReviewFilters filters={filters} />

      <VendorDataTable
        ariaLabel={LABELS.reviews}
        tableId="vendor-reviews"
        exportFilename="vendor-reviews"
        columns={vendorReviewColumns}
        rows={filters.pagedReviews}
        pagination={{
          ...filters.pagination,
          isFiltered: Boolean(filters.activeCount),
        }}
        actions={renderActions}
        loading={isLoading}
        error={loadError}
        onRefresh={onRefresh}
        emptyMessage={LABELS.noReviewsFound}
      />

      <VendorReviewRespondDialog
        open={Boolean(targetId)}
        initialResponse={activeReview?.vendorResponse ?? ""}
        submitting={submitting}
        onOpenChange={handleRespondOpenChange}
        onSubmit={handleRespondSubmit}
      />

      <VendorReviewFlagDialog
        open={Boolean(flagTargetId)}
        submitting={submitting}
        onOpenChange={handleFlagOpenChange}
        onSubmit={handleFlagSubmit}
      />
    </section>
  );
}
