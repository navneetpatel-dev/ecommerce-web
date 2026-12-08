import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { AccountMenuLink } from "@/shared/constants/navigation/accountMenuGroups";
import { accountMobileMenuStyles as styles } from "../../styles/layout/accountMobileMenu.styles";

export function AccountMobileMenuLinks({
  links,
}: {
  links: readonly AccountMenuLink[];
}) {
  return (
    <ul className={styles.list}>
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={styles.link}>
            {link.label}
            <ChevronRight className={styles.chevron} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
