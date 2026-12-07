"use client";

import { Pencil, Trash2 } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useCartLineActions } from "../../hooks/controls/useCartLineActions.hook";
import type { CartLine } from "../../types/controls/customerControls.types";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";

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
    <li className={styles.item}>
      <div className={styles.itemHead}>
        <span className={styles.itemTitle}>{line.product.name}</span>
        <span className={styles.itemMeta}>
          {formatInr(line.lineDisplaySubtotal)}
        </span>
      </div>
      <p className={styles.itemMeta}>
        {line.product.vendor.businessName} · {line.variant.sku} ·{" "}
        {copy.quantity} {line.quantity}
        {line.isAvailable ? "" : " · unavailable"}
      </p>
      <div className={styles.actions}>
        <AdminConfirmAction
          inline
          label={copy.quantity}
          icon={Pencil}
          dialogVariant="info"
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
        </AdminConfirmAction>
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
