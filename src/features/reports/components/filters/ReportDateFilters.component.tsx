"use client";

import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { LABELS } from "@/shared/constants/labels";
import { reportFilterBarStyles as styles } from "../../styles/filters/reportFilterBar.styles";

interface ReportDateFiltersProps {
  /** The report shows things as they are now, so dates would do nothing. */
  currentOnly?: boolean;
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  disabled: boolean;
  disabledHint?: string;
}

export function ReportDateFilters({
  currentOnly,
  ...dates
}: ReportDateFiltersProps) {
  if (currentOnly) {
    return <p className={styles.currentOnly}>{LABELS.reportCurrentOnly}</p>;
  }
  return (
    <DateRangeFields
      layout="inline"
      {...dates}
      fromId="report-from"
      toId="report-to"
      fromClassName={styles.dateField}
      toClassName={styles.dateField}
    />
  );
}
