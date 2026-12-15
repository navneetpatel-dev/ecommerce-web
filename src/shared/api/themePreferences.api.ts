import { request } from "@/shared/api/client/internal/httpRequest";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import type { ThemePreferences } from "@/shared/config/themePresets/personalThemes";

const path = "/api/users/me/appearance";

export const themePreferencesKey = (accountId: string | null) =>
  ["own-theme-preferences", accountId] as const;

export function isOwnThemeSession(accountId: string): boolean {
  const { accessToken, currentUser } = useAuthStore.getState();
  return Boolean(
    accessToken && currentUser?.id === accountId && !currentUser.impersonatedBy,
  );
}

export function fetchThemePreferences(accountId: string, signal?: AbortSignal) {
  return request<ThemePreferences>(
    path,
    {},
    {
      signal,
      isSessionCurrent: () => isOwnThemeSession(accountId),
    },
  );
}

export function saveThemePreferences(
  accountId: string,
  preferences: Partial<ThemePreferences>,
) {
  return request<ThemePreferences>(
    path,
    {
      method: "PATCH",
      body: JSON.stringify(preferences),
    },
    {
      isSessionCurrent: () => isOwnThemeSession(accountId),
    },
  );
}
