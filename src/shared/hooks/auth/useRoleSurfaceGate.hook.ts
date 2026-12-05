"use client";

import {
  profileBasePathForRole,
  profilePathForRole,
} from "@/shared/utils/navigation/profilePaths";
import { useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { RoleName } from "@/shared/constants/labels";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { isWorkspaceRole } from "@/shared/utils/roles/roles";
import {
  type AppSurface,
  deniedAccessRedirect,
  isPathAllowedForRole,
  surfaceForPath,
} from "@/shared/utils/roles/roleSurface";

interface UseRoleSurfaceGateResult {
  /** Whether children may render on this pass. */
  shouldRender: boolean;
  surface: AppSurface | null;
  /** Set when a signed-in Vendor or Super Admin visits a Marketplace route. */
  blockedMarketplaceRole: RoleName | null;
}

/**
 * Enforces role surfaces for every route (Rule 14: subscriptions and
 * routing effects live in hooks):
 * - Admin → /admin/* only (Marketplace shows custom blocked view)
 * - Vendor → /vendor/* dashboard only (Marketplace shows custom blocked view)
 * - Customer → storefront only (not /admin /vendor)
 * - Guests → storefront + auth; /admin|/vendor → login
 */
export function useRoleSurfaceGate(): UseRoleSurfaceGateResult {
  const pathname = usePathname();
  const router = useRouter();
  const authBootstrapped = useAuthStore((s) => s.authBootstrapped);
  const accessToken = useAuthStore((s) => s.accessToken);
  const currentUser = useAuthStore((s) => s.currentUser);
  const role = currentUser?.role;
  const requiresPassword = Boolean(currentUser?.mustChangePassword);
  const credentialPath = profileBasePathForRole(role);
  const credentialAllowed = !requiresPassword || pathname === credentialPath;
  const isImpersonating = Boolean(currentUser?.impersonatedBy);

  const authenticated = Boolean(accessToken && role);
  const surface = useMemo(() => surfaceForPath(pathname), [pathname]);
  const allowed = useMemo(
    () => isPathAllowedForRole(pathname, role, authenticated, isImpersonating),
    [authenticated, isImpersonating, pathname, role],
  );
  const isBlockedMarketplace = Boolean(
    authBootstrapped &&
    !allowed &&
    surface === "storefront" &&
    authenticated &&
    role &&
    isWorkspaceRole(role) &&
    !isImpersonating,
  );

  useEffect(() => {
    if (!authBootstrapped) return;
    if (requiresPassword && !credentialAllowed) {
      router.replace(profilePathForRole(role, "security"));
      return;
    }
    if (allowed || isBlockedMarketplace) return;
    router.replace(
      deniedAccessRedirect(
        pathname,
        role,
        authenticated,
        currentUser?.vendorStatus,
      ),
    );
  }, [
    allowed,
    isBlockedMarketplace,
    authBootstrapped,
    authenticated,
    currentUser?.vendorStatus,
    pathname,
    role,
    router,
    requiresPassword,
    credentialAllowed,
  ]);

  // Avoid flashing the wrong role's UI while deciding / redirecting.
  if (!authBootstrapped) {
    return {
      shouldRender: !(surface === "admin" || surface === "vendor"),
      surface,
      blockedMarketplaceRole: null,
    };
  }
  if (!credentialAllowed) {
    return { shouldRender: false, surface, blockedMarketplaceRole: null };
  }
  if (isBlockedMarketplace && role) {
    return { shouldRender: false, surface, blockedMarketplaceRole: role };
  }
  if (!allowed && surface !== "auth") {
    return { shouldRender: false, surface, blockedMarketplaceRole: null };
  }
  return { shouldRender: true, surface, blockedMarketplaceRole: null };
}
