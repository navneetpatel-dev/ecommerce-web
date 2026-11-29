import { afterEach, describe, expect, it, vi } from "vitest";
import { refreshSessionOrThrow } from "@/shared/api/client/internal/sessionRefresh";
import {
  consumeForcedSignOut,
  consumeSignOutReason,
} from "@/shared/utils/auth/sessionExpiryNotice";

const message =
  "Your seller account is suspended, so you cannot sign in or use it. Reason: Counterfeit goods.";

describe("a seller suspended while signed in", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("is signed out with the server's explanation, not 'session expired'", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            success: false,
            error: { code: "SELLER_ACCOUNT_SUSPENDED", message },
          }),
          { status: 401, headers: { "Content-Type": "application/json" } },
        ),
      ),
    );
    await expect(refreshSessionOrThrow()).rejects.toThrow();
    expect(consumeSignOutReason()).toBe(message);
    expect(consumeForcedSignOut()).toBe(false);
  });
});
