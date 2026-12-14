import { memo } from "react";
import Link from "next/link";
import type { OrderItem } from "@/shared/api/types";
import { Button } from "@/shared/components/ui/button";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "../../../utils/detail/format";
import { orderLineVariantLabel } from "../../../utils/sub-order/orderLine.utils";
import { SUB_ORDER_CARD_ITEMS_STYLES } from "../../../styles/sub-order/subOrderCardItems.styles";
import { OrderLineReviewSlot } from "../review/OrderLineReviewSlot.component";

interface SubOrderCardItemRowProps {
  item: OrderItem;
  canReturn: boolean;
  onOpenReturn: (item: OrderItem) => void;
  onWriteReview: (item: OrderItem) => void;
}

export const SubOrderCardItemRow = memo(function SubOrderCardItemRow({
  item,
  canReturn,
  onOpenReturn,
  onWriteReview,
}: SubOrderCardItemRowProps) {
  const attrs = orderLineVariantLabel(item);
  // The part is delivered; the server says whether this line can still be returned.
  const showReturn = canReturn && item.canReturn !== false;
  const handleReturnClick = () => onOpenReturn(item);
  const handleWriteReview = () => onWriteReview(item);
  // As the customer saw it, GST included (older payloads: before GST).
  const subtotalFormatted = formatInr(
    item.lineDisplaySubtotal ?? item.lineSubtotal,
  );
  const unitPriceFormatted = formatInr(item.displayUnitPrice ?? item.unitPrice);
  const qtyFormatted = formatLabel(LABELS.qtyLabel, {
    count: String(item.quantity),
  });

  return (
    <li className={SUB_ORDER_CARD_ITEMS_STYLES.itemRow}>
      <div className={SUB_ORDER_CARD_ITEMS_STYLES.imageWrapper}>
        <PreviewableMediaImage
          src={item.imageUrl}
          alt={item.productName}
          sizes="88px"
          imageClassName="object-cover"
        />
      </div>

      <div className={SUB_ORDER_CARD_ITEMS_STYLES.detailsCol}>
        {item.productSlug ? (
          <Link
            href={PATHS.product(item.productSlug)}
            className={SUB_ORDER_CARD_ITEMS_STYLES.productLink}
          >
            {item.productName}
          </Link>
        ) : (
          <p className={SUB_ORDER_CARD_ITEMS_STYLES.productName}>
            {item.productName}
          </p>
        )}

        {attrs ? (
          <p className={SUB_ORDER_CARD_ITEMS_STYLES.variantAttrs}>{attrs}</p>
        ) : null}

        <p className={SUB_ORDER_CARD_ITEMS_STYLES.quantityText}>
          {qtyFormatted}
        </p>

        <OrderLineReviewSlot item={item} onWriteReview={handleWriteReview} />

        {item.returnRequestId ? (
          <Link
            href={PATHS.myReturn(item.returnRequestId)}
            className={SUB_ORDER_CARD_ITEMS_STYLES.productLink}
          >
            {LABELS.viewReturnRequest}
          </Link>
        ) : showReturn ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={SUB_ORDER_CARD_ITEMS_STYLES.returnButton}
            onClick={handleReturnClick}
          >
            {LABELS.requestReturn}
          </Button>
        ) : canReturn && item.returnWindowClosed ? (
          <p className={SUB_ORDER_CARD_ITEMS_STYLES.quantityText}>
            {LABELS.returnWindowClosed}
          </p>
        ) : null}
      </div>

      <div className={SUB_ORDER_CARD_ITEMS_STYLES.desktopPricingCol}>
        <p className={SUB_ORDER_CARD_ITEMS_STYLES.subtotalDesktop}>
          {subtotalFormatted}
        </p>
        {item.quantity > 1 ? (
          <p className={SUB_ORDER_CARD_ITEMS_STYLES.unitPrice}>
            {unitPriceFormatted} {LABELS.each}
          </p>
        ) : null}
      </div>
    </li>
  );
});
