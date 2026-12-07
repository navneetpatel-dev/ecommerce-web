import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { istDateString } from "@/shared/utils/formatting/istDate";
import {
  GIFT_CARD_MAX_AMOUNT_INR,
  GIFT_CARD_MIN_AMOUNT_INR,
} from "../../constants/gift-cards/giftCards.constants";

export type GiftCardPurchaseField =
  "amount" | "recipientEmail" | "recipientName" | "message" | "expiresAt";

export type GiftCardIssueField = GiftCardPurchaseField | "reason";

export interface GiftCardPurchaseFormValues {
  amount: number | undefined;
  recipientEmail: string;
  recipientName: string;
  message: string;
}

export interface GiftCardIssueFormValues extends GiftCardPurchaseFormValues {
  reason: string;
  expiresAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const GIFT_CARD_RECIPIENT_NAME_MAX = 120;
export const GIFT_CARD_MESSAGE_MAX = 500;

export function validateGiftCardAmount(
  amount: number | undefined,
  minAmountInr = GIFT_CARD_MIN_AMOUNT_INR,
  maxAmountInr = GIFT_CARD_MAX_AMOUNT_INR,
): string | undefined {
  if (amount == null || Number.isNaN(amount)) {
    return "Amount is required";
  }
  if (!Number.isFinite(amount)) {
    return "Amount must be a valid number";
  }
  if (amount < minAmountInr) {
    return `Minimum gift card amount is ${formatInr(minAmountInr)}`;
  }
  if (amount > maxAmountInr) {
    return `Maximum gift card amount is ${formatInr(maxAmountInr)}`;
  }
  return undefined;
}

export function validateGiftCardRecipientEmail(
  recipientEmail: string,
): string | undefined {
  const trimmed = recipientEmail.trim();
  if (!trimmed) {
    return "Recipient email is required";
  }
  if (trimmed.length > 255) {
    return "Recipient email must be at most 255 characters";
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "Enter a valid recipient email";
  }
  return undefined;
}

export function validateGiftCardRecipientName(
  recipientName: string,
): string | undefined {
  if (recipientName.trim().length > GIFT_CARD_RECIPIENT_NAME_MAX) {
    return `Recipient name must be ${GIFT_CARD_RECIPIENT_NAME_MAX} characters or fewer`;
  }
  return undefined;
}

export function validateGiftCardMessage(message: string): string | undefined {
  if (message.trim().length > GIFT_CARD_MESSAGE_MAX) {
    return `Message must be ${GIFT_CARD_MESSAGE_MAX} characters or fewer`;
  }
  return undefined;
}

export function validateGiftCardPurchaseForm(
  values: GiftCardPurchaseFormValues,
  bounds?: { minAmountInr?: number; maxAmountInr?: number },
): Partial<Record<GiftCardPurchaseField, string>> {
  const errors: Partial<Record<GiftCardPurchaseField, string>> = {};

  const amountError = validateGiftCardAmount(
    values.amount,
    bounds?.minAmountInr,
    bounds?.maxAmountInr,
  );
  if (amountError) errors.amount = amountError;

  const emailError = validateGiftCardRecipientEmail(values.recipientEmail);
  if (emailError) errors.recipientEmail = emailError;

  const nameError = validateGiftCardRecipientName(values.recipientName);
  if (nameError) errors.recipientName = nameError;

  const messageError = validateGiftCardMessage(values.message);
  if (messageError) errors.message = messageError;

  return errors;
}

export function validateGiftCardIssueReason(
  reason: string,
): string | undefined {
  const trimmed = reason.trim();
  if (!trimmed) return "Issuance reason is required";
  if (trimmed.length < 3) return "Give a reason (at least 3 characters)";
  if (trimmed.length > 500) return "Reason must be 500 characters or fewer";
  return undefined;
}

export function validateGiftCardExpiryDate(
  expiresAt: string,
): string | undefined {
  const trimmed = expiresAt.trim();
  if (!trimmed) return "Expiry date is required";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return "Select a valid expiry date";
  const parsed = Date.parse(`${trimmed}T23:59:59.999+05:30`);
  if (Number.isNaN(parsed)) return "Select a valid expiry date";
  if (trimmed <= istDateString()) return "Expiry date must be in the future";
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 10);
  if (parsed > maxDate.getTime()) {
    return "Expiry date cannot be more than 10 years from now";
  }
  return undefined;
}

export function validateGiftCardIssueForm(
  values: GiftCardIssueFormValues,
  bounds?: { minAmountInr?: number; maxAmountInr?: number },
): Partial<Record<GiftCardIssueField, string>> {
  const errors: Partial<Record<GiftCardIssueField, string>> =
    validateGiftCardPurchaseForm(values, bounds);

  const reasonError = validateGiftCardIssueReason(values.reason);
  if (reasonError) errors.reason = reasonError;

  const expiryError = validateGiftCardExpiryDate(values.expiresAt);
  if (expiryError) errors.expiresAt = expiryError;

  return errors;
}
