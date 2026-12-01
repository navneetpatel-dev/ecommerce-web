import { useEffect } from "react";
import { authApi } from "../../api/auth/auth.api";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { persistSessionUser } from "@/shared/api/client/sessionAdapter";
/** Role changes made by another admin become visible without waiting for token expiry. */
export function useCurrentAccountRefresh() {
  const id = useAuthStore((state) => state.currentUser?.id);
  const ready = useAuthStore(
    (state) => state.authBootstrapped && Boolean(state.accessToken),
  );
  const impersonating = useAuthStore((state) =>
    Boolean(state.currentUser?.impersonatedBy),
  );
  useEffect(() => {
    if (!ready || !id || impersonating) return;
    const controller = new AbortController();
    let running = false;
    const refresh = async () => {
      if (document.visibilityState !== "visible" || running) return;
      const requestedToken = useAuthStore.getState().accessToken;
      if (!requestedToken) return;
      running = true;
      try {
        const user = await authApi.me(controller.signal);
        const current = useAuthStore.getState();
        if (
          !controller.signal.aborted &&
          current.currentUser?.id === id &&
          user.id === id &&
          current.accessToken === requestedToken
        ) {
          current.setSession(current.accessToken, user);
          persistSessionUser(user);
        }
      } catch {
        /* Transient background reads must not destroy a valid session. */
      } finally {
        running = false;
      }
    };
    const timer = setInterval(refresh, 60_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [id, ready, impersonating]);
}
