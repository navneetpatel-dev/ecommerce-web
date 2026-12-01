"use client";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { useGiftCardPurchase } from "./useGiftCardPurchase.hook";
import { useGiftCardConfig } from "../../api/gift-cards/giftCards.queries";
import {
  validateGiftCardPurchaseForm,
  type GiftCardPurchaseField,
} from "../../utils/purchase/giftCardPurchaseValidation";
export function useGiftCardPurchaseForm() {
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

  return {
    giftCardsEnabled,
    successAmount,
    successEmail,
    reset,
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
  };
}
