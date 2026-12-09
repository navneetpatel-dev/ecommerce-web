"use client";

import type { ChangeEvent } from "react";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { LABELS } from "@/shared/constants/labels";
import type { LocationCaptureStatus } from "../../hooks/address-form-dialog/useCaptureLocation.hook";
import {
  ADDRESS_LIMITS,
  PINCODE_LENGTH,
  type AddressFormValues,
} from "@/shared/schemas/address.schema";
import { AddressLocationStatusNotice } from "./AddressLocationStatusNotice.component";
import { addressFormDialogStyles } from "../../styles/address-form-dialog/addressFormDialog.styles";

interface AddressFormFieldsProps {
  form: AddressFormValues;
  /** Replaces a single field on the draft address state. */
  setField: <K extends keyof AddressFormValues>(
    field: K,
    value: AddressFormValues[K],
  ) => void;
  hasAddresses: boolean;
  isEditing: boolean;
  fieldErrors?: Partial<Record<keyof AddressFormValues, string>>;
  getError?: (field: keyof AddressFormValues) => string | undefined;
  locationStatus?: LocationCaptureStatus;
  onRetryLocation?: () => void;
  pincodeError?: string;
  pincodeHint?: string;
  onRetryPincode?: () => void;
  onFieldInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onDeliveryInstructionsChange: (
    event: ChangeEvent<HTMLTextAreaElement>,
  ) => void;
}

/** Shared field grid for the address create/edit dialog (Rule 2/3 split). */
export function AddressFormFields(props: AddressFormFieldsProps) {
  const {
    form,
    setField,
    hasAddresses,
    isEditing,
    getError,
    locationStatus,
    onRetryLocation,
    pincodeError,
    pincodeHint,
    onRetryPincode,
    onFieldInputChange,
    onDeliveryInstructionsChange,
  } = props;

  const fieldError = (field: keyof AddressFormValues) => getError?.(field);
  const deliveryCounter = { value: form.deliveryInstructions, max: 500 };

  const handleDefaultChange = (checked: boolean) =>
    setField("isDefault", checked);

  return (
    <FormSection
      title={LABELS.addressFormSection}
      hint={LABELS.addressFormSectionHint}
    >
      <FormFieldFrame
        label={LABELS.addressLine1}
        htmlFor="shared-addr-line1"
        required
        className={addressFormDialogStyles.colSpan2}
        error={fieldError("line1")}
      >
        <Input
          id="shared-addr-line1"
          name="line1"
          autoComplete="address-line1"
          value={form.line1}
          onChange={onFieldInputChange}
          placeholder={LABELS.addressLine1Placeholder}
          maxLength={ADDRESS_LIMITS.line1Max}
          required
        />
      </FormFieldFrame>

      {locationStatus && locationStatus !== "success" ? (
        <AddressLocationStatusNotice
          status={locationStatus}
          onRetry={onRetryLocation}
        />
      ) : null}

      <FormFieldFrame
        label={LABELS.addressLine2Optional}
        htmlFor="shared-addr-line2"
        className={addressFormDialogStyles.colSpan2}
        error={fieldError("line2")}
      >
        <Input
          id="shared-addr-line2"
          name="line2"
          autoComplete="address-line2"
          value={form.line2}
          onChange={onFieldInputChange}
          placeholder={LABELS.addressLine2Placeholder}
          maxLength={ADDRESS_LIMITS.line2Max}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.addressCity}
        htmlFor="shared-addr-city"
        required
        error={fieldError("city")}
      >
        <Input
          id="shared-addr-city"
          name="city"
          autoComplete="address-level2"
          value={form.city}
          onChange={onFieldInputChange}
          maxLength={ADDRESS_LIMITS.cityMax}
          required
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.addressState}
        htmlFor="shared-addr-state"
        required
        error={fieldError("state")}
      >
        <Input
          id="shared-addr-state"
          name="state"
          autoComplete="address-level1"
          value={form.state}
          onChange={onFieldInputChange}
          maxLength={ADDRESS_LIMITS.stateMax}
          required
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.addressPincode}
        htmlFor="shared-addr-pincode"
        required
        error={pincodeError ?? fieldError("pincode")}
        hint={pincodeHint}
        footerAction={
          onRetryPincode ? (
            <Button type="button" variant="link" onClick={onRetryPincode}>
              {LABELS.retry}
            </Button>
          ) : undefined
        }
      >
        <Input
          id="shared-addr-pincode"
          name="pincode"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={PINCODE_LENGTH}
          value={form.pincode}
          onChange={onFieldInputChange}
          required
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.addressCountry}
        htmlFor="shared-addr-country"
        error={fieldError("country")}
      >
        <Input
          id="shared-addr-country"
          name="country"
          autoComplete="country-name"
          value={form.country}
          onChange={onFieldInputChange}
          maxLength={ADDRESS_LIMITS.countryMax}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.addressDeliveryInstructionsOptional}
        htmlFor="shared-addr-delivery-instructions"
        className={addressFormDialogStyles.colSpan2}
        error={fieldError("deliveryInstructions")}
        counter={deliveryCounter}
      >
        <Textarea
          id="shared-addr-delivery-instructions"
          value={form.deliveryInstructions}
          onChange={onDeliveryInstructionsChange}
          placeholder={LABELS.addressDeliveryInstructionsPlaceholder}
          rows={2}
          maxLength={ADDRESS_LIMITS.deliveryInstructionsMax}
        />
      </FormFieldFrame>

      {hasAddresses || isEditing ? (
        <CheckboxField
          id="shared-addr-default"
          className={addressFormDialogStyles.colSpan2}
          checked={form.isDefault}
          onCheckedChange={handleDefaultChange}
          label={LABELS.addressSetDefault}
        />
      ) : null}
    </FormSection>
  );
}
