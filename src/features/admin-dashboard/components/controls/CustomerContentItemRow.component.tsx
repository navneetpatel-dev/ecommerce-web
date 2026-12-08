"use client";

import Link from "next/link";
import { AlertTriangle, HelpCircle, Package, Star, Store } from "lucide-react";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";
import { customerContentStyles as styles } from "../../styles/controls/customerContent.styles";
import type { CustomerContentItem } from "../../types/controls/customerControls.types";
import { QnaModerationActions } from "../qna/QnaModerationActions.component";
import { ReviewModerationActions } from "../reviews/ReviewModerationActions.component";
import { CustomerContentExpandableText } from "./CustomerContentExpandableText.component";

const copy = adminCustomerControlsLabels.moderation;

interface CustomerContentItemRowProps {
  item: CustomerContentItem;
  readOnly: boolean;
  onReload: () => void;
}

/** Moderation card for a customer's review, question, or answer, built for long copy. */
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
    <li className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardHeaderLeft}>
          <StatusBadge status={item.status} />
          {item.rating != null ? (
            <span className={styles.ratingPill}>
              <Star className={styles.ratingIcon} aria-hidden />
              <span>{item.rating}/5</span>
            </span>
          ) : null}
          {item.isEdit ? (
            <span className={styles.editedBadge}>{copy.editedBadge}</span>
          ) : null}
        </div>
        <time dateTime={item.createdAt} className={styles.cardDate}>
          {formatDateTime(item.createdAt)}
        </time>
      </div>

      {item.productName ? (
        <div className={styles.productRow}>
          <Package className={styles.productIcon} aria-hidden />
          {item.productSlug ? (
            <Link
              href={`/products/${item.productSlug}`}
              className={styles.productLink}
            >
              {item.productName}
            </Link>
          ) : (
            <span className={styles.productName}>{item.productName}</span>
          )}
        </div>
      ) : null}

      <div className={styles.bodyStack}>
        {item.kind === "ANSWER" && item.questionText ? (
          <div className={styles.quotedBlock}>
            <div className={styles.quotedHeader}>
              <HelpCircle className={styles.quotedIcon} aria-hidden />
              <span>{copy.replyingToLabel}</span>
            </div>
            <CustomerContentExpandableText
              text={item.questionText}
              className={styles.quotedText}
              maxChars={220}
              tight
            />
          </div>
        ) : null}

        {item.title ? (
          <h3 className={styles.reviewTitle}>{item.title}</h3>
        ) : null}

        {item.text ? (
          <CustomerContentExpandableText
            text={item.text}
            className={
              item.kind === "QUESTION" ? styles.questionText : styles.bodyText
            }
          />
        ) : null}

        {item.vendorResponse ? (
          <div className={styles.sellerReplyBlock}>
            <div className={styles.quotedHeader}>
              <Store className={styles.quotedIcon} aria-hidden />
              <span>{copy.sellerReplyLabel}</span>
            </div>
            <CustomerContentExpandableText
              text={item.vendorResponse}
              className={styles.quotedText}
              maxChars={240}
              tight
            />
          </div>
        ) : null}

        {item.flaggedReason ? (
          <div className={styles.flagBanner}>
            <AlertTriangle className={styles.flagIcon} aria-hidden />
            <p className={styles.flagText}>
              <strong>{copy.flaggedPrefix}</strong> {item.flaggedReason}
            </p>
          </div>
        ) : null}
      </div>

      {readOnly ? null : (
        <div className={styles.cardFooter}>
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
