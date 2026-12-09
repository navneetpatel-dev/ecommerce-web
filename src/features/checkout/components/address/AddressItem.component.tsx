import { memo, useId } from "react";
import { Pencil } from "lucide-react";
import type { Address } from "@/shared/api/types";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatAddressRecipient } from "@/shared/utils/formatting/addressRecipient";
import { ADDRESS_STEP_STYLES } from "../../styles/address/addressStep.styles";

interface AddressItemProps {
  address: Address;
  isSelected: boolean;
  deliveryError?: string;
  onSelect: (id: string) => void;
  onEdit: (address: Address) => void;
}

export const AddressItem = memo(function AddressItem({
  address,
  isSelected,
  deliveryError,
  onSelect,
  onEdit,
}: AddressItemProps) {
  const errorId = useId();
  const hasDeliveryError = Boolean(deliveryError);
  const handleClick = () => onSelect(address.id);
  const handleEdit = () => onEdit(address);
  const recipient = formatAddressRecipient(address);

  return (
    <li
      className={ADDRESS_STEP_STYLES.addressCard(isSelected, hasDeliveryError)}
    >
      <Button
        type="button"
        variant="ghost"
        aria-pressed={isSelected}
        aria-describedby={deliveryError ? errorId : undefined}
        onClick={handleClick}
        className={ADDRESS_STEP_STYLES.addressButton(hasDeliveryError)}
      >
        <div className={ADDRESS_STEP_STYLES.addressContent}>
          <div className={ADDRESS_STEP_STYLES.addressDetails}>
            {recipient ? (
              <p className={ADDRESS_STEP_STYLES.addressRecipient}>
                {recipient}
              </p>
            ) : null}
            <p className={ADDRESS_STEP_STYLES.addressLine1}>
              {address.line1}
              {address.line2 ? `, ${address.line2}` : ""}
            </p>
            <p className={ADDRESS_STEP_STYLES.addressLine2}>
              {address.city}, {address.state} {address.pincode}
            </p>
            <p className={ADDRESS_STEP_STYLES.addressCountry}>
              {address.country}
            </p>
          </div>
          <span
            className={ADDRESS_STEP_STYLES.indicatorRing(
              isSelected,
              hasDeliveryError,
            )}
            aria-hidden
          >
            {isSelected && (
              <span className={ADDRESS_STEP_STYLES.indicatorDot} />
            )}
          </span>
        </div>
        {address.isDefault && (
          <span className={ADDRESS_STEP_STYLES.defaultBadge}>
            {LABELS.addressDefault}
          </span>
        )}
      </Button>
      {deliveryError && (
        <p
          id={errorId}
          role="alert"
          className={ADDRESS_STEP_STYLES.deliveryError}
        >
          {deliveryError}
        </p>
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={ADDRESS_STEP_STYLES.editAddressButton}
        aria-label={formatLabel(LABELS.editNamedAddress, {
          address: address.line1,
        })}
        onClick={handleEdit}
      >
        <Pencil aria-hidden />
      </Button>
    </li>
  );
});
