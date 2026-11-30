"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Gift, Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { FormFieldFrame } from "@/shared/components/forms";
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
  useGiftCardConfig,
  useGiftCardPurchase,
  validateGiftCardPurchaseForm,
  type GiftCardPurchaseField,
} from "@/features/giftCards";

interface IssueGiftCardDialogProps {
  onSuccess?: () => void;
}

const DEFAULT_AMOUNT = 500;

export function IssueGiftCardDialog({ onSuccess }: IssueGiftCardDialogProps) {
  const [open, setOpen] = useState(false);
  const {
    purchase,
    isBusy,
    error,
    fieldErrors: beFieldErrors,
    clearFieldError,
    reset,
  } = useGiftCardPurchase();
  const { minAmountInr, maxAmountInr } = useGiftCardConfig();
  const [amount, setAmount] = useState<number | undefined>(DEFAULT_AMOUNT);
  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState<
    Partial<Record<GiftCardPurchaseField, boolean>>
  >({});
  const [submitted, setSubmitted] = useState(false);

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

  const handleAmountChange = (val: number | undefined) => {
    setAmount(val);
    markTouched("amount");
  };
  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRecipientEmail(e.target.value);
    markTouched("recipientEmail");
  };
  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRecipientName(e.target.value);
    markTouched("recipientName");
  };
  const handleMessageChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    markTouched("message");
  };

  const resetForm = () => {
    setAmount(DEFAULT_AMOUNT);
    setRecipientEmail("");
    setRecipientName("");
    setMessage("");
    setTouched({});
    setSubmitted(false);
    reset();
  };

  const canSubmit = Object.keys(feErrors).length === 0 && !isBusy;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(feErrors).length > 0 || amount == null) return;

    const opened = await purchase({
      amount,
      recipientEmail: recipientEmail.trim(),
      recipientName: recipientName.trim() || undefined,
      message: message.trim() || undefined,
    });
    if (!opened) return;

    setOpen(false);
    resetForm();
    onSuccess?.();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      resetForm();
    }
  };

  const handleCancel = () => {
    handleOpenChange(false);
  };

  const amountError = getFieldError("amount");
  const emailError = getFieldError("recipientEmail");
  const nameError = getFieldError("recipientName");
  const messageError = getFieldError("message");

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-1.5">
          <Plus className="size-4" aria-hidden />
          <span>{LABELS.issueGiftCard}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <form onSubmit={handleSubmit} noValidate>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Gift className="size-5 text-brand" aria-hidden />
              <span>{LABELS.issueGiftCardTitle}</span>
            </DialogTitle>
            <DialogDescription>
              {LABELS.issueGiftCardDescription}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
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
                required
                value={recipientEmail}
                onChange={handleEmailChange}
                error={Boolean(emailError)}
                disabled={isBusy}
                placeholder="recipient@example.com"
              />
            </FormFieldFrame>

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
              label={LABELS.giftCardMessage}
              htmlFor="gift-card-issue-message"
              error={messageError}
            >
              <Textarea
                id="gift-card-issue-message"
                rows={3}
                value={message}
                onChange={handleMessageChange}
                disabled={isBusy}
                maxLength={GIFT_CARD_MESSAGE_MAX}
                aria-invalid={messageError ? true : undefined}
              />
            </FormFieldFrame>

            {error ? (
              <p
                role="alert"
                className="text-caption font-medium text-destructive"
              >
                {error}
              </p>
            ) : null}
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCancel}
            >
              {LABELS.cancel}
            </Button>
            <Button
              type="submit"
              size="sm"
              loading={isBusy}
              disabled={!canSubmit}
            >
              {LABELS.issueGiftCard}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
