import { LABELS } from "@/shared/constants/labels";
import {
  isBlankDraft,
  toVariantBody,
  validateVariantDraft,
  variantMessages,
  type VariantDraft,
  type VariantDraftErrors,
} from "./variantDrafts";
import { findDuplicateVariantErrors } from "./variantDuplicates";

/** The filled variant rows as request bodies + draft image URLs, and validation errors. */
export function collectVariants(rows: VariantDraft[]) {
  const filled = rows.filter((row) => !isBlankDraft(row));
  const errors: Record<string, VariantDraftErrors> = {};
  for (const row of filled) {
    const rowErrors = validateVariantDraft(row, variantMessages(LABELS));
    if (Object.keys(rowErrors).length) errors[row.key] = rowErrors;
  }
  const dupErrors = findDuplicateVariantErrors(filled);
  for (const [key, dup] of Object.entries(dupErrors)) {
    errors[key] = { ...dup, ...errors[key] };
  }
  const valid = Object.keys(errors).length === 0;
  return {
    keys: filled.map((row) => row.key),
    errors,
    bodies: valid ? filled.map(toVariantBody) : null,
    variantImages: valid ? filled.map((row) => row.imageUrls ?? []) : [],
  };
}
