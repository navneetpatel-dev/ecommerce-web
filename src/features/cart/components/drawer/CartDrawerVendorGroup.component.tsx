import type { CartItem } from "@/shared/api/types";
import { CompactCartLine } from "../line-item/CartLineItem/CompactCartLine.component";
import { cartDrawerStyles as styles } from "../../styles/drawer/cartDrawer.styles";

interface CartDrawerVendorGroupProps {
  items: CartItem[];
  amountsUnavailable?: boolean;
  disabled?: boolean;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
}

export function CartDrawerVendorGroup({
  items,
  amountsUnavailable,
  disabled,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerVendorGroupProps) {
  if (items.length === 0) return null;

  return (
    <div data-dialog-section="surface" className={styles.vendorGroup}>
      {items.map((item, index) => (
        <CompactCartLine
          key={item.id}
          item={item}
          onUpdateQuantity={onUpdateQuantity}
          onRemoveItem={onRemoveItem}
          showVendor={index === 0}
          amountsUnavailable={amountsUnavailable}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
