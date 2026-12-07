import type { ComponentType, ReactNode } from "react";
import { cn } from "@/shared/utils/dom/cn";
import { adminUserDetailStyles as styles } from "./adminUserDetail.styles";

type Tone = keyof typeof styles.dtTone;

interface ProfileDetailRowProps {
  icon: ComponentType<{ className?: string }>;
  tone: Tone;
  label: ReactNode;
  wide?: boolean;
  children: ReactNode;
}

/** One icon, label and value line in a profile card (a `<dl>` row). */
export function ProfileDetailRow({
  icon: Icon,
  tone,
  label,
  wide = false,
  children,
}: ProfileDetailRowProps) {
  return (
    <div className={wide ? styles.dlRowWide : styles.dlRow}>
      <span className={cn(styles.dtIconBox, styles.dtTone[tone])} aria-hidden>
        <Icon className={styles.dtIcon} />
      </span>
      <div className={styles.dlContent}>
        <dt className={styles.dtLabel}>{label}</dt>
        <dd className={styles.dd}>{children}</dd>
      </div>
    </div>
  );
}

interface StatusPillProps {
  good: boolean;
  children: ReactNode;
}

/** The green or amber pill used for verification and KYC state. */
export function ProfileStatusPill({ good, children }: StatusPillProps) {
  return (
    <span
      className={cn(
        styles.statusPill,
        good ? styles.statusPillSuccess : styles.statusPillWarning,
      )}
    >
      {children}
    </span>
  );
}
