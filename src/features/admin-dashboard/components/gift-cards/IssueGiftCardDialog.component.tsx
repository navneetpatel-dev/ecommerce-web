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
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import { LABELS } from "@/shared/constants/labels";
import { giftCardsLabels } from "@/shared/constants/labels/giftCards";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { ApiError } from "@/shared/types/apiError.types";
import { parseApiFieldErrors } from "@/shared/utils/api-errors/apiErrorMessage";
import { getFormLevelApiError } from "@/shared/utils/api-errors/applyApiFormErrors";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { toDateOnly } from "@/shared/utils/date-time-picker/utils";
import {
  CURRENCY_SYMBOL,
  formatInr,
} from "@/shared/utils/formatting/orderFormat";
import {
  GIFT_CARD_MESSAGE_MAX,
  GIFT_CARD_RECIPIENT_NAME_MAX,
  useAdminIssueGiftCard,
  useGiftCardConfig,
  validateGiftCardIssueForm,
  type GiftCardIssueField,
} from "@/features/giftCards";

interface IssueGiftCardDialogProps {
  onSuccess?: () => void;
}

const DEFAULT_AMOUNT = 500;

function addDaysYmd(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toDateOnly(date);
}

function maxExpiryYmd(): string {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 10);
  return toDateOnly(date);
}

/** Issues an ACTIVE complimentary gift card directly without Razorpay payment. */
export function IssueGiftCardDialog({ onSuccess }: IssueGiftCardDialogProps) {
  const [open, setOpen] = useState(false);
  const issueMutation = useAdminIssueGiftCard();
  const { minAmountInr, maxAmountInr, validityDays } = useGiftCardConfig();
  const [amount, setAmount] = useState<number | undefined>(DEFAULT_AMOUNT);
  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [reason, setReason] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [touched, setTouched] = useState<
    Partial<Record<GiftCardIssueField, boolean>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [beFieldErrors, setBeFieldErrors] = useState<
    Partial<Record<GiftCardIssueField, string>>
  >({});
  const [formError, setFormError] = useState<string | null>(null);

  const isBusy = issueMutation.isPending;

  const feErrors = validateGiftCardIssueForm(
    {
      amount,
      recipientEmail,
      recipientName,
      message,
      reason,
      expiresAt,
    },
    { minAmountInr, maxAmountInr },
  );

  const getFieldError = (field: GiftCardIssueField): string | undefined =>
    (touched[field] || submitted ? feErrors[field] : undefined) ??
    beFieldErrors[field];

  const markTouched = (field: GiftCardIssueField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
    setBeFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setFormError(null);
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
  const handleReasonChange = (e: ChangeEvent<HTMLInputElement>) => {
    setReason(e.target.value);
    markTouched("reason");
  };
  const handleExpiresAtChange = (nextDate: string) => {
    setExpiresAt(nextDate);
    markTouched("expiresAt");
  };

  const resetForm = () => {
    setAmount(DEFAULT_AMOUNT);
    setRecipientEmail("");
    setRecipientName("");
    setMessage("");
    setReason("");
    setExpiresAt("");
    setTouched({});
    setSubmitted(false);
    setBeFieldErrors({});
    setFormError(null);
  };

  const canSubmit = Object.keys(feErrors).length === 0 && !isBusy;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setBeFieldErrors({});
    setFormError(null);
    if (Object.keys(feErrors).length > 0 || amount == null) return;

    try {
      const issued = await issueMutation.mutateAsync({
        amount,
        recipientEmail: recipientEmail.trim(),
        recipientName: recipientName.trim() || undefined,
        message: message.trim() || undefined,
        reason: reason.trim(),
        expiresAt,
      });
      notifySuccess(
        `Gift card ${issued.code} (${formatInr(issued.amount)}) issued and emailed to ${issued.recipientEmail}`,
      );
      setOpen(false);
      resetForm();
      onSuccess?.();
    } catch (err) {
      if (err instanceof ApiError) {
        const parsed = parseApiFieldErrors(err.details);
        if (Object.keys(parsed).length > 0) {
          setBeFieldErrors(
            parsed as Partial<Record<GiftCardIssueField, string>>,
          );
        }
      }
      setFormError(getFormLevelApiError(err, LABELS.genericActionFailed));
    }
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
  const reasonError = getFieldError("reason");
  const expiresAtError = getFieldError("expiresAt");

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
              Issue an active complimentary gift card directly without payment.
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  min={addDaysYmd(1)}
                  maxDate={maxExpiryYmd()}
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

            {formError ? (
              <p
                role="alert"
                className="text-caption font-medium text-destructive"
              >
                {formError}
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
