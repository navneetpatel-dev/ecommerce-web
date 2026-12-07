"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { persistSessionUser } from "@/shared/api/client/sessionAdapter";
import { navigate } from "@/shared/utils/navigation/navigate";
import { PATHS } from "@/shared/constants/paths/paths";
import { authApi } from "./auth.api";

export const sessionKeys = {
  all: ["auth", "sessions"] as const,
};

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) => authApi.forgotPassword(email),
  });
}

export function useResetPassword() {
  const router = useRouter();
  return useMutation({
    mutationFn: (input: { token: string; newPassword: string }) =>
      authApi.resetPassword(input.token, input.newPassword),
    onSuccess: () => navigate(router, PATHS.login),
  });
}

/**
 * Click-only verification (see the auth service) — the person verifying is
 * essentially never logged in in this browser (registration no longer
 * grants a session), so there's no local session state to refresh here.
 */
export function useVerifyEmail() {
  return useMutation({
    mutationFn: (token: string) => authApi.verifyEmail(token),
  });
}

export function useResendVerification() {
  return useMutation({
    mutationFn: () => authApi.resendVerification(),
  });
}

/** Unauthenticated counterpart — for someone blocked at login by an unverified email. */
export function useResendVerificationByEmail() {
  return useMutation({
    mutationFn: (email: string) => authApi.resendVerificationByEmail(email),
  });
}

export function useChangePassword() {
  const router = useRouter();
  return useMutation({
    mutationFn: (input: { currentPassword: string; newPassword: string }) =>
      authApi.changePassword(input),
    onSuccess: (result) => {
      if (result.session) {
        useAuthStore
          .getState()
          .setSession(result.session.accessToken, result.session.user);
        persistSessionUser(result.session.user);
      } else if (result.signInRequired) {
        useAuthStore.getState().clearSession();
        router.replace("/login");
      }
    },
  });
}

export function useRevokeSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (family: string) => authApi.revokeSession(family),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: sessionKeys.all });
    },
  });
}

export function useRevokeOtherSessions() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => authApi.revokeOtherSessions(),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: sessionKeys.all });
    },
  });
}
