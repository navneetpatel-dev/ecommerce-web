import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { workspaceFilterControlsStyles as styles } from "@/shared/styles/filters/workspaceFilterControls.styles";

interface WorkspaceReportHeadingProps {
  title: ReactNode;
  icon: LucideIcon;
  dateLabel?: string;
  reportName?: string;
}

export function WorkspaceReportHeading({
  title,
  icon: Icon,
  dateLabel,
  reportName,
}: WorkspaceReportHeadingProps) {
  return (
    <div className={styles.headingGroup}>
      <span className={styles.headingIconBox} aria-hidden>
        <Icon className={styles.headingIcon} />
      </span>
      <div className={styles.headingText}>
        {title}
        {(dateLabel || reportName) && (
          <div className={styles.headingDetails}>
            {dateLabel && <span>{dateLabel}</span>}
            {reportName && (
              <span className={styles.reportName}>{reportName}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
