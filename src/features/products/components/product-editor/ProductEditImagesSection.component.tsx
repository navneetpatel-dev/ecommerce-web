"use client";

import { FileUpload } from "@/shared/components/FileUpload";
import { FormSection } from "@/shared/components/forms";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { LABELS } from "@/shared/constants/labels";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { ProductDetail } from "@/shared/api/types";
import { PRODUCT_FIELD_LIMITS } from "../../constants/listing-form/productFields";
import {
  ALL_PRODUCT_VARIANTS,
  useProductEditImages,
} from "../../hooks/product-editor/useProductEditImages.hook";
import { productEditImagesStyles as styles } from "../../styles/product-editor/productEditImages.styles";
import { ProductEditImageRow } from "./ProductEditImageRow.component";

interface ProductEditImagesSectionProps {
  product?: ProductDetail | null;
  productId?: string;
  open?: boolean;
  disabled?: boolean;
  onChanged?: (updated?: ProductDetail) => void;
}

/** Shared image manager: view all images, add, replace, reassign variant, delete, set primary. */
export function ProductEditImagesSection({
  product = null,
  productId,
  open = true,
  disabled = false,
  onChanged,
}: ProductEditImagesSectionProps) {
  const vm = useProductEditImages({ product, productId, open, onChanged });
  if (!vm.productId) return null;

  const maxImages = PRODUCT_FIELD_LIMITS.IMAGES_MAX;
  const imagesFull = vm.images.length >= maxImages;

  return (
    <FormSection
      title={LABELS.productFormSectionImages}
      hint={LABELS.productFormSectionImagesHint}
      columns={1}
    >
      {vm.loading ? (
        <div className="space-y-3 py-2" data-testid="product-images-skeleton">
          <Skeleton className="h-16 w-full rounded-md" />
          <Skeleton className="h-16 w-full rounded-md" />
        </div>
      ) : (
        <>
          {vm.error ? (
            <p role="alert" className={styles.errorText}>
              {vm.error}
            </p>
          ) : null}

          {vm.images.length === 0 ? (
            <p className={styles.emptyState}>{LABELS.noProductImagesYet}</p>
          ) : (
            <ul className={styles.imageList}>
              {vm.images.map((image, index) => (
                <ProductEditImageRow
                  key={image.id}
                  image={image}
                  viewerItems={vm.images}
                  viewerIndex={index}
                  variants={vm.variants}
                  productId={vm.productId}
                  busyId={vm.busyId}
                  keepsLast={vm.keepsLast}
                  disabled={disabled}
                  onReplaceImage={vm.onReplaceImage}
                  onAssignVariant={vm.onAssignVariant}
                  onDeleteImage={vm.onDeleteImage}
                  onSetPrimary={vm.onSetPrimary}
                />
              ))}
            </ul>
          )}

          {vm.keepsLast ? (
            <p className={styles.counter}>{LABELS.lastImageHint}</p>
          ) : null}

          {vm.variants.length > 0 ? (
            <Select
              value={vm.variantId || ALL_PRODUCT_VARIANTS}
              onValueChange={vm.handleVariantFilter}
            >
              <SelectTrigger aria-label={LABELS.productImageVariant}>
                <SelectValue placeholder={LABELS.productImageAllVariants} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_PRODUCT_VARIANTS}>
                  {LABELS.productImageAllVariants}
                </SelectItem>
                {vm.variants.map((variant) => (
                  <SelectItem key={variant.id} value={variant.id}>
                    {variant.sku}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : null}

          <p className={styles.counter} aria-live="polite">
            {imagesFull
              ? formatLabel(LABELS.uploadLimitFull, { max: maxImages })
              : formatLabel(LABELS.imagesCount, {
                  count: vm.images.length,
                  max: maxImages,
                })}
          </p>

          <FileUpload
            key={vm.images.length}
            entityType={UPLOAD_ENTITY.PRODUCTS}
            entityId={vm.productId}
            purpose={UPLOAD_PURPOSE.IMAGES}
            accept="image/png,image/jpeg,image/webp"
            disabled={disabled || vm.busyId === "new" || imagesFull}
            label={LABELS.addProductImage}
            variant="card"
            onUploaded={vm.onAddImage}
          />
        </>
      )}
    </FormSection>
  );
}
