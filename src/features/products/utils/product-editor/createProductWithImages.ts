"use client";

import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { productsApi } from "../../api/listing/products.api";
import type { VariantWriteBody } from "../../api/listing/products.api";
import type { ProductWriteBody } from "../../schemas/listing-form/products.schema";

export interface ProductCreationProgress {
  productId?: string;
  body?: string;
  vendorId?: string;
  variants: Map<string, { id: string; body: VariantWriteBody }>;
  images: Map<string, { id: string; variantKey?: string }>;
  primaryAssigned: boolean;
}

export const newProductCreationProgress = (): ProductCreationProgress => ({
  variants: new Map(),
  images: new Map(),
  primaryAssigned: false,
});

export class IncompleteProductCreation extends Error {
  readonly summary: string;
  constructor(failures: string[]) {
    super(LABELS.productDraftIncomplete);
    this.summary = `${LABELS.productDraftIncomplete} ${failures.join(" ")}`;
  }
}

interface CreateProductOptions {
  /** Admin only: list the product through the on-behalf endpoint, for `vendorId` (none: a platform product). */
  onBehalf?: boolean;
  vendorId?: string;
  variants?: readonly VariantWriteBody[];
  variantImages?: readonly (readonly string[])[];
  progress?: ProductCreationProgress;
  variantKeys?: readonly string[];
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
    variantKeys = variants.map((variant) => variant.sku),
    variantImages = [],
    progress = newProductCreationProgress(),
  }: CreateProductOptions = {},
): Promise<void> {
  if (progress.productId && onBehalf && progress.vendorId !== vendorId) {
    throw new IncompleteProductCreation([LABELS.productDraftVendorFixed]);
  }
  if (!progress.productId) {
    const product = onBehalf
      ? await productsApi.createOnBehalf(vendorId, body)
      : await productsApi.create(body);
    progress.productId = product.id;
    progress.vendorId = vendorId;
    progress.body = JSON.stringify(body);
  } else if (progress.body !== JSON.stringify(body)) {
    await productsApi.update(progress.productId, {
      ...body,
      ...(progress.variants.size ? { basePrice: undefined } : {}),
    });
    progress.body = JSON.stringify(body);
  }
  const product = { id: progress.productId };

  const failures: string[] = [];
  let failedVariants = 0;
  let failedImages = 0;
  const wantedImages = new Set(imageUrls);
  for (const [index, key] of variantKeys.entries()) {
    for (const url of variantImages[index] ?? [])
      wantedImages.add(`${key}:${url}`);
  }
  for (const [key, image] of progress.images) {
    const variantIndex = image.variantKey
      ? variantKeys.indexOf(image.variantKey)
      : -1;
    const renamed =
      variantIndex >= 0 &&
      progress.variants.get(image.variantKey!)?.body.sku !==
        variants[variantIndex]?.sku;
    if (wantedImages.has(key) && !renamed) continue;
    await productsApi.deleteImage(image.id);
    progress.images.delete(key);
  }
  // The server promotes a replacement when its primary image is removed.
  let primaryAssigned = progress.images.size > 0;
  progress.primaryAssigned = primaryAssigned;

  for (const [imageIndex, url] of imageUrls.entries()) {
    if (progress.images.has(url)) continue;
    try {
      const savedImage = await productsApi.addImage(product.id, {
        url,
        isPrimary: !primaryAssigned,
      });
      primaryAssigned = true;
      progress.primaryAssigned = true;
      progress.images.set(url, { id: savedImage.id });
    } catch (error) {
      failures.push(
        `Image ${imageIndex + 1}: ${getApiErrorMessage(error, LABELS.couldNotSaveProductImages)}`,
      );
      failedImages += 1;
    }
  }

  for (const [key, saved] of progress.variants) {
    if (variantKeys.includes(key)) continue;
    await productsApi.deleteVariant(saved.id);
    progress.variants.delete(key);
  }
  for (const [index, variant] of variants.entries()) {
    const key = variantKeys[index] ?? variant.sku;
    try {
      let created = progress.variants.get(key);
      if (created && created.body.sku !== variant.sku) {
        await productsApi.deleteVariant(created.id);
        progress.variants.delete(key);
        created = undefined;
      }
      if (!created) {
        const saved = await productsApi.addVariant(product.id, variant);
        created = { id: saved.id, body: variant };
        progress.variants.set(key, created);
      } else if (JSON.stringify(created.body) !== JSON.stringify(variant)) {
        await productsApi.updateVariant(created.id, {
          ...variant,
          expectedStock: created.body.stock ?? 0,
        });
        created.body = variant;
      }
      const urls = variantImages[index] ?? [];
      for (const url of urls) {
        const imageKey = `${key}:${url}`;
        if (progress.images.has(imageKey)) continue;
        try {
          const savedImage = await productsApi.addImage(product.id, {
            url,
            variantId: created.id,
            isPrimary: !primaryAssigned,
          });
          primaryAssigned = true;
          progress.primaryAssigned = true;
          progress.images.set(imageKey, { id: savedImage.id, variantKey: key });
        } catch (error) {
          failures.push(
            `${variant.sku} image: ${getApiErrorMessage(error, LABELS.couldNotSaveProductImages)}`,
          );
          failedImages += 1;
        }
      }
    } catch (error) {
      failures.push(
        `${variant.sku}: ${getApiErrorMessage(error, LABELS.couldNotSaveVariant)}`,
      );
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
  if (failedVariants || failedImages)
    throw new IncompleteProductCreation(failures);
}
