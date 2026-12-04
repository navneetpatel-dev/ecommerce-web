import { useEffect } from "react";
import { ApiError } from "@/shared/types/apiError.types";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { useCheckoutQuote } from "../../api/checkout/checkout.queries";
import { useCheckoutStore } from "../../store/checkout.store";
import { toApiPaymentMethod } from "../../utils/checkout/placeOrderPayload.utils";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { LABELS } from "@/shared/constants/labels";
import { useCheckoutCacheActions } from "./useCheckoutCacheActions.hook";

interface UseCheckoutQuoteStateInput {
  addressId: string | null;
  shippingMethodByVendor: Record<string, string>;
  couponCodes: string[] | undefined;
  walletAmountToUse: number;
  giftWrap: boolean;
}

/** Fetches the live checkout quote and wires the cache-invalidation actions that key off it. */
export function useCheckoutQuoteState({
  addressId,
  shippingMethodByVendor,
  couponCodes,
  walletAmountToUse,
  giftWrap,
}: UseCheckoutQuoteStateInput) {
  // Sent so cashback offers limited to a payment method show once one is picked.
  const paymentMethod = useCheckoutStore((s) => s.paymentMethod);
  const selectedWalletAmount =
    paymentMethod === "wallet" ? walletAmountToUse : 0;
  const debouncedWalletAmount = useDebouncedValue(selectedWalletAmount, 300);
  const quoteInput = {
    addressId,
    shippingMethodByVendor,
    couponCodes,
    walletAmountToUse: debouncedWalletAmount,
    giftWrap,
    paymentMethod: paymentMethod
      ? toApiPaymentMethod(paymentMethod)
      : undefined,
  };
  const {
    data: quote,
    isLoading: isQuoteLoading,
    isPlaceholderData,
    isError: isQuoteError,
    error: quoteError,
  } = useCheckoutQuote(quoteInput);

  const cacheActions = useCheckoutCacheActions(quoteInput);
  const { refetchCart } = cacheActions;

  // A coupon stopped working since the cart last loaded: reload it, which drops the code
  // from the next quote and shows why on the page, instead of leaving checkout stuck.
  const quoteCouponError =
    quoteError instanceof ApiError && quoteError.code?.startsWith("COUPON_");
  useEffect(() => {
    if (quoteCouponError) void refetchCart();
  }, [quoteCouponError, refetchCart]);

  return {
    quote,
    isQuoteLoading:
      isQuoteLoading ||
      isPlaceholderData ||
      selectedWalletAmount !== debouncedWalletAmount,
    isQuoteError,
    quoteErrorMessage: isQuoteError
      ? getApiErrorMessage(quoteError, LABELS.summaryLoadFailed)
      : undefined,
    ...cacheActions,
  };
}
