"use client";

import { Pencil, Trash2 } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { LABELS } from "@/shared/constants/labels";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useCartLineActions } from "../../hooks/controls/useCartLineActions.hook";
import type { CartLine } from "../../types/controls/customerControls.types";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { ProductIdentity } from "./ProductIdentity.component";

const copy = adminCustomerControlsLabels.cart;

/** One line of the customer's cart: what it is, how many, and the admin's way to change or remove it. */
export function CustomerCartLine({
  userId,
  line,
}: {
  userId: string;
  line: CartLine;
}) {
  const actions = useCartLineActions(userId, line);
  return (
    <li className={styles.itemRow}>
      <div className={styles.itemInfo}>
        <ProductIdentity
          name={line.product.name}
          sellerName={line.product.vendor.businessName}
          sku={line.variant.sku}
          quantity={line.quantity}
          unavailable={!line.isAvailable}
        />
      </div>
      <div className={styles.itemActions}>
        <span className={styles.itemPrice}>
          {formatInr(line.lineDisplaySubtotal)}
        </span>
        <AdminFormAction
          inline
          label={copy.quantity}
          confirmLabel={LABELS.save}
          icon={Pencil}
          dialogTone="brand"
          tone="neutral"
          title={line.product.name}
          description={copy.hint}
          requireReason
          reasonLabel={copy.reason}
          reasonLimits={ADMIN_REASON_LIMITS}
          confirmDisabledHint={actions.valid ? undefined : copy.quantity}
          onOpen={actions.reset}
          onConfirm={actions.save}
        >
          <FormFieldFrame label={copy.quantity} htmlFor={`qty-${line.id}`}>
            <Input
              id={`qty-${line.id}`}
              inputMode="numeric"
              maxLength={8}
              value={actions.quantity}
              onChange={actions.changeQuantity}
            />
          </FormFieldFrame>
        </AdminFormAction>
        <AdminConfirmAction
          inline
          label={copy.remove}
          icon={Trash2}
          dialogVariant="danger"
          tone="danger"
          title={copy.removeTitle}
          description={line.product.name}
          requireReason
          reasonLabel={copy.reason}
          reasonLimits={ADMIN_REASON_LIMITS}
          onConfirm={actions.remove}
        />
      </div>
    </li>
  );
}
