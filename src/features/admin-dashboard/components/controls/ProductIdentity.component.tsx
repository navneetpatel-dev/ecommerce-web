import { Package, Store } from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { cn } from "@/shared/utils/dom/cn";
import { productIdentityStyles as styles } from "../../styles/controls/productIdentity.styles";

const copy = adminCustomerControlsLabels.product;

interface ProductIdentityProps {
  name?: string | null;
  sellerName?: string | null;
  categoryName?: string | null;
  sku?: string | null;
  quantity?: number | null;
  unavailable?: boolean;
}

/** A product's name, seller, SKU and quantity, each easy to pick out. */
export function ProductIdentity({
  name,
  sellerName,
  categoryName,
  sku,
  quantity,
  unavailable = false,
}: ProductIdentityProps) {
  return (
    <div className={styles.root}>
      {name ? (
        <p className={styles.name}>
          <Package className={styles.nameIcon} aria-hidden />
          <span>{name}</span>
        </p>
      ) : null}
      <div className={styles.chips}>
        {sellerName ? (
          <span className={cn(styles.chip, styles.seller)}>
            <Store className={styles.chipIcon} aria-hidden />
            <span className={styles.chipText}>
              {formatLabel(copy.seller, { name: sellerName })}
            </span>
          </span>
        ) : null}
        {categoryName ? (
          <span className={cn(styles.chip, styles.category)}>
            {formatLabel(copy.category, { name: categoryName })}
          </span>
        ) : null}
        {sku ? (
          <span className={cn(styles.chip, styles.sku)}>
            <span className={styles.chipText}>{sku}</span>
          </span>
        ) : null}
        {quantity != null ? (
          <span className={cn(styles.chip, styles.quantity)}>
            {formatLabel(copy.quantity, { count: quantity })}
          </span>
        ) : null}
        {unavailable ? (
          <span className={cn(styles.chip, styles.unavailable)}>
            {copy.unavailable}
          </span>
        ) : null}
      </div>
    </div>
  );
}
