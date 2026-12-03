import { LABELS } from "@/shared/constants/labels";
import type { ReviewChangeRow } from "../../../utils/vendors/reviewChangeRows";
import { reviewChangesStyles as styles } from "../../../styles/vendors/reviewChanges.styles";

export function ReviewChangeList({ rows }: { rows: ReviewChangeRow[] }) {
  return (
    <ul data-dialog-section="flat" className={styles.box}>
      {rows.map((row) => (
        <li key={row.key} className={styles.row}>
          <span className={styles.label}>{row.label}</span>
          <span className={styles.cell}>
            <span className={styles.columnName}>{LABELS.reviewApproved}: </span>
            <span className={styles.approved}>{row.approved}</span>
          </span>
          <span className={styles.cell}>
            <span className={styles.columnName}>{LABELS.reviewNow}: </span>
            <span className={styles.now}>{row.now}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
