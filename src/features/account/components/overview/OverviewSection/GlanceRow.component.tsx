import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { glanceRowStyles as styles } from "../../../styles/overview/glanceRow.styles";

export interface GlanceRowProps {
  icon: LucideIcon;
  label: string;
  count?: string;
  description?: string;
  href?: string;
  onDetails?: () => void;
}

export function GlanceRow({
  icon: Icon,
  label,
  count,
  description,
  href,
  onDetails,
}: GlanceRowProps) {
  const actionLabel = onDetails ? LABELS.details : LABELS.view;
  const accessibleName = [label, count, description, actionLabel]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className={styles.iconTile} aria-hidden>
        <Icon size={16} strokeWidth={1.75} />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>
          {label}
          {count && <span className={styles.count}>{count}</span>}
        </span>
        {description && (
          <span className={styles.description}>{description}</span>
        )}
      </span>
      <span className={styles.action}>
        {actionLabel}
        <ChevronRight size={16} aria-hidden />
      </span>
    </>
  );

  return (
    <li>
      {onDetails ? (
        <button
          type="button"
          aria-label={accessibleName}
          className={styles.control}
          onClick={onDetails}
        >
          {content}
        </button>
      ) : href ? (
        <Link
          href={href}
          className={styles.control}
          aria-label={accessibleName}
        >
          {content}
        </Link>
      ) : null}
    </li>
  );
}
