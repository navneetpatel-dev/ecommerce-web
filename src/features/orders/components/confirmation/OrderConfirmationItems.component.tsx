import Link from "next/link";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { VendorGroupHeader } from "@/shared/components/orders/VendorGroupHeader.component";
import { VENDOR_GROUP_CARD } from "@/shared/styles/orders/vendorGroupStyles";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "../../utils/detail/format";
import { orderLineVariantLabel } from "../../utils/sub-order/orderLine.utils";
import type { Order, OrderItem } from "@/shared/api/types";
import { orderConfirmationStyles as styles } from "../../styles/confirmation/orderConfirmation.styles";

interface OrderConfirmationItemsProps {
  order: Pick<Order, "subOrders">;
}

/**
 * One ordered line, laid out like a cart line so the two read as the same
 * object at different stages: media, what it is, what it cost.
 */
function OrderLine({ item }: { item: OrderItem }) {
  const attrs = orderLineVariantLabel(item);

  return (
    <li className={styles.lineRoot}>
      {/* MediaImage renders <Image fill>, which is absolutely positioned —
          this wrapper must stay `relative` or the thumbnail escapes it. */}
      <div className={styles.lineMediaWrapper}>
        <PreviewableMediaImage
          src={item.imageUrl}
          alt={item.productName}
          sizes="88px"
          imageClassName={styles.lineMediaImage}
        />
      </div>

      <div className={styles.lineContent}>
        {item.productSlug ? (
          <Link
            href={PATHS.product(item.productSlug)}
            className={styles.lineNameLink}
          >
            {item.productName}
          </Link>
        ) : (
          <p className={styles.lineName}>{item.productName}</p>
        )}

        {attrs ? <p className={styles.lineAttrs}>{attrs}</p> : null}

        <p className={styles.lineQty}>
          {formatLabel(LABELS.qtyLabel, { count: String(item.quantity) })}
        </p>
      </div>

      <div className={styles.lineTotalDesktopCol}>
        {/* As on the bill below: GST included, before coupons (older orders: as placed). */}
        <p className={styles.lineTotalDesktop}>
          {formatInr(item.lineDisplaySubtotal ?? item.lineTotal)}
        </p>
        {item.quantity > 1 ? (
          <p className={styles.lineUnitPrice}>
            {formatInr(item.displayUnitPrice ?? item.unitPrice)} {LABELS.each}
          </p>
        ) : null}
      </div>
    </li>
  );
}

/**
 * What was actually ordered, grouped by the vendor who fulfils each package.
 *
 * Quantities and amounts are the frozen values the backend persisted with the
 * order — never recomputed here.
 */
export function OrderConfirmationItems({ order }: OrderConfirmationItemsProps) {
  const subOrders = order.subOrders ?? [];
  if (subOrders.length === 0) return null;

  return (
    <div className={styles.itemsWrapper}>
      {subOrders.map((subOrder) => {
        const items = subOrder.items ?? [];
        return (
          <section key={subOrder.id} className={VENDOR_GROUP_CARD}>
            <VendorGroupHeader
              vendorName={
                subOrder.vendor?.businessName || LABELS.sellerFallback
              }
              vendorId={subOrder.vendor?.id}
              count={items.length}
              as="h3"
              className={styles.vendorHeaderMargin}
            />
            <ul className={styles.itemsList}>
              {items.map((item) => (
                <OrderLine key={item.id} item={item} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
