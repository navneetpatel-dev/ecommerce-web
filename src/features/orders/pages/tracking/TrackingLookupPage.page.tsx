"use client";

import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { useTrackingLookup } from "../../hooks/tracking/useTrackingLookup.hook";
import { TrackingForm } from "../../components/tracking/TrackingForm.component";
import { TrackingResult } from "../../components/tracking/TrackingResult.component";
import { TrackingEmptyState } from "../../components/tracking/TrackingEmptyState.component";
import { TrackingSkeleton } from "../../components/tracking/TrackingSkeleton.component";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { ordersPagesStyles as styles } from "../list/ordersPages.styles";

export function TrackingLookupPage() {
  const tracking = useTrackingLookup();

  return (
    <div className={styles.trackingWrapper}>
      <div aria-hidden="true" className={styles.trackingGlow} />
      <div className={styles.trackingContainer}>
        <div className={styles.trackingInner}>
          <header className={styles.trackingHeader}>
            <p className={styles.trackingEyebrow}>Order Tracking</p>
            <h1 className={styles.trackingTitle}>{LABELS.trackingHeading}</h1>
            <p className={styles.trackingSubtitle}>
              Follow your parcel from dispatch to doorstep, check carrier
              updates, or reschedule a missed delivery.
            </p>
          </header>

          <TrackingForm
            trackingNumber={tracking.trackingNumber}
            onTrackingNumberChange={tracking.setTrackingNumber}
            onSubmit={tracking.lookup}
            onClear={tracking.clear}
            isLoading={tracking.isLoading}
          />

          {tracking.error ? (
            <div role="alert" className={styles.trackingErrorCard}>
              <AlertCircle
                className={styles.trackingErrorIcon}
                aria-hidden="true"
              />
              <div className={styles.trackingErrorBody}>
                <p className={styles.trackingErrorTitle}>{tracking.error}</p>
                <div className={styles.trackingErrorActions}>
                  <Link
                    href={PATHS.orders}
                    className={styles.trackingErrorLink}
                  >
                    Check my orders
                  </Link>
                  <Link href={PATHS.help} className={styles.trackingErrorLink}>
                    {LABELS.helpCenter}
                  </Link>
                </div>
              </div>
            </div>
          ) : null}

          {tracking.isLoading ? (
            <TrackingSkeleton />
          ) : tracking.result ? (
            <TrackingResult
              result={tracking.result}
              onReschedule={tracking.reschedule}
              isRescheduling={tracking.isRescheduling}
            />
          ) : !tracking.error ? (
            <TrackingEmptyState />
          ) : null}
        </div>
      </div>
    </div>
  );
}
