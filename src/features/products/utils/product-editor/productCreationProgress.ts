import { isUnconfirmedWrite } from "@/shared/api/client/idempotentWrite";
import {
  productsApi,
  type VariantWriteBody,
} from "../../api/listing/products.api";
import type { ProductWriteBody } from "../../schemas/listing-form/products.schema";

type CreationAttempt<T> = { key: string; body: T };
type ImageWrite = Parameters<typeof productsApi.addImage>[1];

export interface ProductCreationProgress {
  draft?: CreationAttempt<ProductWriteBody> & { vendorId?: string };
  pendingVariants: Map<string, CreationAttempt<VariantWriteBody>>;
  pendingImages: Map<
    string,
    CreationAttempt<ImageWrite> & { variantKey?: string }
  >;
  productId?: string;
  body?: string;
  vendorId?: string;
  variants: Map<string, { id: string; body: VariantWriteBody }>;
  images: Map<string, { id: string; variantKey?: string }>;
}

export const newProductCreationProgress = (): ProductCreationProgress => ({
  pendingVariants: new Map(),
  pendingImages: new Map(),
  variants: new Map(),
  images: new Map(),
});

/** Preserve the original payload and key until the server confirms each write. */
export async function draftWriter(
  progress: ProductCreationProgress,
  body: ProductWriteBody,
  onBehalf: boolean,
  vendorId?: string,
) {
  if (!progress.productId) {
    const attempt = progress.draft ?? {
      key: crypto.randomUUID(),
      body,
      vendorId,
    };
    progress.draft = attempt;
    try {
      const product = onBehalf
        ? await productsApi.createOnBehalf(vendorId, attempt.body, attempt.key)
        : await productsApi.create(attempt.body, attempt.key);
      progress.productId = product.id;
      progress.vendorId = vendorId;
      progress.body = JSON.stringify(attempt.body);
      progress.draft = undefined;
    } catch (error) {
      if (!isUnconfirmedWrite(error)) progress.draft = undefined;
      throw error;
    }
  }
  if (progress.body !== JSON.stringify(body)) {
    await productsApi.update(progress.productId, {
      ...body,
      ...(progress.variants.size ? { basePrice: undefined } : {}),
    });
    progress.body = JSON.stringify(body);
  }
  const productId = progress.productId;
  const saveImage = async (
    key: string,
    input: ImageWrite,
    variantKey?: string,
  ) => {
    const attempt = progress.pendingImages.get(key) ?? {
      key: crypto.randomUUID(),
      body: input,
      variantKey,
    };
    progress.pendingImages.set(key, attempt);
    try {
      const saved = await productsApi.addImage(
        productId,
        attempt.body,
        attempt.key,
      );
      progress.pendingImages.delete(key);
      return saved;
    } catch (error) {
      if (!isUnconfirmedWrite(error)) progress.pendingImages.delete(key);
      throw error;
    }
  };
  const saveVariant = async (key: string, input: VariantWriteBody) => {
    const attempt = progress.pendingVariants.get(key) ?? {
      key: crypto.randomUUID(),
      body: input,
    };
    progress.pendingVariants.set(key, attempt);
    try {
      const saved = await productsApi.addVariant(
        productId,
        attempt.body,
        attempt.key,
      );
      progress.pendingVariants.delete(key);
      return { id: saved.id, body: attempt.body };
    } catch (error) {
      if (!isUnconfirmedWrite(error)) progress.pendingVariants.delete(key);
      throw error;
    }
  };
  const reconcileRemoved = async (
    keepImage: (key: string, variantKey?: string) => boolean,
    wantedVariants: ReadonlySet<string>,
  ) => {
    for (const [key, attempt] of progress.pendingImages) {
      if (keepImage(key, attempt.variantKey)) continue;
      try {
        const image = await saveImage(key, attempt.body, attempt.variantKey);
        progress.images.set(key, {
          id: image.id,
          variantKey: attempt.variantKey,
        });
      } catch (error) {
        if (isUnconfirmedWrite(error)) throw error;
      }
    }
    for (const [key, attempt] of progress.pendingVariants) {
      if (wantedVariants.has(key)) continue;
      try {
        progress.variants.set(key, await saveVariant(key, attempt.body));
      } catch (error) {
        if (isUnconfirmedWrite(error)) throw error;
      }
    }
  };
  return { saveImage, saveVariant, reconcileRemoved };
}
