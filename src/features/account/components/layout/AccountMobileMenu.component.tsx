"use client";

import { LogOut } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { useAccountMobileMenu } from "../../hooks/layout/useAccountMobileMenu.hook";
import type { AccountNavItem } from "../../types/layout/types";
import { accountMobileMenuStyles as styles } from "../../styles/layout/accountMobileMenu.styles";
import { AccountMobileMenuGroups } from "./AccountMobileMenuGroups.component";

export function AccountMobileMenu({
  sections,
}: {
  sections: AccountNavItem[];
}) {
  const { name, email, groups, signOut, isSigningOut } =
    useAccountMobileMenu(sections);

  return (
    <nav aria-label={LABELS.accountMenuAccount} className={styles.root}>
      <div className={styles.user}>
        <p className={styles.userName}>{name}</p>
        <p className={styles.userEmail}>{email}</p>
      </div>
      <AccountMobileMenuGroups groups={groups} />
      <Button
        type="button"
        variant="outline"
        className={styles.signOut}
        onClick={signOut}
        loading={isSigningOut}
      >
        <LogOut size={16} aria-hidden />
        {LABELS.signOut}
      </Button>
    </nav>
  );
}
