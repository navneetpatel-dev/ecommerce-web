"use client";

import { useCheckoutPage } from "../../hooks/page-view/useCheckoutPage.hook";
import { CheckoutPageView } from "../../components/page-view/CheckoutPageView/index";

export function CheckoutPage() {
  const checkout = useCheckoutPage();

  return (
    <CheckoutPageView
      isLoading={checkout.isLoading}
      hasItems={checkout.hasItems}
      step={checkout.step}
      addressId={checkout.addressId}
      shippingMethodByVendor={checkout.shippingMethodByVendor}
      addresses={checkout.addresses}
      paymentMethod={checkout.paymentMethod}
      walletAmountToUse={checkout.walletAmountToUse}
      giftWrap={checkout.giftWrap}
      giftMessage={checkout.giftMessage}
      quote={checkout.quote}
      isQuoteLoading={checkout.isQuoteLoading}
      isQuoteError={checkout.isQuoteError}
      quoteErrorMessage={checkout.quoteErrorMessage}
      isPending={checkout.isPending}
      paymentPhase={checkout.paymentPhase}
      isPaymentOverlayOpen={checkout.isPaymentOverlayOpen}
      paymentNotice={checkout.paymentNotice}
      onClearPaymentNotice={checkout.clearPaymentNotice}
      isSavingAddress={checkout.isSavingAddress}
      groupedByVendor={checkout.groupedByVendor}
      deliveryArea={checkout.deliveryArea}
      subtotal={checkout.subtotal}
      subtotalPending={checkout.subtotalPending}
      amountsUnavailable={checkout.amountsUnavailable}
      onRetryAmounts={checkout.retryAmounts}
      estimatedTotal={checkout.estimatedTotal}
      estimatedTotalPending={checkout.estimatedTotalPending}
      cartPricingPreview={checkout.cartPricingPreview}
      shippingReady={checkout.shippingReady}
      hasUnavailableItems={checkout.hasUnavailableItems}
      onStepClick={checkout.onStepClick}
      onSelectAddress={checkout.onSelectAddress}
      onSelectShipping={checkout.onSelectShipping}
      onContinueToShipping={checkout.onContinueToShipping}
      onContinueToPayment={checkout.onContinueToPayment}
      onBackToShipping={checkout.onBackToShipping}
      onBackToPayment={checkout.onBackToPayment}
      onSelectPayment={checkout.onSelectPayment}
      onWalletAmountChange={checkout.onWalletAmountChange}
      onGiftWrapChange={checkout.onGiftWrapChange}
      onGiftMessageChange={checkout.onGiftMessageChange}
      onContinueToReview={checkout.onContinueToReview}
      onPlaceOrder={checkout.onPlaceOrder}
      onCreateAddress={checkout.onCreateAddress}
      onUpdateAddress={checkout.onUpdateAddress}
    />
  );
}
