import {
  parseVariantOptions,
  type VariantDraft,
  type VariantDraftErrors,
} from "./variantDrafts";

export function canonicalOptionsKey(optionsText: string): string {
  const attrs = parseVariantOptions(optionsText);
  return Object.entries(attrs)
    .map(([k, v]) => `${k.trim().toLowerCase()}:${v.trim().toLowerCase()}`)
    .sort()
    .join("|");
}

/**
 * Checks a set of candidate drafts against themselves and optional sibling variants
 * for duplicate SKUs or duplicate option combinations.
 */
export function findDuplicateVariantErrors(
  targets: readonly VariantDraft[],
  siblings: readonly VariantDraft[] = [],
): Record<string, VariantDraftErrors> {
  const errors: Record<string, VariantDraftErrors> = {};
  const seenSkus = new Map<string, string>();
  const seenOpts = new Map<string, string>();

  const register = (row: VariantDraft, isTarget: boolean) => {
    const sku = row.sku.trim().toLowerCase();
    if (sku) {
      const owner = seenSkus.get(sku);
      if (owner && owner !== row.key) {
        if (isTarget) {
          errors[row.key] = {
            ...errors[row.key],
            sku: "Duplicate SKU in this product.",
          };
        }
      } else {
        seenSkus.set(sku, row.key);
      }
    }

    const optsKey = canonicalOptionsKey(row.options);
    if (optsKey) {
      const owner = seenOpts.get(optsKey);
      if (owner && owner !== row.key) {
        if (isTarget) {
          errors[row.key] = {
            ...errors[row.key],
            options: "Duplicate option combination in this product.",
          };
        }
      } else {
        seenOpts.set(optsKey, row.key);
      }
    }
  };

  for (const sibling of siblings) register(sibling, false);
  for (const target of targets) register(target, true);
  return errors;
}
