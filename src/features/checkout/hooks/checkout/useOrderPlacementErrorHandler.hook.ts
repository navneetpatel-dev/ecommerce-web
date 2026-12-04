import { useCallback } from "react";
import { ApiError, isApiErrorCode } from "@/shared/types/apiError.types";
import { ERROR_CODES } from "@/shared/constants/http/errors";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { PaymentNotice } from "../payment/usePaymentNotice/index";

const CART_EMPTY_MESSAGE = "Cart is empty";

function isCartEmptyError(err: unknown): boolean {
  return (
    err instanceof ApiError &&
    err.code === ERROR_CODES.VALIDATION_ERROR &&
    err.message === CART_EMPTY_MESSAGE
  );
}

interface UseOrderPlacementErrorHandlerOptions {
  showNotice: (notice: PaymentNotice) => void;
  restoreCancelledCheckout: (
    orderId: string,
    notice: PaymentNotice | null,
    options?: { silent?: boolean },
  ) => Promise<void>;
  clearCartCache: () => void;
  invalidateCheckoutQuote: () => void;
}

/** Failure branch of place-order: cart-empty recovery vs. a plain error notice (Rule 3). */
export function useOrderPlacementErrorHandler({
  showNotice,
  restoreCancelledCheckout,
  clearCartCache,
  invalidateCheckoutQuote,
}: UseOrderPlacementErrorHandlerOptions) {
  return useCallback(
    async (err: unknown, pendingOrderId: string | null) => {
      if (isApiErrorCode(err, ERROR_CODES.CHECKOUT_QUOTE_CHANGED)) {
        clearCartCache();
        invalidateCheckoutQuote();
        showNotice({
          variant: "warning",
          title: LABELS.checkoutQuoteChangedTitle,
          description: LABELS.checkoutQuoteChangedBody,
        });
        return;
      }
      if (isApiErrorCode(err, ERROR_CODES.CHECKOUT_TOTAL_CHANGED)) {
        // Nothing was placed: show the new total and let the customer decide.
        invalidateCheckoutQuote();
        showNotice({
          variant: "warning",
          title: LABELS.checkoutTotalChangedTitle,
          description: LABELS.checkoutTotalChangedBody,
        });
        return;
      }
      if (isCartEmptyError(err) && pendingOrderId) {
        try {
          await restoreCancelledCheckout(pendingOrderId, {
            variant: "info",
            title: LABELS.cartEmptyCheckoutTitle,
            description: LABELS.cartEmptyCheckoutBody,
          });
        } catch {
          showNotice({
            variant: "danger",
            title: LABELS.placeOrderFailedTitle,
            description: LABELS.placeOrderFailedBody,
          });
        }
        return;
      }

      const isItemsUnavailable =
        err instanceof ApiError && err.code === ERROR_CODES.ITEMS_UNAVAILABLE;
      const description = isItemsUnavailable
        ? LABELS.removeUnavailableToCheckout
        : getApiErrorMessage(err, LABELS.placeOrderFailedBody);
      showNotice({
        variant: isItemsUnavailable ? "warning" : "danger",
        title: isItemsUnavailable
          ? LABELS.itemsUnavailableTitle
          : LABELS.placeOrderFailedTitle,
        description,
      });
      if (isItemsUnavailable) {
        clearCartCache();
      }
    },
    [
      showNotice,
      restoreCancelledCheckout,
      clearCartCache,
      invalidateCheckoutQuote,
    ],
  );
}
