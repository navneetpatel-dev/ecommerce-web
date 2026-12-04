import { useRef } from "react";
import { useCheckoutPlacementOperation } from "./useCheckoutPlacementOperation.hook";
import { useRouter } from "next/navigation";
import { useCheckoutStore } from "@/features/checkout/store/checkout.store";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { useCart } from "@/features/cart";
import { resolveCheckoutCouponCodes } from "../../utils/checkout/checkoutCouponCodes.utils";
import { buildPlaceOrderPayload } from "../../utils/checkout/placeOrderPayload.utils";
import {
  usePaymentNotice,
  type PaymentNotice,
} from "../payment/usePaymentNotice/index";
import { useRestoreCancelledCheckout } from "./useRestoreCancelledCheckout/index";
import { useResetCheckoutOnOrderPlaced } from "./useCheckoutSession.hook";
import { useCheckoutPaymentPhase } from "../payment/useCheckoutPaymentPhase.hook";
import { useCheckoutQuoteState } from "./useCheckoutQuoteState.hook";
import { useOrderPlacementErrorHandler } from "./useOrderPlacementErrorHandler.hook";
import { usePendingOrderRecovery } from "./usePendingOrderRecovery.hook";
import { handleOrderPlacementSuccess } from "../../utils/checkout/orderPlacementSuccess.utils";

export type { PaymentNotice };

export function usePlaceOrderWithRazorpay() {
  const {
    addressId,
    shippingMethodByVendor,
    walletAmountToUse,
    giftWrap,
    giftMessage,
  } = useCheckoutStore();
  const { data: cart } = useCart();
  const couponCodes = resolveCheckoutCouponCodes(cart);
  const router = useRouter();
  const currentUser = useAuthStore((s) => s.currentUser);
  const placement = useCheckoutPlacementOperation(currentUser?.id);
  const placing = useRef(false);
  const { paymentNotice, showNotice, resetNotice, clearPaymentNotice } =
    usePaymentNotice();
  const { paymentPhase, setPaymentPhase, isPaymentOverlayOpen } =
    useCheckoutPaymentPhase();

  const {
    refetchCart,
    invalidateCheckoutQuote,
    clearCartCache,
    onOrderPlaced,
    invalidateWalletCache,
    ...quoteState
  } = useCheckoutQuoteState({
    addressId,
    shippingMethodByVendor,
    couponCodes,
    walletAmountToUse,
    giftWrap,
  });

  const { restoreCancelledCheckout, awaitPendingRestores } =
    useRestoreCancelledCheckout({
      showNotice,
      refetchCart,
      invalidateWalletCache,
      onPhaseChange: setPaymentPhase,
      onRestoreComplete: (orderId) => {
        clearPendingOrder(orderId);
        invalidateCheckoutQuote();
      },
    });

  const { pendingOrderIdRef, clearPendingOrder, recoverPendingCheckout } =
    usePendingOrderRecovery(restoreCancelledCheckout);

  const handlePlaceOrderError = useOrderPlacementErrorHandler({
    showNotice,
    restoreCancelledCheckout,
    clearCartCache,
    invalidateCheckoutQuote,
  });

  const handleOrderPlaced = useResetCheckoutOnOrderPlaced(onOrderPlaced);
  const handlePlaceOrder = async (method: string) => {
    const { quote, isQuoteLoading, isQuoteError } = quoteState;
    const blocked =
      !addressId ||
      !quote?.quoteRevision ||
      placing.current ||
      isQuoteLoading ||
      isQuoteError ||
      paymentPhase !== "idle" ||
      placement.isPending;
    if (blocked) return;
    placing.current = true;
    resetNotice();

    await awaitPendingRestores()
      .then(() => recoverPendingCheckout({ silent: true }))
      .catch(() => undefined);
    setPaymentPhase("placing");

    try {
      const { apiPaymentMethod, apiWalletAmount, payload } =
        buildPlaceOrderPayload({
          method,
          addressId,
          couponCodes,
          shippingMethodByVendor,
          walletAmountToUse,
          giftWrap,
          giftMessage,
          expectedGrandTotal: quote.grandTotal,
          quoteRevision: quote.quoteRevision,
        });

      const result = await placement.submit(payload);
      if (!result) {
        setPaymentPhase("redirecting");
        return;
      }
      pendingOrderIdRef.current = result.orderId;

      if (apiWalletAmount > 0) invalidateWalletCache();
      await handleOrderPlacementSuccess({
        result,
        apiPaymentMethod,
        router,
        currentUser,
        showNotice,
        clearCartCache,
        onOrderPlaced: handleOrderPlaced,
        restoreCancelledCheckout,
        setPaymentPhase,
        clearPendingOrder,
      });
    } catch (err) {
      setPaymentPhase("idle");
      await handlePlaceOrderError(err, pendingOrderIdRef.current);
    } finally {
      placing.current = false;
    }
  };

  return {
    handlePlaceOrder,
    ...quoteState,
    isPending: placement.isPending,
    paymentPhase,
    isPaymentOverlayOpen,
    paymentNotice,
    clearPaymentNotice,
  };
}
