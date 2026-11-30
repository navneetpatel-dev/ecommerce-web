"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import {
  DisabledActionHint,
  FormFieldFrame,
  FormStack,
} from "@/shared/components/forms";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import {
  CURRENCY_SYMBOL,
  formatInr,
} from "@/shared/utils/formatting/orderFormat";
import { giftCardsLabels } from "@/shared/constants/labels/giftCards";
import { useGiftCardPurchase } from "../../hooks/purchase/useGiftCardPurchase.hook";
import { useGiftCardConfig } from "../../api/gift-cards/giftCards.queries";
import {
  GIFT_CARD_MESSAGE_MAX,
  GIFT_CARD_RECIPIENT_NAME_MAX,
  validateGiftCardPurchaseForm,
  type GiftCardPurchaseField,
} from "../../utils/purchase/giftCardPurchaseValidation";
import { giftCardPurchaseFormStyles as styles } from "../../styles/purchase/giftCardPurchaseForm.styles";

export function GiftCardPurchaseForm() {
  const {
    purchase,
    isBusy,
    error,
    fieldErrors: beFieldErrors,
    clearFieldError,
    successAmount,
    successEmail,
    reset,
  } = useGiftCardPurchase();
  const {
    enabled: giftCardsEnabled,
    minAmountInr,
    maxAmountInr,
  } = useGiftCardConfig();
  const [amount, setAmount] = useState<number | undefined>(500);
  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState<
    Partial<Record<GiftCardPurchaseField, boolean>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  if (!giftCardsEnabled) {
    return (
      <div className={styles.successCard}>
        <h2 className={styles.successTitle}>Gift card purchases are paused</h2>
        <p className={styles.successBody}>
          Gift card purchases are temporarily disabled by the store
          administrator. Please check back later.
        </p>
      </div>
    );
  }

  if (successAmount != null && successEmail) {
    return (
      <div className={styles.successCard}>
        <h2 className={styles.successTitle}>
          {giftCardsLabels.giftCardPurchaseSuccessTitle}
        </h2>
        <p className={styles.successBody}>
          {formatLabel(giftCardsLabels.giftCardPurchaseSuccessBody, {
            amount: formatInr(successAmount),
            email: successEmail,
          })}
        </p>
        <Button
          className={styles.buyAnotherButton}
          variant="outline"
          onClick={reset}
        >
          {giftCardsLabels.giftCardBuyAnother}
        </Button>
      </div>
    );
  }

  const feErrors = validateGiftCardPurchaseForm(
    {
      amount,
      recipientEmail,
      recipientName,
      message,
    },
    { minAmountInr, maxAmountInr },
  );

  const getFieldError = (field: GiftCardPurchaseField): string | undefined =>
    (touched[field] || submitted ? feErrors[field] : undefined) ??
    beFieldErrors[field];

  const markTouched = (field: GiftCardPurchaseField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
    clearFieldError(field);
  };

  const canSubmit = Object.keys(feErrors).length === 0 && !isBusy;

  const showIncompleteHint = !isBusy && !canSubmit;

  const handleAmountChange = (value: number | undefined) => {
    setAmount(value);
    markTouched("amount");
  };

  const handleRecipientEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setRecipientEmail(event.target.value);
    markTouched("recipientEmail");
  };

  const handleRecipientNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setRecipientName(event.target.value);
    markTouched("recipientName");
  };

  const handleMessageChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value);
    markTouched("message");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!canSubmit || amount == null) return;
    void purchase({
      amount,
      recipientEmail: recipientEmail.trim(),
      recipientName: recipientName.trim() || undefined,
      message: message.trim() || undefined,
    });
  };

  const amountError = getFieldError("amount");
  const emailError = getFieldError("recipientEmail");
  const nameError = getFieldError("recipientName");
  const messageError = getFieldError("message");

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormStack>
        <FormFieldFrame
          label={giftCardsLabels.giftCardAmount}
          htmlFor="gift-card-amount"
          required
          error={amountError}
          hint={formatLabel(giftCardsLabels.giftCardAmountHint, {
            min: formatInr(minAmountInr),
            max: formatInr(maxAmountInr),
          })}
        >
          <NumberInput
            id="gift-card-amount"
            value={amount}
            onChange={handleAmountChange}
            min={minAmountInr}
            max={maxAmountInr}
            step={50}
            allowOutOfRange
            prefix={CURRENCY_SYMBOL}
            error={Boolean(amountError)}
            disabled={isBusy}
          />
        </FormFieldFrame>

        <FormFieldFrame
          label={giftCardsLabels.giftCardRecipientEmail}
          htmlFor="gift-card-recipient-email"
          required
          error={emailError}
        >
          <Input
            id="gift-card-recipient-email"
            type="email"
            autoComplete="off"
            value={recipientEmail}
            onChange={handleRecipientEmailChange}
            error={Boolean(emailError)}
            disabled={isBusy}
            required
          />
        </FormFieldFrame>

        <FormFieldFrame
          label={giftCardsLabels.giftCardRecipientName}
          htmlFor="gift-card-recipient-name"
          error={nameError}
        >
          <Input
            id="gift-card-recipient-name"
            value={recipientName}
            onChange={handleRecipientNameChange}
            error={Boolean(nameError)}
            disabled={isBusy}
            maxLength={GIFT_CARD_RECIPIENT_NAME_MAX}
          />
        </FormFieldFrame>

        <FormFieldFrame
          label={giftCardsLabels.giftCardMessage}
          htmlFor="gift-card-message"
          error={messageError}
        >
          <Textarea
            id="gift-card-message"
            value={message}
            onChange={handleMessageChange}
            disabled={isBusy}
            maxLength={GIFT_CARD_MESSAGE_MAX}
            aria-invalid={messageError ? true : undefined}
          />
        </FormFieldFrame>

        {error ? (
          <p role="alert" className={styles.errorText}>
            {error}
          </p>
        ) : null}

        <DisabledActionHint
          disabled={!canSubmit}
          message={
            showIncompleteHint ? giftCardsLabels.giftCardFormInvalidHint : ""
          }
          className={styles.submitHintWrapper}
        >
          <Button type="submit" disabled={!canSubmit} fullWidth="mobile">
            {isBusy
              ? giftCardsLabels.giftCardBuyButtonBusy
              : giftCardsLabels.giftCardBuyButton}
          </Button>
        </DisabledActionHint>
      </FormStack>
    </form>
  );
}
