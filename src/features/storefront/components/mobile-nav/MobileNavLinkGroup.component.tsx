import type { ReactNode } from "react";
import Link from "next/link";
import type { MobileNavLink } from "../../constants/mobile-nav/mobileNavLinks";
import { mobileNavDrawerStyles as styles } from "../../styles/mobile-nav/mobileNavDrawer.styles";

interface MobileNavLinkGroupProps {
  title: string;
  links: readonly MobileNavLink[];
  onNavigate: () => void;
  children?: ReactNode;
}

export function MobileNavLinkGroup({
  title,
  links,
  onNavigate,
  children,
}: MobileNavLinkGroupProps) {
  return (
    <section className={styles.linkGroup}>
      <h3 className={styles.groupHeading}>{title}</h3>
      <ul className={styles.linkGrid}>
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href} className={styles.linkItem}>
            <Link href={href} onClick={onNavigate} className={styles.navLink}>
              <Icon className={styles.navIcon} strokeWidth={1.75} aria-hidden />
              <span className={styles.navLabel}>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
      {children}
    </section>
  );
}
