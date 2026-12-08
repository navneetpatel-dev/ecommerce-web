"use client";

import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { useLogout } from "@/features/auth";
import { LABELS } from "@/shared/constants/labels";
import {
  SHOPPER_MENU_GROUPS,
  type AccountMenuGroup,
} from "@/shared/constants/navigation/accountMenuGroups";
import { profilePathForRole } from "@/shared/utils/navigation/profilePaths";
import type { AccountNavItem } from "../../types/layout/types";

/** Everything the desktop sidebar and account menu offer, as one list for phones. */
export function useAccountMobileMenu(sections: AccountNavItem[]) {
  const user = useAuthStore((s) => s.currentUser);
  const logout = useLogout();

  const accountGroup: AccountMenuGroup = {
    title: LABELS.accountMenuAccount,
    // The overview is this page itself, shown under the menu.
    links: sections
      .filter((section) => section.id !== "overview")
      .map((section) => ({
        href: profilePathForRole(user?.role, section.id),
        // The shopping group below has "Orders" too; this one is the profile's summary.
        label:
          section.id === "orders" ? LABELS.ordersAndActivity : section.label,
      })),
  };

  return {
    name: user?.name,
    email: user?.email,
    groups: [accountGroup, ...SHOPPER_MENU_GROUPS],
    signOut: () => logout.mutate(),
    isSigningOut: logout.isPending,
  };
}
