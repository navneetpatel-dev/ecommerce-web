"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import type { CustomerContentItem } from "../../types/controls/customerControls.types";
import { QnaModerationActions } from "../qna/QnaModerationActions.component";
import { ReviewModerationActions } from "../reviews/ReviewModerationActions.component";

const copy = adminCustomerControlsLabels.moderation;

interface CustomerContentItemRowProps {
  item: CustomerContentItem;
  readOnly: boolean;
  onReload: () => void;
}

/** One review, question, or answer posted by the customer, with inline moderation actions. */
export function CustomerContentItemRow({
  item,
  readOnly,
  onReload,
}: CustomerContentItemRowProps) {
  const rowData: AdminDataRow = {
    id: item.id,
    title: item.title,
    text: item.text,
    media: item.media,
    vendorResponse: item.vendorResponse,
    isEdit: item.isEdit,
    rawKind: item.rawKind,
    kind: item.kind,
    productName: item.productName,
  };

  return (
    <li className={styles.itemRow}>
      <div className={styles.itemInfo}>
        <div className={styles.contentMetaRow}>
          <StatusBadge status={item.status} />
          {item.rating != null ? (
            <span className={styles.contentRatingPill}>
              <Star className={styles.contentRatingIcon} aria-hidden />
              <span>{item.rating}/5</span>
            </span>
          ) : null}
          {item.isEdit ? (
            <span className={styles.chipWarn}>{copy.editedBadge}</span>
          ) : null}
          {item.productName ? (
            item.productSlug ? (
              <Link
                href={`/products/${item.productSlug}`}
                className={styles.contentProductLink}
              >
                {item.productName}
              </Link>
            ) : (
              <span className={styles.itemTitle}>{item.productName}</span>
            )
          ) : null}
          <span>{formatDateTime(item.createdAt)}</span>
        </div>

        {item.kind === "ANSWER" && item.questionText ? (
          <p className={styles.contentQuote}>
            {copy.replyingToQuestion} {item.questionText}
          </p>
        ) : null}

        {item.title ? <p className={styles.itemTitle}>{item.title}</p> : null}
        {item.text ? <p className={styles.itemBody}>{item.text}</p> : null}

        {item.vendorResponse ? (
          <p className={styles.contentQuote}>
            {copy.sellerReply} {item.vendorResponse}
          </p>
        ) : null}
        {item.flaggedReason ? (
          <p className={styles.contentFlagText}>
            {copy.flaggedPrefix} {item.flaggedReason}
          </p>
        ) : null}
      </div>

      {readOnly ? null : (
        <div className={styles.itemActions}>
          {item.kind === "REVIEW" ? (
            <ReviewModerationActions row={rowData} reload={onReload} />
          ) : (
            <QnaModerationActions row={rowData} reload={onReload} />
          )}
        </div>
      )}
    </li>
  );
}
