import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { adminCreationDialogStyles as styles } from "../../styles/shared/adminCreationDialog.styles";

export function AdminCreationSection({
  title,
  hint,
  icon: Icon,
  children,
}: {
  title: string;
  hint: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <section className={styles.section} aria-label={title}>
      <div className={styles.sectionHeading}>
        <div className={styles.sectionEmblem}>
          <Icon className={styles.sectionIcon} aria-hidden />
        </div>
        <div className={styles.sectionCopy}>
          <h2 className={styles.sectionTitle}>{title}</h2>
          <p className={styles.sectionHint}>{hint}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
