"use client";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { CURRENCY_SYMBOL } from "@/shared/utils/formatting/orderFormat";
import { adminGiftCardFiltersStyles as styles } from "../../styles/gift-cards/adminGiftCardFilters.styles";
interface GiftCardAmountFiltersProps {
  minAmount: number | undefined;
  maxAmount: number | undefined;
  onMinAmountChange: (value: number | undefined) => void;
  onMaxAmountChange: (value: number | undefined) => void;
}
export function GiftCardAmountFilters({
  minAmount,
  maxAmount,
  onMinAmountChange,
  onMaxAmountChange,
}: GiftCardAmountFiltersProps) {
  return (
    <div className={styles.amountRange}>
      <FormFieldFrame label="Min amount" htmlFor="admin-gift-cards-filter-min">
        <NumberInput
          id="admin-gift-cards-filter-min"
          value={minAmount}
          min={0}
          prefix={CURRENCY_SYMBOL}
          showSteppers={false}
          onChange={onMinAmountChange}
        />
      </FormFieldFrame>
      <FormFieldFrame label="Max amount" htmlFor="admin-gift-cards-filter-max">
        <NumberInput
          id="admin-gift-cards-filter-max"
          value={maxAmount}
          min={0}
          prefix={CURRENCY_SYMBOL}
          showSteppers={false}
          onChange={onMaxAmountChange}
        />
      </FormFieldFrame>
    </div>
  );
}
