import { create } from "zustand";
import type { RoleName } from "@/shared/constants/labels";
import type { CurrentUser } from "@/shared/api/types";
import { clearPersistedCredentials } from "@/shared/api/client/sessionAdapter";
import { useExportJobsStore } from "@/shared/stores/exports/exportJobs.store";
import {
  defaultRouteForRole as defaultRouteForRoleFromSurface,
  postAuthPath as postAuthPathFromSurface,
} from "@/shared/utils/roles/roleSurface";

interface AuthState {
  accessToken: string | null;
  currentUser: CurrentUser | null;
  /** False until silent refresh finishes (or is confirmed absent). Prevents cart race on refresh. */
  authBootstrapped: boolean;
  setSession: (token: string, user: CurrentUser) => void;
  setAccessToken: (token: string) => void;
  clearSession: () => void;
  setAuthBootstrapped: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  currentUser: null,
  authBootstrapped: false,
  setSession: (accessToken, currentUser) => {
    if (get().currentUser?.id !== currentUser.id) {
      useExportJobsStore.setState({ jobs: [] });
    }
    set({ accessToken, currentUser });
  },
  setAccessToken: (accessToken) => set({ accessToken }),
  /**
   * Clears the in-memory session AND the persisted credentials (Rule 21:
   * single storage owner — components never touch storage directly).
   */
  clearSession: () => {
    clearPersistedCredentials();
    useExportJobsStore.setState({ jobs: [] });
    set({ accessToken: null, currentUser: null });
  },
  setAuthBootstrapped: (authBootstrapped) => set({ authBootstrapped }),
}));

export function defaultRouteForRole(
  role: RoleName,
  vendorStatus?: string | null,
): string {
  return defaultRouteForRoleFromSurface(role, vendorStatus);
}

export function postAuthPath(
  role: RoleName,
  redirect?: string | null,
  vendorStatus?: string | null,
): string {
  return postAuthPathFromSurface(role, redirect, vendorStatus);
}
