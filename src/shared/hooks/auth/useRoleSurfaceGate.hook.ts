"use client";

import {
  profileBasePathForRole,
  profilePathForRole,
} from "@/shared/utils/navigation/profilePaths";
import { useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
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
}

/**
 * Enforces role surfaces for every route (Rule 14: subscriptions and
 * routing effects live in hooks):
 * - Admin → /admin/* only (not storefront / vendor)
 * - Vendor → /vendor/* dashboard only (not storefront / admin)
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

  useEffect(() => {
    if (!authBootstrapped) return;
    if (requiresPassword && !credentialAllowed) {
      router.replace(profilePathForRole(role, "security"));
      return;
    }
    if (allowed) return;
    router.replace(deniedAccessRedirect(pathname, role, authenticated));
  }, [
    allowed,
    authBootstrapped,
    authenticated,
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
    };
  }
  if (!credentialAllowed) return { shouldRender: false, surface };
  if (!allowed && surface !== "auth") return { shouldRender: false, surface };
  return { shouldRender: true, surface };
}
