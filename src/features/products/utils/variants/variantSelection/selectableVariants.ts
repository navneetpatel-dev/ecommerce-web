import type { ProductVariant } from "@/shared/api/types";

/** Legacy rows with different option schemas need an explicit SKU choice. */
export function selectableVariants(
  variants: ProductVariant[],
): ProductVariant[] {
  if (variants.length < 2) return variants;
  const signatures = variants.map((variant) =>
    Object.keys(variant.attributes).sort().join("|"),
  );
  if (signatures[0] && signatures.every((key) => key === signatures[0]))
    return variants;
  return variants.map((variant) => ({
    ...variant,
    attributes: { SKU: variant.sku },
  }));
}
