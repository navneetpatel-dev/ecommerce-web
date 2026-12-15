import { LABELS } from "@/shared/constants/labels";
import { PAYMENT_METHOD } from "@/shared/constants/statuses";
import { formatDateTime, isDateLikeString } from "../formatting/formatDate";
import { formatStatusLabel } from "../formatting/formatStatus";

export const orderDateColumn = {
  header: LABELS.ordersColumnDate,
  pdfWidth: 111,
} as const;

export function formatOrderTablePaymentMethod(value: unknown): string {
  if (value === PAYMENT_METHOD.COD) return LABELS.paymentMethodCod;
  if (value === PAYMENT_METHOD.RAZORPAY) return "Razorpay";
  return typeof value === "string" && value.trim()
    ? formatStatusLabel(value)
    : LABELS.emptyCell;
}

export function formatOrderTableCreatedAt(value: unknown): string {
  return typeof value === "string" && isDateLikeString(value)
    ? formatDateTime(value, "Asia/Kolkata")
    : LABELS.emptyCell;
}
