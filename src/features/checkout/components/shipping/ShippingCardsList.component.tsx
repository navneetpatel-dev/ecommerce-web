import { memo, useCallback } from "react";
import type { CartItem, VendorBreakdown } from "@/shared/api/types";
import type { ShippingMethod } from "@/shared/constants/statuses";
import { ShippingCardContainer } from "../../containers/shipping/ShippingCardContainer.container";
import { SHIPPING_STEP_STYLES } from "../../styles/shipping/shippingStep.styles";

interface ShippingCardsListProps {
  vendors: [string, CartItem[]][];
  selectedMethods: Record<string, string>;
  pincode: string;
  quoteVendors?: readonly VendorBreakdown[];
  onSelect: (vendorId: string, method: ShippingMethod) => void;
}

export const ShippingCardsList = memo(function ShippingCardsList({
  vendors,
  selectedMethods,
  pincode,
  quoteVendors,
  onSelect,
}: ShippingCardsListProps) {
  const handleSelectVendorMethod = useCallback(
    (vendorId: string, method: ShippingMethod) => {
      onSelect(vendorId, method);
    },
    [onSelect],
  );
  const methodSelectorFor = (vendorId: string) => (method: ShippingMethod) =>
    handleSelectVendorMethod(vendorId, method);

  return (
    <div className={SHIPPING_STEP_STYLES.vendorList}>
      {vendors.map(([vendorId, items]) => (
        <ShippingCardContainer
          key={vendorId}
          vendorId={vendorId}
          vendor={items[0].product.vendor}
          pincode={pincode}
          selected={selectedMethods[vendorId]}
          quotedCharge={quoteVendors?.find(
            (vendor) => vendor.vendorId === vendorId,
          )}
          onSelect={methodSelectorFor(vendorId)}
        />
      ))}
    </div>
  );
});
