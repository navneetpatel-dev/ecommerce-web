"use client";

import { useRoleSurfaceGate } from "@/shared/hooks/auth/useRoleSurfaceGate.hook";
import { MarketplaceRoleBlockedView } from "./MarketplaceRoleBlockedView.component";

/**
 * Enforces role surfaces for every route (see `useRoleSurfaceGate`).
 * Renders a role-specific restriction view when a Vendor or Super Admin visits
 * a Marketplace route, and hides unauthorized routes during redirects.
 */
export function RoleSurfaceGuard({ children }: { children: React.ReactNode }) {
  const { shouldRender, blockedMarketplaceRole } = useRoleSurfaceGate();

  if (blockedMarketplaceRole) {
    return <MarketplaceRoleBlockedView role={blockedMarketplaceRole} />;
  }
  if (!shouldRender) return null;
  return <>{children}</>;
}
