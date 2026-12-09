"use client";

import { useCallback, useState } from "react";
import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { Heart } from "lucide-react";
import type { ProductListItem } from "@/shared/api/types";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { DiscountBadge } from "@/shared/components/badges/DiscountBadge.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { isRunningLow } from "../../../utils/card/stockText";
import { useProduct } from "../../../api/listing/products.queries";
import { CardControls } from "./CardControls.component";
import { CARD_MEDIA_STYLES } from "../../../styles/card/cardMedia.styles";

interface CardMediaProps {
  product: ProductListItem;
  imageUnavailable: boolean;
  onUnavailableChange: (unavailable: boolean) => void;
  showWishlist: boolean;
  isWishlisted: boolean;
  canQuickAdd: boolean;
  inCart: boolean;
  isAddingToCart: boolean;
  cartQuantity: number;
  maxQuantity: number;
  quickAddLabel: string;
  /** Set when the product is shown below its MRP. */
  discountPercent?: number;
  onPrefetch?: () => void;
  onToggleWishlist?: () => void;
  onAddToCart?: () => void;
  onQuantityChange?: (quantity: number) => void;
}

export function CardMedia({
  product,
  imageUnavailable,
  onUnavailableChange,
  showWishlist,
  isWishlisted,
  canQuickAdd,
  inCart,
  isAddingToCart,
  cartQuantity,
  maxQuantity,
  quickAddLabel,
  discountPercent = 0,
  onPrefetch,
  onToggleWishlist,
  onAddToCart,
  onQuantityChange,
}: CardMediaProps) {
  const handleWishlistClick = useCallback(() => {
    onToggleWishlist?.();
  }, [onToggleWishlist]);

  const [previewRequested, setPreviewRequested] = useState(false);
  const needsProductImages = !product.images?.length;
  const { data: detail } = useProduct(product.slug || product.id, {
    enabled: previewRequested && needsProductImages,
  });
  const galleryImages = needsProductImages ? detail?.images : product.images;

  const isLowStock = isRunningLow(product.stock);
  const isOutOfStock = product.stock === 0;
  const photos = [
    product.imageUrl,
    ...(galleryImages ?? []).map(({ url }) => url),
  ];
  const items = [...new Set(photos.filter(Boolean))].map((url) => ({
    id: url,
    url,
  }));

  return (
    <div className={CARD_MEDIA_STYLES.imageWrapper(imageUnavailable)}>
      <ImageViewerTrigger
        items={imageUnavailable ? [] : items}
        onMouseEnter={onPrefetch}
        onOpen={() => setPreviewRequested(true)}
        title={product.name}
        className={CARD_MEDIA_STYLES.link}
      >
        <MediaImage
          src={product.imageUrl}
          alt={product.name}
          unavailableLabel={`${product.name} image not available`}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading="lazy"
          imageClassName={CARD_MEDIA_STYLES.image}
          onUnavailableChange={onUnavailableChange}
        />

        <span className={CARD_MEDIA_STYLES.badges}>
          {discountPercent > 0 && (
            <DiscountBadge>-{discountPercent}%</DiscountBadge>
          )}
          {isLowStock && (
            <span className={CARD_MEDIA_STYLES.lowStockBadge}>
              {formatLabel(LABELS.lowStockLeft, { count: product.stock })}
            </span>
          )}
        </span>

        {isOutOfStock && (
          <div className={CARD_MEDIA_STYLES.outOfStockOverlay}>
            <span className={CARD_MEDIA_STYLES.outOfStockBadge}>
              {LABELS.outOfStock}
            </span>
          </div>
        )}
      </ImageViewerTrigger>

      {showWishlist && (
        <Button
          type="button"
          variant="secondary"
          size="icon-sm"
          onClick={handleWishlistClick}
          className={CARD_MEDIA_STYLES.wishlistButton(isWishlisted)}
          aria-label={
            isWishlisted ? LABELS.removeFromWishlist : LABELS.addToWishlist
          }
        >
          <span className={CARD_MEDIA_STYLES.wishlistCircle} aria-hidden>
            <Heart
              size={18}
              className={CARD_MEDIA_STYLES.wishlistIcon(isWishlisted)}
            />
          </span>
        </Button>
      )}

      {canQuickAdd && (
        <div className={CARD_MEDIA_STYLES.quickAddOverlay(inCart)}>
          <CardControls
            inCart={inCart}
            isAddingToCart={isAddingToCart}
            cartQuantity={cartQuantity}
            maxQuantity={maxQuantity}
            quickAddLabel={quickAddLabel}
            onAddToCart={onAddToCart}
            onQuantityChange={onQuantityChange}
          />
        </div>
      )}
    </div>
  );
}
