"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { RedeliveryChoice } from "@/shared/utils/orders/redeliveryOptions";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { CopyableText } from "@/shared/components/DataTable/CopyableText.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { RedeliverySlotPicker } from "@/shared/components/orders/RedeliverySlotPicker.component";
import type { TrackingLookupResult } from "../../api/tracking/shipping.api";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { SHIPMENT_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ordersComponentsStyles as styles } from "../../styles/actions/ordersComponents.styles";
import {
  formatDate,
  formatDateTime,
} from "@/shared/utils/formatting/formatDate";
import { useTrackingResult } from "../../hooks/tracking/useTrackingResult.hook";
import { redeliveryStatusLabel } from "@/shared/utils/orders/redeliveryStatusLabel";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { TrackingTimeline } from "./TrackingTimeline.component";

const SETTLED_STATUSES = new Set(["DELIVERED", "RTO_DELIVERED", "CANCELLED"]);

export function TrackingResult({
  result,
  onReschedule,
  isRescheduling,
}: {
  result: TrackingLookupResult;
  onReschedule: (choice: RedeliveryChoice) => void;
  isRescheduling?: boolean;
}) {
  const currentUser = useAuthStore((s) => s.currentUser);
  const { canReschedule, codLabel } = useTrackingResult(result);
  const redeliveryLabel = redeliveryStatusLabel(result);
  const isLive = !SETTLED_STATUSES.has(result.status);
  const isGuestFailed =
    result.status === SHIPMENT_STATUS.FAILED && !currentUser;
  const returnPath = result.trackingNumber
    ? `${PATHS.orderTracking}?tracking=${encodeURIComponent(result.trackingNumber)}`
    : PATHS.orderTracking;

  return (
    <Card className={styles.resultCard}>
      <CardHeader className={styles.resultHeader}>
        <div className={styles.resultHeaderLeft}>
          <div className={styles.resultMetaRow}>
            <CardTitle>{LABELS.trackingResultTitle}</CardTitle>
            <StatusBadge status={result.status} />
            {isLive ? (
              <span className={styles.liveRefreshPill}>
                <span className={styles.livePulseDot} aria-hidden="true" />
                Live updates
              </span>
            ) : null}
          </div>
          {result.trackingNumber ? (
            <div className={styles.resultMetaRow}>
              <CopyableText
                value={result.trackingNumber}
                ariaLabel={LABELS.copyTrackingNumber}
                className={styles.trackingCode}
              />
              {result.carrier ? (
                <span className={styles.carrierText}>
                  {formatLabel(LABELS.trackingViaCarrier, {
                    carrier: result.carrier,
                  })}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {result.trackingUrl ? (
          <Button asChild variant="outline" size="sm" fullWidth="mobile">
            <a
              href={result.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Carrier portal
              <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Button>
        ) : null}
      </CardHeader>

      <CardContent className={styles.resultContent}>
        <TrackingTimeline
          status={result.status}
          failedAttemptCount={result.failedAttemptCount}
        />

        <dl className={styles.metaGrid}>
          <div className={styles.metaItem}>
            <dt className={styles.metaLabel}>Last updated</dt>
            <dd className={styles.metaValue}>
              {formatDateTime(result.lastUpdate)}
            </dd>
          </div>

          {result.estimatedDeliveryDate ? (
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Estimated delivery</dt>
              <dd className={styles.metaValue}>
                {formatDate(result.estimatedDeliveryDate)}
              </dd>
            </div>
          ) : null}

          {result.carrier ? (
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Carrier</dt>
              <dd className={styles.metaValue}>{result.carrier}</dd>
            </div>
          ) : null}

          {codLabel ? (
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Payment on delivery</dt>
              <dd className={styles.codText}>{codLabel}</dd>
            </div>
          ) : null}
        </dl>

        {result.failureReason ? (
          <p className={styles.failureNote}>
            {formatLabel(LABELS.trackingLastAttempt, {
              note: result.failureReason,
            })}
          </p>
        ) : null}

        {canReschedule ? (
          <div className={styles.rescheduleBox}>
            <RedeliverySlotPicker
              currentSlot={result.preferredRedeliverySlot}
              onSubmit={onReschedule}
              isPending={isRescheduling}
              prompt={LABELS.trackingRedeliveryPrompt}
            />
          </div>
        ) : isGuestFailed ? (
          <div className={styles.guestSignInPrompt}>
            <p className={styles.detailText}>
              Sign in with the account that placed this order to choose a
              preferred redelivery slot.
            </p>
            <Button asChild size="sm" variant="outline">
              <Link
                href={`${PATHS.login}?returnTo=${encodeURIComponent(returnPath)}`}
              >
                {LABELS.logIn}
              </Link>
            </Button>
          </div>
        ) : redeliveryLabel ? (
          <p className={styles.detailText}>{redeliveryLabel}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
