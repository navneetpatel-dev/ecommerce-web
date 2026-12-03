"use client";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { useRecordDetailItem } from "@/shared/hooks/dialogs/useRecordDetailItem.hook";
import { recordRelationsStyles as styles } from "@/shared/styles/dialogs/recordRelations.styles";
import { RecordDetailObjectView } from "./RecordDetailObjectView.component";
import { RecordDetailCopyButton } from "./RecordDetailCopyButton.component";

export function hasItemSummary(item: Record<string, unknown>): boolean {
  return [
    "name",
    "title",
    "productName",
    "businessName",
    "imageUrl",
    "thumbnail",
  ].some((key) => typeof item[key] === "string" && Boolean(item[key]));
}

export function RecordDetailItemSummary({
  item,
}: {
  item: Record<string, unknown>;
}) {
  const view = useRecordDetailItem(item);
  return (
    <div className={styles.stack}>
      <div className={styles.summary}>
        <div className={styles.image}>
          <PreviewableMediaImage
            src={view.summary.imageUrl}
            alt={view.summary.name}
            sizes="48px"
            imageClassName={styles.imageContent}
          />
        </div>
        <div className={styles.body}>
          <p className={styles.title}>{view.summary.name}</p>
          {view.meta && <p className={styles.path}>{view.meta}</p>}
          {view.totalLabel && <p className={styles.title}>{view.totalLabel}</p>}
        </div>
        {view.summary.id && (
          <RecordDetailCopyButton
            value={view.summary.id}
            label={`Copy ${view.summary.name} ID`}
          />
        )}
      </div>
      {view.hasDetails && (
        <details className={styles.details}>
          <summary className={styles.detailsToggle}>All item details</summary>
          <RecordDetailObjectView value={view.remaining} />
        </details>
      )}
    </div>
  );
}
