import type { ReactNode } from "react";
import { cn } from "@/shared/utils/dom/cn";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import type { TableCardFieldLayout } from "@/shared/types/data-table/types";

interface TableCardFieldProps {
  label: string;
  children: ReactNode;
  layout?: TableCardFieldLayout;
  /** The value explains itself (a status chip): keep the label for screen readers only. */
  hideLabel?: boolean;
  className?: string;
  valueClassName?: string;
}

export function TableCardField({
  label,
  children,
  layout = "fact",
  hideLabel = false,
  className,
  valueClassName,
}: TableCardFieldProps) {
  return (
    <div
      className={cn(
        styles.field,
        layout === "wide" && styles.wide,
        layout === "status" && cn(styles.inlineField, styles.statusField),
        className,
      )}
    >
      <dt className={hideLabel ? styles.hiddenLabel : styles.label}>{label}</dt>
      <dd
        className={cn(
          styles.value,
          layout === "metric" && styles.metricValue,
          valueClassName,
        )}
      >
        {children}
      </dd>
    </div>
  );
}
