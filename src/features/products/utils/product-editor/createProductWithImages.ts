"use client";

import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { productsApi } from "../../api/listing/products.api";
import type { VariantWriteBody } from "../../api/listing/products.api";
import type { ProductWriteBody } from "../../schemas/listing-form/products.schema";

interface CreateProductOptions {
  /** Admin only: list the product through the on-behalf endpoint, for `vendorId` (none: a platform product). */
  onBehalf?: boolean;
  vendorId?: string;
  variants?: readonly VariantWriteBody[];
  variantImages?: readonly (readonly string[])[];
}

/**
 * Creates the product, then attaches its variants, variant-linked images, and general draft images.
 * Failures are isolated per item so one bad upload cannot hide the rest.
 */
export async function createProductWithImages(
  body: ProductWriteBody,
  imageUrls: readonly string[],
  {
    onBehalf = false,
    vendorId,
    variants = [],
    variantImages = [],
  }: CreateProductOptions = {},
): Promise<void> {
  const product = onBehalf
    ? await productsApi.createOnBehalf(vendorId, body)
    : await productsApi.create(body);

  let failedVariants = 0;
  let failedImages = 0;
  let primaryAssigned = false;

  for (const url of imageUrls) {
    try {
      await productsApi.addImage(product.id, {
        url,
        isPrimary: !primaryAssigned,
      });
      primaryAssigned = true;
    } catch {
      failedImages += 1;
    }
  }

  for (const [index, variant] of variants.entries()) {
    try {
      const created = await productsApi.addVariant(product.id, variant);
      const urls = variantImages[index] ?? [];
      for (const url of urls) {
        try {
          await productsApi.addImage(product.id, {
            url,
            variantId: created.id,
            isPrimary: !primaryAssigned,
          });
          primaryAssigned = true;
        } catch {
          failedImages += 1;
        }
      }
    } catch {
      failedVariants += 1;
    }
  }

  if (failedVariants > 0) {
    notifyError(
      formatLabel(LABELS.variantsPartialFailure, { count: failedVariants }),
    );
  }
  if (failedImages > 0) {
    notifyError(
      formatLabel(LABELS.productImagesPartialFailure, {
        count: failedImages,
      }),
    );
  }
}
