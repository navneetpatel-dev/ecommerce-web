"use client";

import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { productsApi } from "../../api/listing/products.api";
import type { VariantWriteBody } from "../../api/listing/products.api";
import type { ProductWriteBody } from "../../schemas/listing-form/products.schema";

import {
  draftWriter,
  newProductCreationProgress,
  type ProductCreationProgress,
} from "./productCreationProgress";

export { newProductCreationProgress } from "./productCreationProgress";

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
  if (
    (progress.productId || progress.draft) &&
    onBehalf &&
    (progress.draft?.vendorId ?? progress.vendorId) !== vendorId
  ) {
    throw new IncompleteProductCreation([LABELS.productDraftVendorFixed]);
  }
  const { saveImage, saveVariant, reconcileRemoved } = await draftWriter(
    progress,
    body,
    onBehalf,
    vendorId,
  );

  const failures: string[] = [];
  let failedVariants = 0;
  let failedImages = 0;
  const wantedImages = new Set(imageUrls);
  for (const [index, key] of variantKeys.entries()) {
    for (const url of variantImages[index] ?? [])
      wantedImages.add(`${key}:${url}`);
  }
  const keepImage = (key: string, variantKey?: string) => {
    const variantIndex = variantKey ? variantKeys.indexOf(variantKey) : -1;
    const renamed =
      variantKey &&
      variantIndex >= 0 &&
      progress.variants.get(variantKey)?.body.sku !==
        variants[variantIndex]?.sku;
    return wantedImages.has(key) && !renamed;
  };
  await reconcileRemoved(keepImage, new Set(variantKeys));
  for (const [key, image] of progress.images) {
    if (keepImage(key, image.variantKey)) continue;
    await productsApi.deleteImage(image.id);
    progress.images.delete(key);
  }
  // The server promotes a replacement when its primary image is removed.
  let primaryAssigned = progress.images.size > 0;

  for (const [imageIndex, url] of imageUrls.entries()) {
    if (progress.images.has(url)) continue;
    const isPrimary = !primaryAssigned;
    primaryAssigned = true;
    try {
      const savedImage = await saveImage(url, { url, isPrimary });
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
        created = await saveVariant(key, variant);
        progress.variants.set(key, created);
        if (created.body.sku !== variant.sku) {
          await productsApi.deleteVariant(created.id);
          progress.variants.delete(key);
          created = await saveVariant(key, variant);
          progress.variants.set(key, created);
        }
      }
      if (JSON.stringify(created.body) !== JSON.stringify(variant)) {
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
        const isPrimary = !primaryAssigned;
        primaryAssigned = true;
        try {
          const savedImage = await saveImage(
            imageKey,
            { url, variantId: created.id, isPrimary },
            key,
          );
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
