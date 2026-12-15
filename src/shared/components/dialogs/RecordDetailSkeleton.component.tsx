import { Skeleton } from "@/shared/components/ui/skeleton";
import { recordDetailDialogStyles } from "../../styles/dialogs/dialogComponents.styles";

export function RecordDetailSkeleton() {
  return (
    <div
      className={recordDetailDialogStyles.list}
      data-testid="record-detail-skeleton"
    >
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className={recordDetailDialogStyles.fieldRow}>
          <Skeleton className={recordDetailDialogStyles.skeletonLabel} />
          <Skeleton className={recordDetailDialogStyles.skeletonValue} />
        </div>
      ))}
    </div>
  );
}
