"use client";
import { useState, type FormEvent } from "react";
import {
  useAdminIssueGiftCard,
  useGiftCardConfig,
  type GiftCardIssueField,
} from "@/features/giftCards";
import { LABELS } from "@/shared/constants/labels";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { ApiError } from "@/shared/types/apiError.types";
import { parseApiFieldErrors } from "@/shared/utils/api-errors/apiErrorMessage";
import { getFormLevelApiError } from "@/shared/utils/api-errors/applyApiFormErrors";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { toDateOnly } from "@/shared/utils/date-time-picker/utils";
import { useGiftCardIssueFields } from "./useGiftCardIssueFields.hook";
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

export function useIssueGiftCardDialog(onSuccess?: () => void) {
  const [open, setOpen] = useState(false);
  const issueMutation = useAdminIssueGiftCard();
  const { minAmountInr, maxAmountInr, validityDays } = useGiftCardConfig();
  const fields = useGiftCardIssueFields({ minAmountInr, maxAmountInr });
  const {
    feErrors,
    amount,
    recipientEmail,
    recipientName,
    message,
    reason,
    expiresAt,
    setSubmitted,
    setBeFieldErrors,
    setFormError,
    getFieldError,
    resetForm,
  } = fields;
  const isBusy = issueMutation.isPending;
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

  return {
    ...fields,
    open,
    isBusy,
    minAmountInr,
    maxAmountInr,
    validityDays,
    canSubmit,
    handleSubmit,
    handleOpenChange,
    handleCancel,
    amountError,
    emailError,
    nameError,
    messageError,
    reasonError,
    expiresAtError,
    minExpiry: addDaysYmd(1),
    maxExpiry: maxExpiryYmd(),
  };
}
