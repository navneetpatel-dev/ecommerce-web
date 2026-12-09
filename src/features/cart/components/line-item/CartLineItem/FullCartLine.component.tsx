"use client";

import Link from "next/link";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import { QuantitySelector } from "@/shared/components/QuantitySelector";
import { InlineAmountSkeleton } from "@/shared/components/Skeletons/InlineAmountSkeleton.component";
import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { Badge } from "@/shared/components/ui/badge";
import { MAX_CART_LINE_QUANTITY } from "@/shared/constants/cart/cart";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { cn } from "@/shared/utils/dom/cn";
import type { CartItem } from "@/shared/api/types";
import { RemoveCartItemAction } from "../../actions/RemoveCartItemAction.component";
import { SetToAvailableButton } from "./SetToAvailableButton.component";
import { useCartLineViewModel } from "../../../hooks/line-item/useCartLineViewModel.hook";
import { cartLineStyles as styles } from "../../../styles/line-item/cartLine.styles";

interface FullCartLineProps {
  item: CartItem;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  disabled?: boolean;
}

export function FullCartLine(props: FullCartLineProps) {
  const { item, onUpdateQuantity, onRemoveItem, disabled = false } = props;

  const {
    available,
    linePending,
    lineTotal,
    attrs,
    eachPrice,
    unavailableReasonText,
    priceChangeText,
    priceChangeDirection,
    setToAvailableLabel,
    handleQuantityChange,
    handleSetToAvailable,
  } = useCartLineViewModel({ item, onUpdateQuantity });

  return (
    <li className={styles.fullRoot(available)}>
      <ImageViewerTrigger
        src={item.product.imageUrl}
        title={item.product.name}
        className={styles.fullImageLink(available)}
      >
        <MediaImage
          src={item.product.imageUrl}
          alt={item.product.name}
          sizes="88px"
          imageClassName={styles.fullImage}
        />
      </ImageViewerTrigger>

      <div className={styles.fullDetailsColumn}>
        <div className={styles.fullHeaderRow}>
          <div className={styles.fullHeaderInfo}>
            <Link
              href={PATHS.product(item.product.slug, item.variantId)}
              className={styles.fullTitle}
            >
              {item.product.name}
            </Link>
            {attrs && <p className={styles.fullAttributes}>{attrs}</p>}
            {available && priceChangeText ? (
              <p
                className={cn(
                  styles.fullPriceChange,
                  styles.priceChangeTone(priceChangeDirection),
                )}
              >
                {priceChangeText}
              </p>
            ) : null}
            {available ? (
              <p className={styles.fullMobileEachPrice}>{eachPrice}</p>
            ) : (
              <Badge variant="destructive" className={styles.fullBadge}>
                {unavailableReasonText}
              </Badge>
            )}
          </div>
          <RemoveCartItemAction
            item={item}
            className={styles.fullMobileRemoveButton}
            disabled={disabled}
            onRemoveItem={onRemoveItem}
          />
        </div>

        <div className={styles.fullActionsRow}>
          {available && (
            <QuantitySelector
              value={item.quantity}
              onChange={handleQuantityChange}
              min={1}
              max={item.maxQuantity ?? MAX_CART_LINE_QUANTITY}
              disabled={disabled}
              disabledHint={LABELS.cartUpdatingActionHint}
              controlClassName={styles.fullQuantityControl}
              valueClassName={styles.fullQuantityValue}
            />
          )}
          {!available && setToAvailableLabel ? (
            <SetToAvailableButton
              label={setToAvailableLabel}
              onClick={handleSetToAvailable}
              disabled={disabled}
              className={styles.setToAvailable}
            />
          ) : null}
          <RemoveCartItemAction
            item={item}
            display="label"
            className={styles.fullDesktopRemoveButton}
            disabled={disabled}
            onRemoveItem={onRemoveItem}
          />
        </div>
      </div>

      {available ? (
        <div className={styles.fullAmountColumn}>
          {linePending || lineTotal == null ? (
            <InlineAmountSkeleton className={styles.fullAmountSkeleton} />
          ) : (
            <p className={styles.fullTotalAmount}>{formatInr(lineTotal)}</p>
          )}
          <p className={styles.fullEachPrice}>{eachPrice}</p>
        </div>
      ) : (
        <div className={styles.fullEmptyAmountSpacer} />
      )}
    </li>
  );
}
