import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { ReviewChange } from "../../types/vendors/reviewChange.types";

export interface ReviewChangeRow {
  key: string;
  label: string;
  approved: string;
  now: string;
}

const MONEY = new Set<ReviewChange["field"]>([
  "PRICE",
  "MRP",
  "VARIANT_PRICE",
  "NEW_OPTION",
]);

function shown(
  field: ReviewChange["field"],
  value: ReviewChange["before"],
): string {
  if (field === "COD") {
    if (value === null) return LABELS.reviewCodInherit;
    return value ? LABELS.reviewCodOn : LABELS.reviewCodOff;
  }
  if (value === null) return LABELS.reviewNoValue;
  return MONEY.has(field) ? formatInr(value as number) : String(value);
}

function labelOf(change: ReviewChange): string {
  const names: Record<ReviewChange["field"], string> = {
    PRICE: LABELS.reviewFieldPrice,
    MRP: LABELS.reviewFieldMrp,
    CATEGORY: LABELS.reviewFieldCategory,
    HSN: LABELS.reviewFieldHsn,
    COD: LABELS.reviewFieldCod,
    VARIANT_PRICE: LABELS.reviewFieldVariantPrice,
    NEW_OPTION: LABELS.reviewFieldNewOption,
  };
  const values = {
    sku: change.sku ?? "",
    before: change.beforeGstPercent ?? "",
    after: change.afterGstPercent ?? "",
  };
  return formatLabel(names[change.field], values);
}

export function reviewChangeRows(changes: ReviewChange[]): ReviewChangeRow[] {
  return changes.map((change) => ({
    key: `${change.field}:${change.sku ?? ""}`,
    label: labelOf(change),
    approved: shown(change.field, change.before),
    now: shown(change.field, change.after),
  }));
}
