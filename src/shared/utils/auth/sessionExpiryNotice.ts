import { STORAGE_KEYS } from "@/shared/constants/storage/storage";

/** Marks that the next login view should explain the forced sign-out. */
export function markForcedSignOut(reason?: string) {
  try {
    window.sessionStorage.removeItem(
      reason
        ? STORAGE_KEYS.SESSION_EXPIRED_NOTICE
        : STORAGE_KEYS.SIGN_OUT_REASON,
    );
    if (reason) {
      window.sessionStorage.setItem(STORAGE_KEYS.SIGN_OUT_REASON, reason);
    } else {
      window.sessionStorage.setItem(STORAGE_KEYS.SESSION_EXPIRED_NOTICE, "1");
    }
  } catch {
    /* storage unavailable — the notice is best-effort */
  }
}

/** Read a notice only after hydration, then remove it for subsequent visits. */
function consume(key: string): string | null {
  try {
    const found = window.sessionStorage.getItem(key);
    if (found !== null) window.sessionStorage.removeItem(key);
    return found;
  } catch {
    return null;
  }
}

/** The forced sign-out was an expired session. */
export function consumeForcedSignOut(): boolean {
  return consume(STORAGE_KEYS.SESSION_EXPIRED_NOTICE) === "1";
}

/** What the server said when it ended the session, if it gave a reason. */
export function consumeSignOutReason(): string | null {
  return consume(STORAGE_KEYS.SIGN_OUT_REASON);
}
