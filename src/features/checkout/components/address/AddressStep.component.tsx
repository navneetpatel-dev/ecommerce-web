"use client";

import { Plus } from "lucide-react";
import type { Address, AddressInput } from "@/shared/api/types";
import { Button } from "@/shared/components/ui/button";
import { AddressFormDialog } from "@/shared/components/AddressFormDialog.component";
import { DeliveryServiceabilityNotice } from "@/shared/components/delivery/DeliveryServiceabilityNotice.component";
import {
  isDeliveryAreaBlocked,
  UNKNOWN_DELIVERY_AREA,
  type DeliveryAreaSummary,
} from "@/shared/utils/delivery/deliveryArea";
import { PATHS } from "@/shared/constants/paths/paths";
import { CheckoutStepActions } from "../page-view/CheckoutStepActions.component";
import { LABELS } from "@/shared/constants/labels";
import { useAddressStep } from "../../hooks/address/useAddressStep.hook";
import { AddressEmptyState } from "./AddressEmptyState.component";
import { AddressList } from "./AddressList.component";
import { AddressSearchField } from "./AddressSearchField.component";
import { ADDRESS_STEP_STYLES } from "../../styles/address/addressStep.styles";

interface AddressStepProps {
  addresses?: Address[];
  selectedId: string | null;
  isSaving?: boolean;
  /** The delivery area the chosen address implies — warns, and blocks Continue on a "no". */
  deliveryArea?: DeliveryAreaSummary;
  onSelect: (id: string) => void;
  onContinue: () => void;
  onCreateAddress: (body: AddressInput) => Promise<void>;
  onUpdateAddress: (id: string, body: AddressInput) => Promise<void>;
}

export function AddressStep({
  addresses,
  selectedId,
  isSaving,
  deliveryArea,
  onSelect,
  onContinue,
  onCreateAddress,
  onUpdateAddress,
}: AddressStepProps) {
  const {
    showDialog,
    editingAddress,
    handleDialogChange,
    openDialog,
    editAddress,
    saveAddress,
    hasAddresses,
    addressCountText,
    emptyHintMessage,
    handleSelect,
    showSearch,
    searchTerm,
    visibleAddresses,
    handleSearchChange,
    canContinue,
  } = useAddressStep({
    addresses,
    selectedId,
    onSelect,
    onCreateAddress,
    onUpdateAddress,
  });

  const selectedAddress = addresses?.find(
    (address) => address.id === selectedId,
  );
  const area =
    deliveryArea?.pincode &&
    deliveryArea.pincode === selectedAddress?.pincode.trim()
      ? deliveryArea
      : UNKNOWN_DELIVERY_AREA;
  const isAreaBlocked = isDeliveryAreaBlocked(area);
  const deliveryError = isAreaBlocked
    ? area.status.invalidPincode
      ? LABELS.deliveryPincodeNotFound
      : LABELS.deliveryAddressNotDeliverable
    : undefined;
  const canProceed = canContinue && !isAreaBlocked;
  const continueHint = isAreaBlocked
    ? LABELS.deliveryAreaChooseAnotherAddress
    : emptyHintMessage;

  return (
    <div className={ADDRESS_STEP_STYLES.root}>
      {hasAddresses && (
        <div className={ADDRESS_STEP_STYLES.headerRow}>
          <p className={ADDRESS_STEP_STYLES.countText}>{addressCountText}</p>
          <Button
            type="button"
            variant="outline"
            onClick={openDialog}
            className={ADDRESS_STEP_STYLES.addAddressBtn}
          >
            <Plus size={16} />
            {LABELS.addAddress}
          </Button>
        </div>
      )}

      {!hasAddresses && !showDialog && (
        <AddressEmptyState onAddClick={openDialog} />
      )}

      <AddressFormDialog
        open={showDialog}
        onOpenChange={handleDialogChange}
        address={editingAddress}
        hasAddresses={hasAddresses}
        isPending={isSaving}
        onSubmit={saveAddress}
      />

      {showSearch ? (
        <AddressSearchField
          value={searchTerm}
          resultCount={visibleAddresses.length}
          onChange={handleSearchChange}
        />
      ) : null}

      {hasAddresses && (
        <AddressList
          addresses={visibleAddresses}
          selectedId={selectedId}
          deliveryError={deliveryError}
          onSelect={handleSelect}
          onEdit={editAddress}
        />
      )}

      {!deliveryError && (
        <DeliveryServiceabilityNotice
          pincode={area.pincode}
          status={area.status}
          isChecking={area.isChecking}
        />
      )}

      <CheckoutStepActions
        back={{ label: LABELS.backToCart, href: PATHS.cart }}
        label={LABELS.continueToShipping}
        onContinue={onContinue}
        disabled={!canProceed}
        disabledHint={continueHint}
      />
    </div>
  );
}
