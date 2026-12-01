import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { persistSessionUser } from "@/shared/api/client/sessionAdapter";
import { STORAGE_KEYS } from "@/shared/constants/storage/storage";
import { PATHS } from "@/shared/constants/paths/paths";
import type { CurrentUser } from "@/shared/api/types";
function readStashedImpersonationSession(): {
  accessToken: string;
  user: CurrentUser;
} | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(
    STORAGE_KEYS.IMPERSONATION_ORIGINAL_SESSION,
  );
  if (!raw) return null;
  try {
    const stashed = JSON.parse(raw) as {
      accessToken?: string;
      user?: CurrentUser;
    };
    if (!stashed.accessToken || !stashed.user) return null;
    return { accessToken: stashed.accessToken, user: stashed.user };
  } catch {
    return null;
  }
}

export function restoreImpersonationOrigin(): boolean {
  const stashed = readStashedImpersonationSession();
  if (!stashed) return false;
  window.localStorage.removeItem(STORAGE_KEYS.IMPERSONATION_ORIGINAL_SESSION);
  useAuthStore.getState().setSession(stashed.accessToken, stashed.user);
  persistSessionUser(stashed.user);
  window.location.assign(PATHS.admin.root);
  return true;
}
