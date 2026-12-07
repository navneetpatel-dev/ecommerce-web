import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import { adminDetailLayoutStyles as styles } from "../../../styles/controls/adminDetailLayout.styles";

export type AdminSummaryTone =
  "neutral" | "brand" | "info" | "success" | "warning" | "danger";

export interface AdminSummaryItem {
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
  tone?: AdminSummaryTone;
}

/** The row of key facts under a detail page's title. */
export function AdminSummaryStrip({ items }: { items: AdminSummaryItem[] }) {
  return (
    <dl className={styles.summary}>
      {items.map((item) => {
        const Icon = item.icon;
        const tone = item.tone ?? "neutral";
        return (
          <div key={item.label} className={styles.summaryItem}>
            {Icon ? (
              <span
                className={cn(styles.summaryIconBox, styles.summaryTone[tone])}
                aria-hidden
              >
                <Icon className={styles.summaryIcon} />
              </span>
            ) : null}
            <div className={styles.summaryContent}>
              <dt className={styles.summaryLabel}>{item.label}</dt>
              <dd className={styles.summaryValue}>{item.value}</dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
