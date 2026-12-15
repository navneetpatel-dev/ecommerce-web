"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchThemePreferences,
  themePreferencesKey,
} from "@/shared/api/themePreferences.api";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { supportsPersonalTheme } from "@/shared/config/themePresets/personalThemes";
import { useThemePreferencesSocket } from "./useThemePreferencesSocket.hook";

export function useThemeAccount() {
  const account = useAuthStore((state) => state.currentUser);
  const authenticated = useAuthStore((state) => Boolean(state.accessToken));
  return authenticated &&
    account &&
    !account.impersonatedBy &&
    supportsPersonalTheme(account.role)
    ? account
    : null;
}

export function useThemePreferencesQuery(
  accountId: string | null,
  observeOnly = false,
) {
  return useQuery({
    queryKey: themePreferencesKey(accountId),
    queryFn: ({ signal }) => fetchThemePreferences(accountId!, signal),
    enabled: Boolean(accountId) && !observeOnly,
    staleTime: 15_000,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
    refetchOnReconnect: "always",
    refetchInterval: 30_000,
  });
}

export function useThemePreferences() {
  const account = useThemeAccount();
  const accountId = account?.id ?? null;
  const client = useQueryClient();
  const query = useThemePreferencesQuery(accountId);
  useThemePreferencesSocket(accountId, client);
  return { account, preferences: query.data };
}
