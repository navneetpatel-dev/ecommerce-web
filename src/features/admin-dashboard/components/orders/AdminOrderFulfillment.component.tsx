import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { ExternalLink } from "lucide-react";
import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { SafeImage } from "@/shared/components/media/SafeImage.component";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { viewDetailsStyles } from "@/shared/styles/dialogs/viewDetails.styles";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { Order } from "@/shared/api/types";
import { adminOrderFulfillmentStyles as styles } from "../../styles/orders/adminOrderFulfillment.styles";

type SubOrder = NonNullable<Order["subOrders"]>[number];
type SubOrderItem = NonNullable<SubOrder["items"]>[number];

function AdminOrderItemRow({ item }: { item: SubOrderItem }) {
  return (
    <div className={styles.item}>
      <div className={styles.itemMain}>
        {item.imageUrl && (
          <div className={styles.thumb}>
            <ImageViewerTrigger
              src={item.imageUrl}
              title={item.productName}
              className={styles.thumbTrigger}
            >
              <SafeImage
                src={item.imageUrl}
                alt={item.productName}
                fill
                sizes="40px"
                className={styles.thumbImage}
              />
            </ImageViewerTrigger>
          </div>
        )}
        <div className={styles.itemText}>
          <a
            href={`${PATHS.admin.products}?tab=all&search=${encodeURIComponent(item.productName)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.productLink}
          >
            <p className={styles.productName}>{item.productName}</p>
            <ExternalLink className={styles.productIcon} aria-hidden />
          </a>
          <p className={styles.quantity}>
            {LABELS.quantity}: {item.quantity} ×{" "}
            {formatInr(item.displayUnitPrice ?? item.unitPrice)}
          </p>
        </div>
      </div>
      <span className={styles.lineTotal}>{formatInr(item.lineTotal)}</span>
    </div>
  );
}

function AdminOrderItemList({ items }: { items: SubOrderItem[] }) {
  return (
    <div className={styles.items}>
      {items.map((item) => (
        <AdminOrderItemRow key={item.id} item={item} />
      ))}
    </div>
  );
}

function AdminOrderSubOrder({ sub }: { sub: SubOrder }) {
  const vendorName = sub.vendor?.businessName ?? "Vendor";
  const tracking = [sub.shipment?.carrier, sub.shipment?.trackingNumber]
    .filter(Boolean)
    .join(" · ");
  return (
    <div data-dialog-section className={styles.subOrder}>
      <div className={styles.subOrderHead}>
        {sub.vendor?.id ? (
          <a
            href={PATHS.admin.vendorDetail(sub.vendor.id)}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.vendorLink}
          >
            <span>{vendorName}</span>
            <ExternalLink className={styles.externalIcon} aria-hidden />
          </a>
        ) : (
          <span>{vendorName}</span>
        )}
        <StatusBadge status={sub.status} />
      </div>
      {sub.shipment?.trackingNumber ? (
        <p className={viewDetailsStyles.label}>{tracking}</p>
      ) : null}
      <AdminOrderItemList items={sub.items ?? []} />
      {sub.cancelRefundAmount != null && (
        <div className={styles.subOrderHead}>
          <span>
            {LABELS.partRefundLabel.replace(
              "{amount}",
              formatInr(sub.cancelRefundAmount),
            )}
          </span>
          {sub.cancelRefundStatus && (
            <StatusBadge status={sub.cancelRefundStatus} />
          )}
        </div>
      )}
    </div>
  );
}

/** One block per vendor: who ships it, its status and tracking, and the items. */
export function AdminOrderFulfillment({
  subOrders,
}: {
  subOrders: SubOrder[];
}) {
  return (
    <div data-dialog-section="surface" className={styles.group}>
      <h4 className={styles.heading}>Fulfillment by vendor</h4>
      {subOrders.map((sub) => (
        <AdminOrderSubOrder key={sub.id} sub={sub} />
      ))}
    </div>
  );
}
