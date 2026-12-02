"use client";

import { Trash2 } from "lucide-react";
import { EmptyWishlistState } from "./EmptyWishlistState.component";
import { WishlistRemovedCard } from "./WishlistRemovedCard.component";
import { SkeletonGrid } from "@/shared/components/Skeletons.component";
import { ProductCardContainer } from "@/features/products";
import { WishlistNotifyAction } from "./WishlistNotifyAction.component";
import { PaginationContainer } from "@/shared/containers/navigation/PaginationContainer.container";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { wishlistPriceDropLabels } from "@/shared/constants/labels/wishlistPriceDrop";
import { UNAVAILABLE_REASON } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { WishlistPageItem } from "../../hooks/view/useWishlistPage.hook";
import type { UnavailableReason } from "@/shared/constants/statuses";
import { wishlistViewStyles as styles } from "../../styles/view/wishlistView.styles";

function unavailableLabel(
  reason: UnavailableReason | null | undefined,
): string {
  switch (reason) {
    case UNAVAILABLE_REASON.OUT_OF_STOCK:
      return LABELS.unavailableReasonOutOfStock;
    case UNAVAILABLE_REASON.PRODUCT_UNPUBLISHED:
      return LABELS.unavailableReasonProductUnpublished;
    case UNAVAILABLE_REASON.VARIANT_REMOVED:
      return LABELS.unavailableReasonRemoved;
    case UNAVAILABLE_REASON.PRICE_ABOVE_MRP:
      return LABELS.unavailableReasonNotOnSale;
    case UNAVAILABLE_REASON.VENDOR_UNAVAILABLE:
      return LABELS.unavailableReasonVendorUnavailable;
    default:
      return LABELS.unavailableGeneric;
  }
}

interface WishlistPagination {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

interface WishlistViewProps {
  isLoading: boolean;
  isEmpty: boolean;
  items: WishlistPageItem[];
  pagination: WishlistPagination;
  removeError?: string | null;
  onRemoveItem: (productId: string) => void;
}

export function WishlistView(props: WishlistViewProps) {
  const { isLoading, isEmpty, items, pagination, removeError, onRemoveItem } =
    props;

  const removeFor = (productId: string) => () => onRemoveItem(productId);

  if (isLoading) return <SkeletonGrid count={4} />;

  if (isEmpty) return <EmptyWishlistState />;

  return (
    <>
      {removeError ? (
        <p role="alert" className={styles.errorText}>
          {removeError}
        </p>
      ) : null}
      <div className={styles.grid}>
        {items.map(({ wishlistItem, product, isAvailable }) => {
          if (
            wishlistItem.unavailableReason ===
            UNAVAILABLE_REASON.VARIANT_REMOVED
          ) {
            return (
              <WishlistRemovedCard
                key={wishlistItem.id}
                name={product.name}
                onRemove={removeFor(wishlistItem.productId)}
              />
            );
          }

          if (!isAvailable) {
            return (
              <div key={wishlistItem.id} className={styles.unavailableCard}>
                <ProductCardContainer product={product} showWishlist={false} />
                <div className={styles.overlay}>
                  <Badge variant="destructive" className={styles.badge}>
                    {unavailableLabel(wishlistItem.unavailableReason)}
                  </Badge>
                  {wishlistItem.unavailableReason ===
                  UNAVAILABLE_REASON.OUT_OF_STOCK ? (
                    <div className={styles.notifyWrapper}>
                      <WishlistNotifyAction product={product} />
                    </div>
                  ) : null}
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon-sm"
                  className={styles.removeButton}
                  aria-label={formatLabel(LABELS.removeNamedFromWishlist, {
                    name: product.name,
                  })}
                  onClick={removeFor(wishlistItem.productId)}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            );
          }

          const dropAmount = wishlistItem.priceDropAmount;

          return (
            <div key={product.id} className={styles.availableCard}>
              <ProductCardContainer
                product={product}
                quickAddLabel={LABELS.moveToCart}
                moveFromWishlist
                showWishlist
              />
              {dropAmount != null ? (
                <div className={styles.priceDropBadgeWrapper}>
                  <Badge variant="success" className={styles.badge}>
                    {wishlistPriceDropLabels.wishlistPriceDropped} ·{" "}
                    {formatLabel(
                      wishlistPriceDropLabels.wishlistPriceDropSaved,
                      {
                        amount: formatInr(dropAmount),
                      },
                    )}
                  </Badge>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      {pagination.totalPages > 1 && (
        <div className={styles.paginationWrapper}>
          <PaginationContainer
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={pagination.onPageChange}
          />
        </div>
      )}
    </>
  );
}
