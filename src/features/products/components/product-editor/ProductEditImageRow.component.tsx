"use client";

import { Star, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FileUpload } from "@/shared/components/FileUpload";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { LABELS } from "@/shared/constants/labels";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";
import type { ProductImage, ProductVariant } from "@/shared/api/types";
import { productEditImagesStyles as styles } from "../../styles/product-editor/productEditImages.styles";

interface ProductEditImageRowProps {
  image: ProductImage;
  variants: ProductVariant[];
  productId: string;
  busyId: string | null;
  keepsLast?: boolean;
  disabled?: boolean;
  onReplaceImage: (imageId: string, url: string) => void;
  onDeleteImage: (imageId: string) => void;
  onSetPrimary: (imageId: string) => void;
}

/** Single product image card inside Edit Product with primary, replace, and delete controls. */
export function ProductEditImageRow({
  image,
  variants,
  productId,
  busyId,
  keepsLast = false,
  disabled = false,
  onReplaceImage,
  onDeleteImage,
  onSetPrimary,
}: ProductEditImageRowProps) {
  const isBusy = disabled || busyId === image.id;
  const variantSku = image.variantId
    ? (variants.find((v) => v.id === image.variantId)?.sku ?? image.variantId)
    : null;

  return (
    <li className={styles.card}>
      <div className={styles.media}>
        <MediaImage
          src={image.url}
          alt=""
          sizes="(min-width: 640px) 360px, 100vw"
          imageClassName={styles.mediaImg}
        />
        {image.isPrimary ? (
          <span className={styles.mainBadge}>
            <Star className={styles.starIcon} aria-hidden />
            {LABELS.primaryImage}
          </span>
        ) : null}
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <p className={styles.metaText}>
            {variantSku
              ? `${LABELS.sku}: ${variantSku}`
              : LABELS.productImageAllVariants}
          </p>
        </div>
        <div className={styles.actions}>
          {image.isPrimary ? null : (
            <Button
              size="sm"
              variant="outline"
              type="button"
              disabled={isBusy}
              onClick={() => onSetPrimary(image.id)}
            >
              <Star className={styles.starIcon} aria-hidden />
              {LABELS.setPrimaryImage}
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            type="button"
            className={styles.actionsSpacer}
            aria-label={LABELS.deleteImage}
            disabled={isBusy || keepsLast}
            onClick={() => onDeleteImage(image.id)}
          >
            <Trash2 aria-hidden />
            {LABELS.delete}
          </Button>
        </div>
        <FileUpload
          entityType={UPLOAD_ENTITY.PRODUCTS}
          entityId={productId}
          purpose={UPLOAD_PURPOSE.IMAGES}
          accept="image/png,image/jpeg,image/webp"
          disabled={isBusy}
          label={LABELS.replaceImage}
          onUploaded={(url) => onReplaceImage(image.id, url)}
        />
      </div>
    </li>
  );
}
