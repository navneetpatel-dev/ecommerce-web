import { LABELS } from "@/shared/constants/labels";
import { isImageFieldKey } from "@/shared/utils/media/imageField";
import { isMoneyKey } from "./recordDetails";
import { formatReasonLabel } from "./formatStatus";
import { tryFormatDateTime } from "./formatDate";
import { formatInr } from "./orderFormat";
import type { DisplayAmountInput } from "./displayAmount";

export function recordObjectValue(key: string, value: unknown) {
  if (value == null || value === "") return { kind: "text", text: "—" };
  if (isImageFieldKey(key)) return { kind: "image" };
  if (typeof value === "boolean")
    return { kind: "text", text: value ? LABELS.yes : LABELS.no };
  if (Array.isArray(value)) return { kind: "array" };
  if (typeof value === "object") return { kind: "object" };
  if ((key === "status" || key.endsWith("Status")) && typeof value === "string")
    return { kind: "status", text: value };
  if (
    (key === "reasonCode" || key.endsWith("ReasonCode")) &&
    typeof value === "string"
  )
    return { kind: "text", text: formatReasonLabel(value) };
  if (isMoneyKey(key) && !isNaN(Number(value)))
    return { kind: "text", text: formatInr(value as DisplayAmountInput) };
  return { kind: "text", text: tryFormatDateTime(value) ?? String(value) };
}
