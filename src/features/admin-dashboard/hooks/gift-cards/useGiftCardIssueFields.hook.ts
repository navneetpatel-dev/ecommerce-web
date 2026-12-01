"use client";
import { useState, type ChangeEvent } from "react";
import {
  validateGiftCardIssueForm,
  type GiftCardIssueField,
} from "@/features/giftCards";
const DEFAULT_AMOUNT = 500;
export function useGiftCardIssueFields(bounds: {
  minAmountInr: number;
  maxAmountInr: number;
}) {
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

  const { minAmountInr, maxAmountInr } = bounds;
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

  return {
    feErrors,
    amount,
    recipientEmail,
    recipientName,
    message,
    reason,
    expiresAt,
    submitted,
    setSubmitted,
    setBeFieldErrors,
    formError,
    setFormError,
    getFieldError,
    handleAmountChange,
    handleEmailChange,
    handleNameChange,
    handleMessageChange,
    handleReasonChange,
    handleExpiresAtChange,
    resetForm,
  };
}
