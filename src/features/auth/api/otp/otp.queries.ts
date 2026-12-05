"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authApi } from "../auth/auth.api";
import {
  cartApi,
  cartKeys,
  clearClientGuestSessionCookie,
} from "@/features/cart";
import { useAuthStore, postAuthPath } from "@/shared/stores/auth/auth.store";
import { isWorkspaceRole } from "@/shared/utils/roles/roles";
import { profilePathForRole } from "@/shared/utils/navigation/profilePaths";
import { navigateReplace } from "@/shared/utils/navigation/navigate";
import { persistSessionUser } from "@/shared/api/client/sessionAdapter";
import type { RoleName } from "@/shared/api/types";

export function useRequestOtp() {
  return useMutation({
    mutationFn: (email: string) => authApi.requestOtp(email),
  });
}

export function useOtpLogin() {
  const setSession = useAuthStore((state) => state.setSession);
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: ({
      email,
      code,
    }: {
      email: string;
      code: string;
      redirect?: string | null;
    }) => authApi.verifyOtp(email, code),
    onSuccess: async (data, variables) => {
      setSession(data.accessToken, data.user);
      persistSessionUser(data.user);
      useAuthStore.getState().setAuthBootstrapped(true);
      if (!isWorkspaceRole(data.user.role as RoleName)) {
        try {
          const cart = await cartApi.mergeGuest();
          clearClientGuestSessionCookie();
          queryClient.setQueriesData({ queryKey: cartKeys.all }, cart);
        } catch {
          void queryClient.invalidateQueries({ queryKey: cartKeys.all });
        }
      }
      const nextPath = data.user.mustChangePassword
        ? profilePathForRole(data.user.role as RoleName, "security")
        : postAuthPath(
            data.user.role as RoleName,
            variables.redirect,
            data.user.vendorStatus,
          );
      navigateReplace(router, nextPath);
    },
  });
}
