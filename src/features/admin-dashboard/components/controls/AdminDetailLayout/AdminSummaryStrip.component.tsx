import type { ReactNode } from "react";
import { adminDetailLayoutStyles as styles } from "../../../styles/controls/adminDetailLayout.styles";

export interface AdminSummaryItem {
  label: string;
  value: ReactNode;
}

/** The row of key facts under a detail page's title. */
export function AdminSummaryStrip({ items }: { items: AdminSummaryItem[] }) {
  return (
    <dl className={styles.summary}>
      {items.map((item) => (
        <div key={item.label} className={styles.summaryItem}>
          <dt className={styles.summaryLabel}>{item.label}</dt>
          <dd className={styles.summaryValue}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
