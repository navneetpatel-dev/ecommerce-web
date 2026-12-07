"use client";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import { LABELS } from "@/shared/constants/labels";
import { giftCardsLabels } from "@/shared/constants/labels/giftCards";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import {
  CURRENCY_SYMBOL,
  formatInr,
} from "@/shared/utils/formatting/orderFormat";
import {
  GIFT_CARD_MESSAGE_MAX,
  GIFT_CARD_RECIPIENT_NAME_MAX,
} from "@/features/giftCards";
import type { useIssueGiftCardDialog } from "../../hooks/gift-cards/useIssueGiftCardDialog.hook";
import { issueGiftCardDialogStyles as styles } from "../../styles/gift-cards/issueGiftCardDialog.styles";
export function IssueGiftCardFields({
  vm,
}: {
  vm: ReturnType<typeof useIssueGiftCardDialog>;
}) {
  const {
    minAmountInr,
    maxAmountInr,
    validityDays,
    amount,
    recipientEmail,
    recipientName,
    message,
    reason,
    expiresAt,
    isBusy,
    formError,
    amountError,
    emailError,
    nameError,
    messageError,
    reasonError,
    expiresAtError,
    handleAmountChange,
    handleEmailChange,
    handleNameChange,
    handleMessageChange,
    handleReasonChange,
    handleExpiresAtChange,
    minExpiry,
    maxExpiry,
  } = vm;
  return (
    <div className={styles.fields}>
      <FormFieldFrame
        label={LABELS.giftCardAmount}
        htmlFor="gift-card-issue-amount"
        required
        error={amountError}
        hint={formatLabel(giftCardsLabels.giftCardAmountHint, {
          min: formatInr(minAmountInr),
          max: formatInr(maxAmountInr),
        })}
      >
        <NumberInput
          id="gift-card-issue-amount"
          value={amount}
          min={minAmountInr}
          max={maxAmountInr}
          step={50}
          allowOutOfRange
          prefix={CURRENCY_SYMBOL}
          error={Boolean(amountError)}
          disabled={isBusy}
          onChange={handleAmountChange}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.giftCardRecipientEmail}
        htmlFor="gift-card-issue-email"
        required
        error={emailError}
      >
        <Input
          id="gift-card-issue-email"
          type="email"
          maxLength={255}
          required
          value={recipientEmail}
          onChange={handleEmailChange}
          error={Boolean(emailError)}
          disabled={isBusy}
          placeholder="recipient@example.com"
        />
      </FormFieldFrame>

      <FormFieldFrame
        label="Issuance reason"
        htmlFor="gift-card-issue-reason"
        required
        error={reasonError}
        hint="Recorded in the audit log (e.g. Support compensation, VIP reward, Marketing campaign)."
      >
        <Input
          id="gift-card-issue-reason"
          required
          value={reason}
          onChange={handleReasonChange}
          error={Boolean(reasonError)}
          disabled={isBusy}
          maxLength={500}
          placeholder="Support compensation"
        />
      </FormFieldFrame>

      <div className={styles.pairedFields}>
        <FormFieldFrame
          label={LABELS.giftCardRecipientName}
          htmlFor="gift-card-issue-name"
          error={nameError}
        >
          <Input
            id="gift-card-issue-name"
            value={recipientName}
            onChange={handleNameChange}
            error={Boolean(nameError)}
            disabled={isBusy}
            maxLength={GIFT_CARD_RECIPIENT_NAME_MAX}
          />
        </FormFieldFrame>

        <FormFieldFrame
          label="Expiry date"
          htmlFor="gift-card-issue-expiry"
          required
          error={expiresAtError}
          hint={`Must be a future date (e.g. ${validityDays} days from today).`}
        >
          <DateTimePicker
            id="gift-card-issue-expiry"
            mode="date"
            value={expiresAt}
            min={minExpiry}
            maxDate={maxExpiry}
            onChange={handleExpiresAtChange}
            error={Boolean(expiresAtError)}
            disabled={isBusy}
          />
        </FormFieldFrame>
      </div>

      <FormFieldFrame
        label={LABELS.giftCardMessage}
        htmlFor="gift-card-issue-message"
        error={messageError}
        counter={{ value: message, max: GIFT_CARD_MESSAGE_MAX }}
      >
        <Textarea
          id="gift-card-issue-message"
          rows={3}
          value={message}
          onChange={handleMessageChange}
          error={Boolean(messageError)}
          disabled={isBusy}
          maxLength={GIFT_CARD_MESSAGE_MAX}
        />
      </FormFieldFrame>

      {formError ? (
        <p role="alert" className={styles.error}>
          {formError}
        </p>
      ) : null}
    </div>
  );
}
