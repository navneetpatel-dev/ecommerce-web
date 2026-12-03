import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { appDialogStyles as styles } from "@/shared/styles/dialogs/appDialog.styles";
import { cn } from "@/shared/utils/dom/cn";

export interface AppDialogSectionProps {
  title: string;
  hint?: string;
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}

/**
 * Groups related content under a heading inside an AppDialog.
 */
export function AppDialogSection({
  title,
  hint,
  icon: Icon,
  children,
  className,
}: AppDialogSectionProps) {
  return (
    <section
      data-dialog-section="surface"
      className={cn(styles.section, className)}
      aria-label={title}
    >
      <div className={styles.sectionHeading}>
        <div className={styles.sectionEmblem}>
          <Icon className={styles.sectionIcon} aria-hidden />
        </div>
        <div className={styles.sectionCopy}>
          <h2 className={styles.sectionTitle}>{title}</h2>
          {hint ? <p className={styles.sectionHint}>{hint}</p> : null}
        </div>
      </div>
      {children}
    </section>
  );
}
