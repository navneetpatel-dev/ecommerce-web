"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { LABELS } from "@/shared/constants/labels";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { isWorkspaceRole } from "@/shared/utils/roles/roles";
import type {
  AccountNavItem,
  AccountSectionId,
} from "../../types/layout/types";

interface UseAccountLayoutParams {
  sections: AccountNavItem[];
  activeSection: AccountSectionId;
}

export function useAccountLayout({
  sections,
  activeSection,
}: UseAccountLayoutParams) {
  const role = useAuthStore((s) => s.currentUser?.role);
  const mustChangePassword = useAuthStore(
    (s) => s.currentUser?.mustChangePassword,
  );
  // Phones: /profile is the menu; a ?tab= address shows that one section.
  const onMenu = !useSearchParams().get("tab");
  const isWorkspace = isWorkspaceRole(role);

  const active = useMemo(
    () => sections.find((s) => s.id === activeSection) ?? sections[0]!,
    [sections, activeSection],
  );

  const settingsHint = isWorkspace
    ? LABELS.accountSettingsHintWorkspace
    : LABELS.accountSettingsHintCustomer;

  return {
    isWorkspace,
    showMobileMenu: !isWorkspace && !mustChangePassword && onMenu,
    showMobileBack: !isWorkspace && !mustChangePassword && !onMenu,
    active,
    settingsHint,
  };
}
