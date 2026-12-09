"use client";

import type { CartItem, VendorBreakdown } from "@/shared/api/types";
import type { ShippingMethod } from "@/shared/constants/statuses";
import { CheckoutStepActions } from "../page-view/CheckoutStepActions.component";
import { LABELS } from "@/shared/constants/labels";
import { useShippingStep } from "../../hooks/shipping/useShippingStep.hook";
import { ShippingCardsList } from "./ShippingCardsList.component";
import { SHIPPING_STEP_STYLES } from "../../styles/shipping/shippingStep.styles";

interface ShippingStepProps {
  groupedByVendor: Record<string, CartItem[]>;
  selectedMethods: Record<string, string>;
  pincode: string;
  quoteVendors?: readonly VendorBreakdown[];
  canContinue: boolean;
  onSelect: (vendorId: string, method: ShippingMethod) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function ShippingStep({
  groupedByVendor,
  selectedMethods,
  pincode,
  quoteVendors,
  canContinue,
  onSelect,
  onContinue,
  onBack,
}: ShippingStepProps) {
  const {
    vendors,
    vendorCountText,
    hasPincode,
    isRateLookupPending,
    hasUnservableVendor,
  } = useShippingStep({
    groupedByVendor,
    selectedMethods,
    pincode,
  });

  // A vendor whose picked method has no rate for this address cannot be quoted, so the
  // review step would fail after payment. Block it here and say why.
  const canContinueWithRates =
    canContinue && !hasUnservableVendor && !isRateLookupPending;

  return (
    <div className={SHIPPING_STEP_STYLES.root}>
      <p className={SHIPPING_STEP_STYLES.vendorCount}>{vendorCountText}</p>

      {!hasPincode && (
        <p className={SHIPPING_STEP_STYLES.pincodePrompt}>
          Select a delivery address to load shipping rates.
        </p>
      )}

      {hasPincode && isRateLookupPending && (
        <p className={SHIPPING_STEP_STYLES.pincodePrompt}>
          {LABELS.checkingDeliveryOptions}
        </p>
      )}

      {hasUnservableVendor && (
        <p className={SHIPPING_STEP_STYLES.deliveryUnavailable}>
          {LABELS.noRateForSelectedMethod}
        </p>
      )}

      <ShippingCardsList
        vendors={vendors}
        selectedMethods={selectedMethods}
        pincode={pincode}
        quoteVendors={quoteVendors}
        onSelect={onSelect}
      />

      <CheckoutStepActions
        back={{ label: LABELS.backToAddress, onClick: onBack }}
        label={LABELS.continueToPayment}
        onContinue={onContinue}
        disabled={!canContinueWithRates}
        disabledHint={
          isRateLookupPending
            ? LABELS.checkingDeliveryOptions
            : hasUnservableVendor
              ? LABELS.noRateForSelectedMethodHint
              : "Select a shipping method for each vendor to continue."
        }
      />
    </div>
  );
}
