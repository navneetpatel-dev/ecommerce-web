"use client";

import { useCallback, useState } from "react";
import {
  loadRazorpayScript,
  getRazorpayCheckoutConfig,
  getRazorpayCheckoutMethods,
  getRazorpayCheckoutTheme,
} from "@/features/checkout";
import { ApiError } from "@/shared/types/apiError.types";
import {
  getApiErrorMessage,
  parseApiFieldErrors,
} from "@/shared/utils/api-errors/apiErrorMessage";
import { getFormLevelApiError } from "@/shared/utils/api-errors/applyApiFormErrors";
import {
  giftCardsApi,
  type AdminIssueGiftCardPayload,
} from "../../api/gift-cards/giftCards.api";
import type { GiftCardPurchaseField } from "../../utils/purchase/giftCardPurchaseValidation";

type PurchasePhase = "idle" | "opening" | "verifying";

export function useGiftCardPurchase(createCheckout = giftCardsApi.purchase) {
  const [phase, setPhase] = useState<PurchasePhase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<GiftCardPurchaseField, string>>
  >({});
  const [successAmount, setSuccessAmount] = useState<number | null>(null);
  const [successEmail, setSuccessEmail] = useState<string | null>(null);

  const clearFieldError = useCallback((field: GiftCardPurchaseField) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const purchase = useCallback(
    async (payload: AdminIssueGiftCardPayload): Promise<boolean> => {
      setError(null);
      setFieldErrors({});
      setSuccessAmount(null);
      setSuccessEmail(null);
      setPhase("opening");

      try {
        const checkout = await createCheckout(payload);
        await loadRazorpayScript();
        if (!window.Razorpay) {
          throw new Error("Payment could not start. Please try again.");
        }

        const theme = getRazorpayCheckoutTheme();
        const rzp = new window.Razorpay({
          key: checkout.keyId,
          order_id: checkout.razorpayOrderId,
          amount: checkout.amount,
          currency: checkout.currency,
          name: "Gift Card",
          description: `Gift card for ${payload.recipientEmail}`,
          theme,
          method: getRazorpayCheckoutMethods(),
          config: getRazorpayCheckoutConfig(),
          ...(checkout.checkoutConfigId
            ? { checkout_config_id: checkout.checkoutConfigId }
            : {}),
          modal: {
            backdropclose: true,
            escape: true,
            ondismiss: () => setPhase("idle"),
          },
          handler: async (response) => {
            setPhase("verifying");
            try {
              await giftCardsApi.verify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                giftCardId: checkout.giftCardId,
              });
              setSuccessAmount(payload.amount);
              setSuccessEmail(payload.recipientEmail);
            } catch (err) {
              setError(
                getApiErrorMessage(
                  err,
                  "Payment succeeded but confirmation is taking longer than expected. We'll email the gift card once it's confirmed.",
                ),
              );
            } finally {
              setPhase("idle");
            }
          },
        });

        rzp.on("payment.failed", (resp) => {
          setPhase("idle");
          setError(
            resp.error?.description || "Payment failed. Please try again.",
          );
        });

        rzp.open();
        return true;
      } catch (err) {
        setPhase("idle");
        if (err instanceof ApiError) {
          const parsed = parseApiFieldErrors(err.details);
          if (Object.keys(parsed).length > 0) {
            setFieldErrors(
              parsed as Partial<Record<GiftCardPurchaseField, string>>,
            );
          }
        }
        setError(
          getFormLevelApiError(err, "Something went wrong. Please try again."),
        );
        return false;
      }
    },
    [createCheckout],
  );

  return {
    purchase,
    phase,
    isBusy: phase !== "idle",
    error,
    fieldErrors,
    clearFieldError,
    successAmount,
    successEmail,
    reset: () => {
      setError(null);
      setFieldErrors({});
      setSuccessAmount(null);
      setSuccessEmail(null);
    },
  };
}
