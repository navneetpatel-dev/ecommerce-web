"use client";

import { Ticket } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useSupportCoupon } from "../../hooks/controls/useSupportCoupon.hook";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { AdminOptionSelect } from "./AdminOptionSelect.component";

const copy = adminCustomerControlsLabels.cart;
const TYPES = [
  { value: "PERCENTAGE", label: copy.couponPercent },
  { value: "FIXED", label: copy.couponFixed },
];

/** Make a one-time promo code only this customer can use, to apply while placing their order. */
export function SupportCouponAction({ userId }: { userId: string }) {
  const action = useSupportCoupon(userId);
  return (
    <AdminFormAction
      inline
      label={copy.couponTitle}
      icon={Ticket}
      dialogTone="brand"
      tone="neutral"
      title={copy.couponTitle}
      description={copy.couponHint}
      requireReason
      reasonLabel={copy.reason}
      reasonLimits={ADMIN_REASON_LIMITS}
      confirmDisabledHint={action.ready ? undefined : action.disabledHint}
      onOpen={action.reset}
      onConfirm={action.submit}
    >
      <AdminOptionSelect
        id={`coupon-type-${userId}`}
        label={copy.couponType}
        value={action.type}
        options={TYPES}
        onChange={action.changeType}
      />
      <div className={styles.formRow}>
        <FormFieldFrame
          label={copy.couponValue}
          htmlFor={`coupon-value-${userId}`}
          required
          error={action.valueError}
        >
          <Input
            id={`coupon-value-${userId}`}
            inputMode="decimal"
            maxLength={16}
            value={action.value}
            onChange={action.changeValue}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label={copy.couponMax}
          htmlFor={`coupon-max-${userId}`}
          error={action.maxError}
        >
          <Input
            id={`coupon-max-${userId}`}
            inputMode="decimal"
            maxLength={16}
            value={action.max}
            onChange={action.changeMax}
          />
        </FormFieldFrame>
      </div>
      <FormFieldFrame
        label={copy.couponDays}
        htmlFor={`coupon-days-${userId}`}
        error={action.daysError}
      >
        <Input
          id={`coupon-days-${userId}`}
          inputMode="numeric"
          maxLength={6}
          value={action.days}
          onChange={action.changeDays}
        />
      </FormFieldFrame>
    </AdminFormAction>
  );
}
