"use client";

import { LABELS } from "@/shared/constants/labels";
import { useReviewChanges } from "../../../hooks/vendors/useReviewChanges.hook";
import { reviewChangesStyles as styles } from "../../../styles/vendors/reviewChanges.styles";
import { ReviewChangeList } from "./ReviewChangeList.component";

/** For a listing sent back by a pricing change: what was approved and what it says now. */
export function ReviewChanges({ productId }: { productId: string }) {
  const { rows, failed } = useReviewChanges(productId);

  if (failed) {
    return (
      <p role="alert" className={styles.error}>
        {LABELS.reviewChangesFailed}
      </p>
    );
  }
  if (rows.length === 0) return null;

  return (
    <section data-dialog-section="surface" className={styles.section}>
      <h3 className={styles.title}>{LABELS.reviewChangesTitle}</h3>
      <div aria-hidden className={styles.header}>
        <span>{LABELS.reviewWhatChanged}</span>
        <span>{LABELS.reviewApproved}</span>
        <span>{LABELS.reviewNow}</span>
      </div>
      <ReviewChangeList rows={rows} />
    </section>
  );
}
