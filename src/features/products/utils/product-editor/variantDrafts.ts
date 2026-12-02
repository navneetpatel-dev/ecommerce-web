import { isProductPrice } from "./productPrice";
import {
  PRODUCT_FIELD_LIMITS,
  VARIANT_LIMITS,
  VARIANT_SKU_PATTERN,
} from "../../constants/listing-form/productFields";
import type { VariantWriteBody } from "../../api/listing/products.api";

/** A variant as typed into the form: strings, because inputs are strings. */
export interface VariantDraft {
  key: string;
  sku: string;
  price: string;
  stock: string;
  /** "Size: M; Colour: Red" */
  options: string;
  /** Grams; blank leaves the API's default. */
  weightGrams: string;
  lowStockAt: string;
  /** Draft-only images attached to this variant when the product is created. */
  imageUrls?: string[];
}

export interface VariantDraftErrors {
  sku?: string;
  price?: string;
  stock?: string;
  options?: string;
  weightGrams?: string;
  lowStockAt?: string;
}

export function emptyVariantDraft(): VariantDraft {
  return {
    key: crypto.randomUUID(),
    sku: "",
    price: "",
    stock: "0",
    options: "",
    weightGrams: "",
    lowStockAt: "",
  };
}

/** "Size: M; Colour: Red" becomes { Size: "M", Colour: "Red" }. Entries without a name and a value are dropped. */
export function parseVariantOptions(text: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const part of text.split(/[;\n]/)) {
    const [name, ...rest] = part.split(":");
    const key = name?.trim();
    const value = rest.join(":").trim();
    if (key && value) result[key] = value;
  }
  return result;
}

export function formatVariantOptions(
  attributes: Record<string, string> | null | undefined,
): string {
  return Object.entries(attributes ?? {})
    .map(([name, value]) => `${name}: ${value}`)
    .join("; ");
}

/** A row nobody has touched is not an error: it is simply not a variant. */
export function isBlankDraft(draft: VariantDraft): boolean {
  return (
    !draft.sku.trim() &&
    !draft.price.trim() &&
    !draft.options.trim() &&
    (draft.imageUrls?.length ?? 0) === 0
  );
}

/** Whether the options text fits the API's limits (count, name and value length). */
export function variantOptionsWithinLimits(text: string): boolean {
  const entries = text.split(/[;\n]/).filter((part) => part.trim());
  if (entries.length > VARIANT_LIMITS.ATTRIBUTES_MAX) return false;
  return entries.every((part) => {
    const [name, ...rest] = part.split(":");
    const value = rest.join(":").trim();
    return (
      name!.trim().length > 0 &&
      name!.trim().length <= VARIANT_LIMITS.ATTRIBUTE_KEY_MAX &&
      value.length > 0 &&
      value.length <= VARIANT_LIMITS.ATTRIBUTE_VALUE_MAX
    );
  });
}

export interface VariantMessages {
  sku: string;
  skuInvalid: string;
  price: string;
  priceTooHigh: string;
  stockTooHigh: string;
  /** A saved variant's stock left blank or not a whole number. */
  stock: string;
  options: string;
  weight: string;
  lowStockAt: string;
}

/** Blank, or a whole number from `min` to `max`. */
function blankOrWhole(text: string, min: number, max: number): boolean {
  if (text.trim() === "") return true;
  const value = Number(text);
  return Number.isInteger(value) && value >= min && value <= max;
}

export function validateVariantDraft(
  draft: VariantDraft,
  messages: VariantMessages,
): VariantDraftErrors {
  const errors: VariantDraftErrors = {};
  const sku = draft.sku.trim();
  if (!sku) errors.sku = messages.sku;
  else if (
    sku.length > VARIANT_LIMITS.SKU_MAX ||
    !VARIANT_SKU_PATTERN.test(sku)
  ) {
    errors.sku = messages.skuInvalid;
  }
  if (Number(draft.price) > PRODUCT_FIELD_LIMITS.PRICE_MAX) {
    errors.price = messages.priceTooHigh;
  } else if (!isProductPrice(draft.price)) {
    errors.price = messages.price;
  }
  if (Number(draft.stock) > VARIANT_LIMITS.STOCK_MAX) {
    errors.stock = messages.stockTooHigh;
  }
  if (!variantOptionsWithinLimits(draft.options)) {
    errors.options = messages.options;
  }
  if (!blankOrWhole(draft.weightGrams, 1, VARIANT_LIMITS.WEIGHT_GRAMS_MAX)) {
    errors.weightGrams = messages.weight;
  }
  if (!blankOrWhole(draft.lowStockAt, 0, VARIANT_LIMITS.LOW_STOCK_MAX)) {
    errors.lowStockAt = messages.lowStockAt;
  }
  return errors;
}

/** The labels `validateVariantDraft` needs, in one place. */
export function variantMessages(
  labels: Record<string, string>,
): VariantMessages {
  return {
    sku: labels.variantSkuRequired!,
    skuInvalid: labels.variantSkuInvalid!,
    price: labels.variantPriceRequired!,
    priceTooHigh: labels.variantPriceTooHigh!,
    stockTooHigh: labels.variantStockTooHigh!,
    stock: labels.variantStockRequired!,
    options: labels.variantOptionsInvalid!,
    weight: labels.variantWeightInvalid!,
    lowStockAt: labels.variantLowStockAtInvalid!,
  };
}

export function toVariantBody(draft: VariantDraft): VariantWriteBody {
  return {
    sku: draft.sku.trim(),
    attributes: parseVariantOptions(draft.options),
    price: Number(draft.price),
    stock: Math.max(0, Math.floor(Number(draft.stock) || 0)),
    ...(draft.weightGrams.trim()
      ? { weightGrams: Number(draft.weightGrams) }
      : {}),
    ...(draft.lowStockAt.trim()
      ? { lowStockAt: Number(draft.lowStockAt) }
      : {}),
  };
}
