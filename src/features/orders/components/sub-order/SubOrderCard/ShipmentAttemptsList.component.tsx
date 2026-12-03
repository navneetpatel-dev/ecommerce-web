import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import type { Shipment } from "@/shared/api/types";
import { subOrderShipmentTrackingStyles as styles } from "../../../styles/sub-order/subOrderShipmentTracking.styles";

interface ShipmentAttemptsListProps {
  attempts: NonNullable<Shipment["attempts"]>;
}

export function ShipmentAttemptsList({ attempts }: ShipmentAttemptsListProps) {
  const items = attempts.flatMap(({ id, photoUrl }) =>
    photoUrl ? [{ id, url: photoUrl }] : [],
  );
  return (
    <div className={styles.attemptsList}>
      {attempts.map((attempt) => (
        <p key={attempt.id} className={styles.warningNotice}>
          Attempt {attempt.attemptNumber} note: {attempt.note}
          {attempt.photoUrl ? (
            <ImageViewerTrigger
              items={items}
              index={items.findIndex(({ id }) => id === attempt.id)}
              label="View photo"
              className={styles.viewPhotoLink}
            >
              View photo
            </ImageViewerTrigger>
          ) : null}
        </p>
      ))}
    </div>
  );
}
