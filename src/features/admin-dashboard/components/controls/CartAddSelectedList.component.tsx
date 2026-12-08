"use client";

import type { ChangeEvent } from "react";
import { FormFieldFrame } from "@/shared/components/forms";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { Input } from "@/shared/components/ui/input";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import type { SelectedCartProduct } from "../../hooks/controls/useCartAddItem.hook";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { AdminOptionSelect } from "./AdminOptionSelect.component";
import { ProductIdentity } from "./ProductIdentity.component";

const copy = adminCustomerControlsLabels.cart;

interface CartSelectedRowProps {
  item: SelectedCartProduct;
  onVariantChange: (productId: string, variantId: string) => void;
  onQuantityChange: (productId: string, quantity: string) => void;
  onRemove: (productId: string) => void;
}

function CartSelectedRow({
  item,
  onVariantChange,
  onQuantityChange,
  onRemove,
}: CartSelectedRowProps) {
  const handleVariant = (variantId: string) =>
    onVariantChange(item.productId, variantId);
  const handleQuantity = (event: ChangeEvent<HTMLInputElement>) =>
    onQuantityChange(item.productId, event.target.value);
  const handleRemove = () => onRemove(item.productId);

  return (
    <div className={styles.selectedCard}>
      <div className={styles.selectedCardHeader}>
        <ProductIdentity name={item.productName} />
        <IconCloseButton
          label={LABELS.remove}
          className={styles.selectedRemoveButton}
          onClick={handleRemove}
        />
      </div>
      {item.loading ? (
        <Skeleton className="h-10 w-full" />
      ) : (
        <div className={styles.formRow}>
          <AdminOptionSelect
            id={`add-variant-${item.productId}`}
            label={copy.variant}
            value={item.variantId}
            options={item.variantOptions}
            onChange={handleVariant}
          />
          <FormFieldFrame
            label={copy.quantity}
            htmlFor={`add-qty-${item.productId}`}
          >
            <Input
              id={`add-qty-${item.productId}`}
              inputMode="numeric"
              maxLength={8}
              value={item.quantity}
              onChange={handleQuantity}
            />
          </FormFieldFrame>
        </div>
      )}
    </div>
  );
}

interface CartAddSelectedListProps {
  items: SelectedCartProduct[];
  onVariantChange: (productId: string, variantId: string) => void;
  onQuantityChange: (productId: string, quantity: string) => void;
  onRemove: (productId: string) => void;
}

/** Selected products with per-item variant and quantity inputs. */
export function CartAddSelectedList({
  items,
  onVariantChange,
  onQuantityChange,
  onRemove,
}: CartAddSelectedListProps) {
  if (items.length === 0) return null;
  return (
    <div className={styles.selectedCards}>
      {items.map((item) => (
        <CartSelectedRow
          key={item.productId}
          item={item}
          onVariantChange={onVariantChange}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
