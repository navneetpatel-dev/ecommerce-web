import {
  AlertTriangle,
  Check,
  Package,
  RotateCcw,
  Truck,
  XCircle,
} from "lucide-react";
import { SHIPMENT_STATUS } from "@/shared/constants/statuses";
import { cn } from "@/shared/utils/dom/cn";
import { ordersComponentsStyles as styles } from "../../styles/actions/ordersComponents.styles";

const STANDARD_STEPS = [
  { key: SHIPMENT_STATUS.PENDING, label: "Order Confirmed" },
  { key: SHIPMENT_STATUS.PICKED_UP, label: "Picked Up" },
  { key: SHIPMENT_STATUS.IN_TRANSIT, label: "In Transit" },
  { key: SHIPMENT_STATUS.OUT_FOR_DELIVERY, label: "Out for Delivery" },
  { key: SHIPMENT_STATUS.DELIVERED, label: "Delivered" },
] as const;

const STEP_INDEX: Record<string, number> = {
  [SHIPMENT_STATUS.PENDING]: 0,
  [SHIPMENT_STATUS.PICKED_UP]: 1,
  [SHIPMENT_STATUS.IN_TRANSIT]: 2,
  [SHIPMENT_STATUS.OUT_FOR_DELIVERY]: 3,
  [SHIPMENT_STATUS.DELIVERED]: 4,
};

interface TrackingTimelineProps {
  status: string;
  failedAttemptCount?: number;
}

export function TrackingTimeline({
  status,
  failedAttemptCount,
}: TrackingTimelineProps) {
  const isFailed = status === SHIPMENT_STATUS.FAILED;
  const isRtoInitiated = status === SHIPMENT_STATUS.RTO_INITIATED;
  const isRtoDelivered = status === SHIPMENT_STATUS.RTO_DELIVERED;
  const isCancelled = status === "CANCELLED";

  const activeIndex =
    isFailed || isRtoInitiated || isRtoDelivered
      ? 3
      : (STEP_INDEX[status] ?? 0);

  return (
    <div className={styles.timelineWrap}>
      {!isCancelled ? (
        <ol aria-label="Shipment progress" className={styles.timelineSteps}>
          {STANDARD_STEPS.map((step, index) => {
            const isDeliveredStep = step.key === SHIPMENT_STATUS.DELIVERED;
            const isFailedNode = isFailed && isDeliveredStep;
            const isDone =
              status === SHIPMENT_STATUS.DELIVERED
                ? true
                : !isFailedNode && index < activeIndex;
            const isCurrent =
              status !== SHIPMENT_STATUS.DELIVERED &&
              !isFailed &&
              !isRtoInitiated &&
              !isRtoDelivered &&
              index === activeIndex;

            const dotClass = isFailedNode
              ? styles.timelineDotFailed
              : isDone
                ? styles.timelineDotDone
                : isCurrent
                  ? styles.timelineDotActive
                  : styles.timelineDotUpcoming;

            return (
              <li key={step.key} className={styles.timelineStep}>
                {index < STANDARD_STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      styles.timelineConnector,
                      isDone && styles.timelineConnectorDone,
                    )}
                  />
                ) : null}
                <span className={cn(styles.timelineDotBase, dotClass)}>
                  {isFailedNode ? (
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  ) : isDone ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : index === 3 ? (
                    <Truck className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Package className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
                <span
                  className={
                    isDone || isCurrent || isFailedNode
                      ? styles.timelineLabel
                      : styles.timelineLabelMuted
                  }
                >
                  {isFailedNode ? "Attempt Failed" : step.label}
                </span>
              </li>
            );
          })}
        </ol>
      ) : null}

      {isFailed ? (
        <div role="status" className={styles.exceptionBanner}>
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>
            Delivery attempt could not be completed
            {failedAttemptCount && failedAttemptCount > 1
              ? ` (${failedAttemptCount} attempts)`
              : ""}
            . Choose a preferred redelivery window below if eligible.
          </span>
        </div>
      ) : null}

      {isRtoInitiated || isRtoDelivered ? (
        <div role="status" className={styles.exceptionBannerDanger}>
          <RotateCcw className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {isRtoDelivered
              ? "Return to origin completed — this parcel has been returned to the seller."
              : "Return to origin initiated — this parcel is on its way back to the seller."}
          </span>
        </div>
      ) : null}

      {isCancelled ? (
        <div role="status" className={styles.exceptionBannerDanger}>
          <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>This shipment was cancelled before delivery.</span>
        </div>
      ) : null}

      {status === SHIPMENT_STATUS.DELIVERED ? (
        <div role="status" className={styles.exceptionBannerSuccess}>
          <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Shipment delivered. Thank you for shopping with Marketplace.
          </span>
        </div>
      ) : null}
    </div>
  );
}
