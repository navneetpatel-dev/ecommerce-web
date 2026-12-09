"use client";

import { useCart, resolveCartDisplayTotals } from "@/features/cart";
import { useCheckoutStore } from "@/features/checkout/store/checkout.store";
import { usePlaceOrderWithRazorpay } from "../checkout/usePlaceOrder.hook";
import { useCheckoutSession } from "../checkout/useCheckoutSession.hook";
import { useRequireAuth } from "@/shared/hooks/auth/useRequireAuth.hook";
import { useCheckoutAddresses } from "../address/useCheckoutAddresses.hook";
import {
  canAdvanceFromPayment,
  resolveCheckoutPageTotals,
} from "../../utils/checkout/checkoutDerivedState";
import { useCheckoutStepGuards } from "./useCheckoutStepGuards.hook";
import { useCheckoutStepNavigation } from "./useCheckoutStepNavigation.hook";
import { useCheckoutShippingReadiness } from "./useCheckoutShippingReadiness.hook";

/**
 * Checkout flow orchestration (Rule 3: address concern lives in
 * `useCheckoutAddresses`, step navigation in `useCheckoutStepNavigation`,
 * order placement in `usePlaceOrderWithRazorpay`).
 */
export function useCheckoutPage() {
  const {
    step,
    shippingMethodByVendor,
    paymentMethod,
    setStep,
    setShippingMethod,
    setPaymentMethod,
    walletAmountToUse,
    setWalletAmountToUse,
    giftWrap,
    giftMessage,
    setGiftWrap,
    setGiftMessage,
  } = useCheckoutStore();
  const {
    data: cart,
    isLoading: cartLoading,
    isError: cartError,
    refetch: refetchCart,
  } = useCart();
  const orderPlacement = usePlaceOrderWithRazorpay();
  const { requireAuth } = useRequireAuth();
  const addressesState = useCheckoutAddresses();

  const isLoading = cartLoading || addressesState.isLoadingAddresses;

  // Going to checkout always starts a fresh flow — step 1, whatever an earlier visit left
  // in the store (see `useCheckoutSession`).
  useCheckoutSession(cart?.items);

  const { groupedByVendor, hasUnavailableItems, shippingReady } =
    useCheckoutShippingReadiness({
      items: cart?.items,
      addresses: addressesState.addresses,
      addressId: addressesState.addressId,
      shippingMethodByVendor,
    });

  useCheckoutStepGuards({
    groupedByVendor,
    shippingReady,
    addressesResolved: addressesState.addresses !== undefined,
    quote: orderPlacement.quote,
    quoteResolved: Boolean(orderPlacement.quote) || orderPlacement.isQuoteError,
  });

  const displayTotals = resolveCartDisplayTotals(cart, { isError: cartError });
  const totals = resolveCheckoutPageTotals(displayTotals, orderPlacement.quote);

  const canAdvance = () =>
    canAdvanceFromPayment(
      paymentMethod,
      orderPlacement.quote,
      walletAmountToUse,
    );

  const navigation = useCheckoutStepNavigation({
    step,
    setStep,
    canAdvance,
    paymentMethod,
    requireAuth,
    handlePlaceOrder: orderPlacement.handlePlaceOrder,
  });

  return {
    step,
    addressId: addressesState.addressId,
    shippingMethodByVendor,
    paymentMethod,
    walletAmountToUse,
    giftWrap,
    giftMessage,
    addresses: addressesState.addresses,
    deliveryArea: addressesState.deliveryArea,
    quote: orderPlacement.quote,
    isQuoteLoading: orderPlacement.isQuoteLoading,
    isQuoteError: orderPlacement.isQuoteError,
    quoteErrorMessage: orderPlacement.quoteErrorMessage,
    isPending: orderPlacement.isPending,
    paymentPhase: orderPlacement.paymentPhase,
    isPaymentOverlayOpen: orderPlacement.isPaymentOverlayOpen,
    paymentNotice: orderPlacement.paymentNotice,
    clearPaymentNotice: orderPlacement.clearPaymentNotice,
    isLoading,
    groupedByVendor,
    subtotal: totals.subtotal,
    subtotalPending: totals.subtotalPending,
    estimatedTotal: totals.estimatedTotal,
    estimatedTotalPending: totals.estimatedTotalPending,
    amountsUnavailable: totals.amountsUnavailable,
    retryAmounts: () => {
      void refetchCart();
    },
    hasItems: Boolean(cart?.items?.length),
    cartPricingPreview: displayTotals.pricingPreview,
    hasUnavailableItems,
    shippingReady,
    isSavingAddress: addressesState.isSavingAddress,
    onStepClick: navigation.onStepClick,
    onSelectAddress: addressesState.onSelectAddress,
    onSelectShipping: setShippingMethod,
    onContinueToShipping: navigation.onContinueToShipping,
    onContinueToPayment: navigation.onContinueToPayment,
    onBackToShipping: navigation.onBackToShipping,
    onBackToPayment: navigation.onBackToPayment,
    onSelectPayment: setPaymentMethod,
    onWalletAmountChange: setWalletAmountToUse,
    onGiftWrapChange: setGiftWrap,
    onGiftMessageChange: setGiftMessage,
    onContinueToReview: navigation.onContinueToReview,
    onPlaceOrder: navigation.onPlaceOrder,
    onCreateAddress: addressesState.onCreateAddress,
    onUpdateAddress: addressesState.onUpdateAddress,
  };
}
