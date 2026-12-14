"use client";

import type { CheckoutQuote } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { CheckoutBackAction } from "../page-view/CheckoutBackAction.component";
import { CheckoutStepActions } from "../page-view/CheckoutStepActions.component";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { Textarea } from "@/shared/components/ui/textarea";
import { PayableSummary } from "./ReviewStep/PayableSummary.component";
import { VendorBreakdownsList } from "./VendorBreakdownsList.component";
import { UnavailableItemsWarning } from "./UnavailableItemsWarning.component";
import { useReviewStep } from "../../hooks/review/useReviewStep.hook";
import { REVIEW_STEP_STYLES } from "../../styles/review/reviewStep.styles";

interface ReviewStepProps {
  quote: CheckoutQuote | null;
  cashOnDelivery?: boolean;
  isQuoteLoading?: boolean;
  isQuoteError?: boolean;
  quoteErrorMessage?: string;
  isPending: boolean;
  hasUnavailableItems?: boolean;
  giftWrap?: boolean;
  giftMessage?: string;
  onGiftWrapChange?: (giftWrap: boolean) => void;
  onGiftMessageChange?: (giftMessage: string) => void;
  onPlaceOrder: () => void;
  onBack: () => void;
  /**
   * Where the failure card sends the customer when the quote cannot be priced. The causes
   * (no rate for the address, an unserviceable method) live in the delivery steps, not in
   * payment, so this shortcut goes directly to the shipping step.
   */
  onFixDelivery?: () => void;
}

/** Order review step: vendor breakdowns + payable summary + actions. */
export function ReviewStep(props: ReviewStepProps) {
  const {
    quote,
    cashOnDelivery,
    isQuoteLoading,
    isQuoteError,
    quoteErrorMessage,
    isPending,
    hasUnavailableItems,
    giftWrap = false,
    giftMessage = "",
    onGiftWrapChange,
    onGiftMessageChange,
    onPlaceOrder,
    onBack,
    onFixDelivery,
  } = props;

  const {
    payable,
    showsUnavailableWarning,
    placeOrderDisabled,
    handleGiftWrapCheckedChange,
    handleGiftMessageChange,
  } = useReviewStep({
    quote,
    isQuoteLoading,
    isQuoteError,
    hasUnavailableItems,
    onGiftWrapChange,
    onGiftMessageChange,
  });

  const actions = (
    <CheckoutStepActions
      back={{
        label: LABELS.backToPayment,
        onClick: onBack,
        disabled: isPending,
      }}
      label={LABELS.placeOrder}
      mobileLabel={LABELS.placeOrder}
      onContinue={onPlaceOrder}
      disabled={!quote || placeOrderDisabled || isPending}
      loading={isPending}
    />
  );

  if (!quote && isQuoteError) {
    return (
      <div className={REVIEW_STEP_STYLES.root}>
        <div className={REVIEW_STEP_STYLES.errorContainer}>
          <p className={REVIEW_STEP_STYLES.errorTitle}>
            {LABELS.summaryLoadFailed}
          </p>
          {quoteErrorMessage ? (
            <p className={REVIEW_STEP_STYLES.errorMessage}>
              {quoteErrorMessage}
            </p>
          ) : null}
        </div>
        {onFixDelivery && (
          <CheckoutBackAction
            label={LABELS.backToShipping}
            onClick={onFixDelivery}
            disabled={isPending}
          />
        )}
        {actions}
      </div>
    );
  }

  if (!quote) {
    return (
      <div className={REVIEW_STEP_STYLES.root}>
        <div className={REVIEW_STEP_STYLES.preparingContainer}>
          <p className={REVIEW_STEP_STYLES.preparingTitle}>
            {LABELS.preparingSummary}
          </p>
          <p className={REVIEW_STEP_STYLES.preparingSubtitle}>
            {LABELS.calculatingShippingTaxes}
          </p>
        </div>
        {actions}
      </div>
    );
  }

  return (
    <div className={REVIEW_STEP_STYLES.root}>
      <VendorBreakdownsList breakdowns={quote.vendorBreakdowns} />

      <div className={REVIEW_STEP_STYLES.giftWrapContainer}>
        <CheckboxField
          id="checkout-gift-wrap"
          checked={giftWrap}
          onCheckedChange={handleGiftWrapCheckedChange}
          label={LABELS.giftWrapOption}
        />
        <p className={REVIEW_STEP_STYLES.giftWrapHint}>
          {LABELS.giftWrapOptionHint}
        </p>
        {giftWrap ? (
          <FormFieldFrame
            htmlFor="checkout-gift-message"
            counter={{ value: giftMessage, max: 500 }}
          >
            <Textarea
              id="checkout-gift-message"
              value={giftMessage}
              onChange={handleGiftMessageChange}
              placeholder={LABELS.giftWrapMessagePlaceholder}
              rows={3}
              maxLength={500}
              className={REVIEW_STEP_STYLES.giftMessageTextarea}
            />
          </FormFieldFrame>
        ) : null}
      </div>

      <PayableSummary
        quote={quote}
        payable={payable}
        cashOnDelivery={cashOnDelivery}
      />

      {showsUnavailableWarning ? <UnavailableItemsWarning /> : null}

      {actions}
    </div>
  );
}
