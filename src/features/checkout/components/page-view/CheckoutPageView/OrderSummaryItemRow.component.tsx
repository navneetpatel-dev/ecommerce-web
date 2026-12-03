import { memo } from "react";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { MoneyAmount } from "@/shared/components/display/MoneyAmount.component";
import { unavailableLabel } from "@/features/cart";
import type { CartItem, CheckoutQuote } from "@/shared/api/types";
import { resolveCartLineSubtotal } from "../../../utils/checkout/checkoutDisplay.utils";
import { ORDER_SUMMARY_ITEMS_LIST_STYLES } from "../../../styles/page-view/orderSummaryItemsList.styles";

interface OrderSummaryItemRowProps {
  item: CartItem;
  quote?: CheckoutQuote | null;
  amountsUnavailable?: boolean;
}

export const OrderSummaryItemRow = memo(function OrderSummaryItemRow({
  item,
  quote,
  amountsUnavailable = false,
}: OrderSummaryItemRowProps) {
  const lineSubtotal = resolveCartLineSubtotal(item, quote);
  // A line that cannot be bought is in no total, so it shows why instead of a price.
  const available = item.isAvailable !== false;

  return (
    <li className={ORDER_SUMMARY_ITEMS_LIST_STYLES.itemRow}>
      <div className={ORDER_SUMMARY_ITEMS_LIST_STYLES.imageWrapper}>
        <PreviewableMediaImage
          src={item.product.imageUrl}
          alt={item.product.name}
          imageClassName="object-cover"
          sizes="56px"
        />
      </div>
      <div className={ORDER_SUMMARY_ITEMS_LIST_STYLES.itemDetails}>
        <p className={ORDER_SUMMARY_ITEMS_LIST_STYLES.itemName}>
          {item.product.name}
        </p>
        <p className={ORDER_SUMMARY_ITEMS_LIST_STYLES.itemQty}>
          Qty {item.quantity}
        </p>
        {available ? null : (
          <p className={ORDER_SUMMARY_ITEMS_LIST_STYLES.itemUnavailable}>
            {unavailableLabel(item.unavailableReason, item.maxQuantity ?? 0)}
          </p>
        )}
      </div>
      {available ? (
        <p className={ORDER_SUMMARY_ITEMS_LIST_STYLES.itemPrice}>
          <MoneyAmount value={lineSubtotal} unavailable={amountsUnavailable} />
        </p>
      ) : null}
    </li>
  );
});
