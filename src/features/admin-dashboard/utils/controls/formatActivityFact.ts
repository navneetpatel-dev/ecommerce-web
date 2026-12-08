import { adminActivityDetailsLabels as labels } from "@/shared/constants/labels/adminActivityDetails";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { ActivityFact } from "../../types/controls/adminControls.types";

/** Values stored as codes (`GST_CERT`, `COD`). */
const CODED = new Set([
  "paymentMethod",
  "documentType",
  "businessType",
  "role",
  "signUpMethod",
]);
/** Values that read as sentences and take a whole row. */
const WIDE = new Set(["note", "rejectionReason", "changedFields"]);

/** Codes that do not read well when only capitalised. */
const SPELLED: Record<string, string> = {
  COD: "Cash on Delivery",
  RAZORPAY: "Online payment",
  LLP: "LLP",
  GST_CERT: "GST certificate",
  PAN: "PAN",
};

export function activityFactLabel(key: string): string {
  return labels.facts[key] ?? formatStatusLabel(key);
}

export function activityFactText({ key, value, kind }: ActivityFact): string {
  if (kind === "money") return formatInr(value);
  if (kind === "date") return formatDate(String(value));
  if (kind === "status") return formatStatusLabel(String(value));
  if (key === "couponPercent") return `${value}%`;
  if (CODED.has(key))
    return SPELLED[String(value)] ?? formatStatusLabel(String(value));
  return String(value);
}

export const isWideFact = (key: string): boolean => WIDE.has(key);
