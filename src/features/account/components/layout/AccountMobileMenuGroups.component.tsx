import type { AccountMenuGroup } from "@/shared/constants/navigation/accountMenuGroups";
import { accountMobileMenuStyles as styles } from "../../styles/layout/accountMobileMenu.styles";
import { AccountMobileMenuLinks } from "./AccountMobileMenuLinks.component";

export function AccountMobileMenuGroups({
  groups,
}: {
  groups: readonly AccountMenuGroup[];
}) {
  return (
    <>
      {groups.map((group) => (
        <section key={group.title} className={styles.group}>
          <h2 className={styles.groupTitle}>{group.title}</h2>
          <AccountMobileMenuLinks links={group.links} />
        </section>
      ))}
    </>
  );
}
