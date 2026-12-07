"use client";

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
import { useGiftCardPurchaseForm } from "../../hooks/purchase/useGiftCardPurchaseForm.hook";
import { GiftCardPurchaseStatus } from "./GiftCardPurchaseStatus.component";
import {
  GIFT_CARD_MESSAGE_MAX,
  GIFT_CARD_RECIPIENT_NAME_MAX,
} from "../../utils/purchase/giftCardPurchaseValidation";
import { giftCardPurchaseFormStyles as styles } from "../../styles/purchase/giftCardPurchaseForm.styles";

export function GiftCardPurchaseForm() {
  const vm = useGiftCardPurchaseForm();
  const {
    giftCardsEnabled,
    successAmount,
    successEmail,
    isBusy,
    error,
    minAmountInr,
    maxAmountInr,
    amount,
    recipientEmail,
    recipientName,
    message,
    canSubmit,
    showIncompleteHint,
    handleAmountChange,
    handleRecipientEmailChange,
    handleRecipientNameChange,
    handleMessageChange,
    handleSubmit,
    amountError,
    emailError,
    nameError,
    messageError,
  } = vm;
  if (!giftCardsEnabled || (successAmount != null && successEmail))
    return <GiftCardPurchaseStatus vm={vm} />;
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
            maxLength={255}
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
          counter={{ value: message, max: GIFT_CARD_MESSAGE_MAX }}
        >
          <Textarea
            id="gift-card-message"
            value={message}
            onChange={handleMessageChange}
            error={Boolean(messageError)}
            disabled={isBusy}
            maxLength={GIFT_CARD_MESSAGE_MAX}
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
