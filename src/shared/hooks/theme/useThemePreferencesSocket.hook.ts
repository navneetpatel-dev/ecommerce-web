"use client";

import { useEffect } from "react";
import type { QueryClient } from "@tanstack/react-query";
import type { Socket } from "socket.io-client";
import { SOCKET_BASE_URL } from "@/shared/config/appConfig";
import {
  isOwnThemeSession,
  themePreferencesKey,
} from "@/shared/api/themePreferences.api";
import { useAuthStore } from "@/shared/stores/auth/auth.store";

export function useThemePreferencesSocket(
  accountId: string | null,
  client: QueryClient,
) {
  const accessToken = useAuthStore((state) =>
    accountId ? state.accessToken : null,
  );
  useEffect(() => {
    if (!accountId || !accessToken) return;
    let stopped = false;
    let socket: Socket | undefined;
    const key = themePreferencesKey(accountId);
    const sync = async () => {
      if (stopped || !isOwnThemeSession(accountId)) return;
      await client.cancelQueries({ queryKey: key, exact: true });
      if (stopped || !isOwnThemeSession(accountId)) return;
      await client.invalidateQueries({ queryKey: key, exact: true });
    };

    void import("socket.io-client")
      .then(({ io }) => {
        if (stopped || !isOwnThemeSession(accountId)) return;
        socket = io(SOCKET_BASE_URL, {
          path: "/socket.io",
          addTrailingSlash: Boolean(SOCKET_BASE_URL),
          auth: { token: accessToken, appearance: true },
        });
        socket.on("connect", sync);
        socket.on("theme-preferences:changed", sync);
      })
      .catch(() => {
        // Focus, reconnect and periodic queries provide delivery without sockets.
      });

    return () => {
      stopped = true;
      socket?.disconnect();
    };
  }, [accountId, accessToken, client]);
}
