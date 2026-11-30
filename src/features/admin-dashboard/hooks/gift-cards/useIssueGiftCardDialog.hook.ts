"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  giftCardsApi,
  giftCardExpiryDateError,
  useGiftCardConfig,
  useGiftCardPurchase,
  validateGiftCardPurchaseForm,
  type GiftCardPurchaseField,
} from "@/features/giftCards";
import { istDateString } from "@/shared/utils/formatting/istDate";

const DEFAULT_AMOUNT = 500;

export function useIssueGiftCardDialog(onSuccess?: () => void) {
  const [open, setOpen] = useState(false);
  const {
    purchase,
    isBusy,
    error,
    fieldErrors: beFieldErrors,
    clearFieldError,
    reset,
  } = useGiftCardPurchase(giftCardsApi.adminIssue);
  const { minAmountInr, maxAmountInr } = useGiftCardConfig();
  const [amount, setAmount] = useState<number | undefined>(DEFAULT_AMOUNT);
  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const minExpiry = istDateString();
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

  const expiryError = giftCardExpiryDateError(expiresAt);
  if (expiryError) feErrors.expiresAt = expiryError;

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

  const handleExpiryChange = (date: string) => {
    setExpiresAt(date);
    markTouched("expiresAt");
  };
  const clearExpiry = () => handleExpiryChange("");

  const resetForm = () => {
    setAmount(DEFAULT_AMOUNT);
    setRecipientEmail("");
    setRecipientName("");
    setMessage("");
    setExpiresAt("");
    setTouched({});
    setSubmitted(false);
    reset();
  };

  const canSubmit = Object.keys(feErrors).length === 0 && !isBusy;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (
      Object.keys(feErrors).length > 0 ||
      amount == null ||
      giftCardExpiryDateError(expiresAt)
    )
      return;

    const opened = await purchase({
      amount,
      recipientEmail: recipientEmail.trim(),
      recipientName: recipientName.trim() || undefined,
      message: message.trim() || undefined,
      expiresAt: expiresAt || null,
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
  const expiryFieldError = getFieldError("expiresAt");

  return {
    open,
    amount,
    recipientEmail,
    recipientName,
    message,
    expiresAt,
    minExpiry,
    error,
    amountError,
    emailError,
    nameError,
    messageError,
    expiryFieldError,
    isBusy,
    canSubmit,
    minAmountInr,
    maxAmountInr,
    handleAmountChange,
    handleEmailChange,
    handleNameChange,
    handleMessageChange,
    handleExpiryChange,
    clearExpiry,
    handleOpenChange,
    handleCancel,
    handleSubmit,
  };
}
