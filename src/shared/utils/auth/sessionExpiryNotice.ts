import { STORAGE_KEYS } from "@/shared/constants/storage/storage";

/**
 * One-shot notices for a forced sign-out, consumed once by the login form so it isn't silent:
 * "your session expired", or the server's own reason (a suspended seller). The module cache makes
 * repeated reads safe (React StrictMode double-invokes state initializers/effects in dev).
 */
const cache = new Map<string, string | null>();

/** Marks that the next login view should explain the forced sign-out. */
export function markForcedSignOut(reason?: string) {
  try {
    if (reason) {
      window.sessionStorage.setItem(STORAGE_KEYS.SIGN_OUT_REASON, reason);
    } else {
      window.sessionStorage.setItem(STORAGE_KEYS.SESSION_EXPIRED_NOTICE, "1");
    }
  } catch {
    /* storage unavailable — the notice is best-effort */
  }
}

/** Reads (and clears) one notice; stable across repeated calls once it has been found. */
function consume(key: string): string | null {
  const known = cache.get(key);
  if (known !== undefined) return known;
  try {
    const found = window.sessionStorage.getItem(key);
    cache.set(key, found);
    if (found !== null) window.sessionStorage.removeItem(key);
    return found;
  } catch {
    cache.set(key, null);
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
