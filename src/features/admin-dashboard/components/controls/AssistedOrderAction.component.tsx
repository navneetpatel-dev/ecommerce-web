"use client";

import { ShoppingCart } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useAssistedOrder } from "../../hooks/controls/useAssistedOrder.hook";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { AdminOptionSelect } from "./AdminOptionSelect.component";
import { AssistedOrderQuoteCard } from "./AssistedOrderQuoteCard.component";

const copy = adminCustomerControlsLabels.cart;
const PAY_OPTIONS = [
  { value: "COD", label: copy.cod },
  { value: "WALLET", label: copy.wallet },
];

/** Place an order for the customer from their cart. Cash on Delivery or paid in full from their wallet. */
export function AssistedOrderAction({
  userId,
  disabled,
}: {
  userId: string;
  disabled: boolean;
}) {
  const action = useAssistedOrder(userId);
  return (
    <AdminFormAction
      inline
      label={copy.place}
      icon={ShoppingCart}
      dialogTone="brand"
      tone="neutral"
      title={copy.placeTitle}
      description={copy.placeHint}
      disabled={disabled}
      requireReason
      reasonLabel={copy.reason}
      reasonLimits={ADMIN_REASON_LIMITS}
      confirmDisabledHint={action.ready ? undefined : copy.noAddress}
      onOpen={action.reset}
      onConfirm={action.submit}
    >
      <div className={styles.form}>
        <AdminOptionSelect
          id={`assist-address-${userId}`}
          label={copy.address}
          value={action.addressId}
          options={action.options}
          onChange={action.changeAddress}
        />
        <AdminOptionSelect
          id={`assist-pay-${userId}`}
          label={copy.payWith}
          value={action.payWith}
          options={PAY_OPTIONS}
          onChange={action.changePayWith}
        />
        <FormFieldFrame
          label={copy.coupon}
          htmlFor={`assist-coupon-${userId}`}
          counter={{ value: action.coupon, max: 64 }}
        >
          <Input
            id={`assist-coupon-${userId}`}
            value={action.coupon}
            onChange={action.changeCoupon}
            maxLength={64}
            autoComplete="off"
          />
        </FormFieldFrame>
        {action.quote ? (
          <AssistedOrderQuoteCard
            grandTotal={action.quote.grandTotal}
            walletBalance={action.quote.walletBalance}
            payWith={action.payWith}
            walletShort={action.walletShort}
            codBlocked={action.codBlocked}
            codBlockers={action.codBlockers}
            issueTitle={action.issueTitle}
            issueItems={action.issueItems}
          />
        ) : null}
      </div>
    </AdminFormAction>
  );
}
