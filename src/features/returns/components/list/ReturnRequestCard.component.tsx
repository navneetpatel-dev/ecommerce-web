"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { Button } from "@/shared/components/ui/button";
import { Timeline } from "@/shared/components/display/Timeline.component";
import { TextEyebrow } from "@/shared/components/display/TextEyebrow.component";
import { LABELS } from "@/shared/constants/labels";
import type { ReturnRequest } from "@/shared/api/types";
import { RefundBreakdown } from "../detail/RefundBreakdown.component";
import { returnRequestCardStyles as styles } from "../../styles/list/returnRequestCard.styles";
import { useReturnRequestCard } from "../../hooks/list/useReturnRequestCard.hook";
import { ReturnRefundStatus } from "./ReturnRefundStatus.component";

interface ReturnRequestCardProps {
  row: ReturnRequest;
  href?: string;
  mobileAction?: ReactNode;
}

export function ReturnRequestCard({
  row,
  href,
  mobileAction,
}: ReturnRequestCardProps) {
  const {
    returnReference,
    orderReference,
    productTitle,
    reasonCodeLabel,
    createdLabel,
    statusLabel,
    hasRefundAmount,
    creditNoteLine,
    isRejected,
    refundTimeline,
    logisticsTimeline,
    pending,
    downloadCredit,
  } = useReturnRequestCard(row);

  const handleDownloadCredit = () => void downloadCredit();

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.contentCol}>
          {href ? (
            <Link href={href} className={styles.cardLink}>
              {productTitle}
            </Link>
          ) : (
            <p className={styles.title}>{productTitle}</p>
          )}
          <p className={styles.subMeta}>
            {returnReference}
            {orderReference ? ` · ${orderReference}` : ""} · {reasonCodeLabel} ·{" "}
            {createdLabel}
          </p>
          {mobileAction}
          <p className={styles.reason}>{row.reason}</p>
          {hasRefundAmount ? (
            <div className={styles.refundBox}>
              <ReturnRefundStatus row={row} />
              {row.refundCustomerMessage ? (
                <p className={styles.refundMuted}>
                  {row.refundCustomerMessage}
                </p>
              ) : null}
              <RefundBreakdown row={row} />
            </div>
          ) : null}
          {!hasRefundAmount && row.refundCustomerMessage ? (
            <p className={styles.refundMuted}>{row.refundCustomerMessage}</p>
          ) : null}
          {row.replacementTrackingNumber ? (
            <p className={styles.subMeta}>
              {row.replacementDeliveredAt
                ? LABELS.returnReplacementDelivered
                : LABELS.returnReplacementInTransit}
              {" · "}
              {LABELS.returnReplacementTrackingNumber}{" "}
              {row.replacementTrackingNumber}
            </p>
          ) : null}
          {row.pickupFailureReason ? (
            <p className={styles.subMeta}>{row.pickupFailureReason}</p>
          ) : null}
          {creditNoteLine ? (
            <p className={styles.creditNote}>{creditNoteLine}</p>
          ) : null}
        </div>
        <StatusBadge status={row.status} label={statusLabel} />
      </div>

      {creditNoteLine ? (
        <div className={styles.creditNoteAction}>
          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={pending}
            onClick={handleDownloadCredit}
          >
            {LABELS.downloadCreditNote}
          </Button>
        </div>
      ) : null}

      <div className={styles.timelineGrid}>
        {refundTimeline.length > 0 ? (
          <div>
            <TextEyebrow className={styles.eyebrowMargin}>
              {LABELS.returnTimelineRefundTrack}
            </TextEyebrow>
            <Timeline steps={refundTimeline} />
          </div>
        ) : null}
        <div>
          <TextEyebrow className={styles.eyebrowMargin}>
            {LABELS.returnTimelineLogisticsTrack}
          </TextEyebrow>
          <Timeline steps={logisticsTimeline} />
        </div>
      </div>

      {isRejected ? (
        <div className={styles.sectionDivided}>
          <p className={styles.rejectionBanner}>
            {LABELS.returnRejectionReasonPrefix} {row.rejectionReason}
          </p>
        </div>
      ) : null}
    </div>
  );
}
