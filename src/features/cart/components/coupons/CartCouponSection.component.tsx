"use client";

import { useId, type ReactNode } from "react";
import { Button } from "@/shared/components/ui/button";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { LABELS } from "@/shared/constants/labels";
import type {
  AppliedCouponSummary,
  EligibleCoupon,
  InactiveCoupon,
} from "@/shared/api/types";
import { InactiveCouponsList } from "./InactiveCouponsList.component";
import { AppliedCouponChips } from "./AppliedCouponChips.component";
import { CartOfferTabs } from "../offers/CartOfferTabs.component";
import { EligibleOffersList } from "../offers/EligibleOffersList.component";
import { useCartCouponSection } from "../../hooks/coupons/useCartCouponSection.hook";
import { cartCouponSectionStyles as styles } from "../../styles/coupons/cartCouponSection.styles";

interface CartCouponSectionProps {
  couponInput: string;
  couponMessage: string | null;
  couponError: string | null;
  couponPending: boolean;
  appliedCouponCode: string | null;
  appliedDiscount?: number;
  appliedCoupons?: AppliedCouponSummary[];
  inactiveCoupons?: InactiveCoupon[];
  eligibleError?: string | null;
  appliedCashbackAmount?: number;
  payNowGrandTotal?: number;
  eligible: EligibleCoupon[];
  eligibleLoading?: boolean;
  onCouponInputChange: (value: string) => void;
  onApplyCoupon: () => void;
  onRemoveCoupon: (code?: string) => void;
  onApplyEligible: (code: string) => void;
  compact?: boolean;
  /** Just the list, where the caller already titles and scrolls it (the drawer's fold). */
  plainOffers?: boolean;
  /** For the cashback tab beside the coupons. */
  cashbackCategoryIds?: ReadonlyArray<string | null | undefined>;
}

export function CartCouponSection({
  couponInput,
  couponMessage,
  couponError,
  couponPending,
  appliedCouponCode,
  appliedDiscount = 0,
  appliedCoupons = [],
  inactiveCoupons = [],
  eligibleError = null,
  appliedCashbackAmount = 0,
  payNowGrandTotal,
  eligible,
  eligibleLoading,
  onCouponInputChange,
  onApplyCoupon,
  onRemoveCoupon,
  onApplyEligible,
  compact,
  plainOffers = false,
  cashbackCategoryIds = [],
}: CartCouponSectionProps) {
  const inputId = useId();
  const {
    chips,
    unusedOffers,
    applyDisabled,
    handleInputChange,
    handleInputKeyDown,
  } = useCartCouponSection({
    couponInput,
    appliedCouponCode,
    appliedDiscount,
    appliedCoupons,
    eligible,
    onCouponInputChange,
    onApplyCoupon,
  });

  let offersContent: ReactNode;
  if (eligibleLoading) {
    offersContent = (
      <p role="status" className={styles.statusMessage}>
        {LABELS.loading}
      </p>
    );
  } else if (eligibleError) {
    offersContent = (
      <p role="alert" className={styles.errorMessage}>
        {eligibleError}
      </p>
    );
  } else if (unusedOffers.length === 0) {
    offersContent = (
      <p className={styles.statusMessage}>{LABELS.noAvailableOffers}</p>
    );
  } else {
    offersContent = (
      <EligibleOffersList
        offers={unusedOffers}
        compact={compact}
        couponPending={couponPending}
        onApplyEligible={onApplyEligible}
      />
    );
  }

  const showSuccess = couponMessage && chips.length === 0;
  const showInfo = couponMessage && chips.length > 0;

  return (
    <div className={styles.root(compact)}>
      <FormFieldFrame label={LABELS.couponCodeLabel} htmlFor={inputId}>
        <div className={styles.inputRow}>
          <Input
            id={inputId}
            maxLength={64}
            placeholder={LABELS.couponCodePlaceholder}
            className={styles.input}
            value={couponInput}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
          />
          <DisabledActionHint
            disabled={applyDisabled}
            message={LABELS.enterCouponCodeToApply}
            className={styles.applyButtonWrapper}
          >
            <Button
              variant="outline"
              className={styles.applyButton}
              onClick={onApplyCoupon}
              loading={couponPending}
              disabled={applyDisabled}
            >
              {LABELS.applyCoupon}
            </Button>
          </DisabledActionHint>
        </div>
      </FormFieldFrame>

      <AppliedCouponChips
        chips={chips}
        couponPending={couponPending}
        appliedCashbackAmount={appliedCashbackAmount}
        payNowGrandTotal={payNowGrandTotal}
        onRemoveCoupon={onRemoveCoupon}
      />

      <InactiveCouponsList
        coupons={inactiveCoupons}
        couponPending={couponPending}
        onRemoveCoupon={onRemoveCoupon}
      />

      {showSuccess && (
        <p role="status" className={styles.successMessage}>
          {couponMessage}
        </p>
      )}
      {showInfo && (
        <p role="status" className={styles.infoMessage}>
          {couponMessage}
        </p>
      )}
      {couponError && (
        <p role="alert" className={styles.errorMessage}>
          {couponError}
        </p>
      )}

      {plainOffers ? (
        offersContent
      ) : (
        <CartOfferTabs
          couponCount={unusedOffers.length}
          coupons={offersContent}
          categoryIds={cashbackCategoryIds}
        />
      )}
    </div>
  );
}
