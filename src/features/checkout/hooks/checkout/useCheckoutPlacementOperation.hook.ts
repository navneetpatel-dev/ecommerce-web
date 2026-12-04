import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { PATHS } from "@/shared/constants/paths/paths";
import { isApiErrorCode } from "@/shared/types/apiError.types";
import { isUnconfirmedWrite } from "@/shared/api/client/idempotentWrite";
import { usePlaceOrder } from "../../api/checkout/checkout.queries";
import { checkoutApi } from "../../api/checkout/checkout.api";

export function useCheckoutPlacementOperation(userId?: string) {
  const router = useRouter();
  const mutation = usePlaceOrder();
  const storageKey = userId ? `checkout-placement:${userId}` : null;
  const volatile = useRef<{ owner: string | null; key: string | null }>(null);
  const read = () => {
    const fallback =
      volatile.current?.owner === storageKey ? volatile.current.key : null;
    try {
      return (storageKey && sessionStorage.getItem(storageKey)) || fallback;
    } catch {
      return fallback;
    }
  };
  const save = (key: string | null) => {
    volatile.current = { owner: storageKey, key };
    if (!storageKey) return;
    try {
      if (key) sessionStorage.setItem(storageKey, key);
      else sessionStorage.removeItem(storageKey);
    } catch {
      // The in-memory key is usable for retries in the current page.
    }
  };

  useEffect(() => {
    if (!storageKey) return;
    const keyName = storageKey;
    let active = true;
    async function recover() {
      let key: string | null = null;
      try {
        key = sessionStorage.getItem(keyName);
        if (!key) return;
        const result = await checkoutApi.recoverPlacement(key);
        if (!active || !result || sessionStorage.getItem(keyName) !== key)
          return;
        sessionStorage.removeItem(keyName);
        router.replace(PATHS.order(result.orderId));
      } catch (error) {
        if (active && isApiErrorCode(error, "CHECKOUT_RETRY_REQUIRED")) {
          try {
            if (sessionStorage.getItem(keyName) === key)
              sessionStorage.removeItem(keyName);
          } catch {
            // Storage is optional.
          }
        }
      }
    }
    void recover();
    return () => {
      active = false;
    };
  }, [router, storageKey]);

  const submit = async (body: Parameters<typeof checkoutApi.placeOrder>[0]) => {
    const key = read() ?? crypto.randomUUID();
    save(key);
    try {
      const result = await mutation.mutateAsync({ body, key });
      save(null);
      return result;
    } catch (error) {
      if (
        isApiErrorCode(error, "CREATION_PAYLOAD_CONFLICT") ||
        isApiErrorCode(error, "CREATION_OPERATION_EXPIRED")
      ) {
        const existing = await checkoutApi.recoverPlacement(key);
        if (existing) {
          save(null);
          router.replace(PATHS.order(existing.orderId));
          return null;
        }
      }
      if (!isUnconfirmedWrite(error)) save(null);
      throw error;
    }
  };
  return { submit, isPending: mutation.isPending };
}
