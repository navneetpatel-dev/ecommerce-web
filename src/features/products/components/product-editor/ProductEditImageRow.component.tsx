"use client";

import type { ImageViewerItem } from "@/shared/types/imageViewer.types";
import { Star, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { FileUpload } from "@/shared/components/FileUpload";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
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
import type { ProductImage, ProductVariant } from "@/shared/api/types";
import { ALL_PRODUCT_VARIANTS } from "../../hooks/product-editor/useProductEditImages.hook";
import { productEditImagesStyles as styles } from "../../styles/product-editor/productEditImages.styles";

interface ProductEditImageRowProps {
  image: ProductImage;
  viewerItems: readonly ImageViewerItem[];
  viewerIndex: number;
  variants: ProductVariant[];
  productId: string;
  busyId: string | null;
  keepsLast?: boolean;
  disabled?: boolean;
  onReplaceImage: (imageId: string, url: string) => void;
  onAssignVariant: (imageId: string, variantId: string | null) => void;
  onDeleteImage: (imageId: string) => void;
  onSetPrimary: (imageId: string) => void;
}

/** Single product image card with primary, variant assignment, replace, and delete controls. */
export function ProductEditImageRow({
  image,
  viewerItems,
  viewerIndex,
  variants,
  productId,
  busyId,
  keepsLast = false,
  disabled = false,
  onReplaceImage,
  onAssignVariant,
  onDeleteImage,
  onSetPrimary,
}: ProductEditImageRowProps) {
  const isBusy = disabled || busyId === image.id;

  return (
    <li className={styles.card}>
      <div className={styles.media}>
        <PreviewableMediaImage
          src={image.url}
          items={viewerItems}
          index={viewerIndex}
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
        {variants.length > 0 ? (
          <Select
            value={image.variantId ?? ALL_PRODUCT_VARIANTS}
            disabled={isBusy}
            onValueChange={(value) =>
              onAssignVariant(
                image.id,
                value === ALL_PRODUCT_VARIANTS ? null : value,
              )
            }
          >
            <SelectTrigger aria-label={LABELS.productImageVariant}>
              <SelectValue placeholder={LABELS.productImageAllVariants} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_PRODUCT_VARIANTS}>
                {LABELS.productImageAllVariants}
              </SelectItem>
              {variants.map((variant) => (
                <SelectItem key={variant.id} value={variant.id}>
                  {`${LABELS.sku}: ${variant.sku}`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <div className={styles.meta}>
            <p className={styles.metaText}>{LABELS.productImageAllVariants}</p>
          </div>
        )}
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
          key={image.url}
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
