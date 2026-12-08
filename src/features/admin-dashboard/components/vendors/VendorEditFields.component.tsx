"use client";

import type { ChangeEvent } from "react";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { LABELS } from "@/shared/constants/labels";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import { CURRENCY_SYMBOL } from "@/shared/utils/formatting/orderFormat";
import type { VendorEditForm } from "../../hooks/vendors/useVendorEditDetails.hook";

interface VendorEditFieldsProps {
  form: VendorEditForm;
  patchForm: (patch: Partial<VendorEditForm>) => void;
}

export function VendorEditFields({ form, patchForm }: VendorEditFieldsProps) {
  const handleBusinessNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    patchForm({ businessName: event.target.value });
  };

  const handleCommissionRateChange = (value: number | undefined) => {
    patchForm({ commissionRate: value });
  };

  const handleReturnShippingFeeChange = (value: number | undefined) => {
    patchForm({ returnShippingFee: value });
  };

  const handleCodEnabledChange = (checked: boolean) => {
    patchForm({ codEnabled: checked });
  };

  const handleDescriptionChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    patchForm({ description: event.target.value });
  };

  return (
    <>
      <FormFieldFrame
        label={LABELS.businessName}
        htmlFor="vendor-business-name"
        counter={{ value: form.businessName, max: 255 }}
        error={
          !form.businessName.trim() ? "Business name is required" : undefined
        }
      >
        <Input
          id="vendor-business-name"
          value={form.businessName}
          onChange={handleBusinessNameChange}
          maxLength={255}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={LABELS.commissionRate}
        htmlFor="vendor-commission-rate"
        hint={adminEntityDetailLabels.vendorCommissionRateHint}
      >
        <NumberInput
          id="vendor-commission-rate"
          value={form.commissionRate}
          min={0}
          max={100}
          step={1}
          suffix="%"
          onChange={handleCommissionRateChange}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={LABELS.returnShippingFee}
        htmlFor="vendor-return-shipping-fee"
        hint={LABELS.returnShippingFeeHint}
      >
        <NumberInput
          id="vendor-return-shipping-fee"
          value={form.returnShippingFee}
          min={0}
          step={10}
          prefix={CURRENCY_SYMBOL}
          onChange={handleReturnShippingFeeChange}
        />
      </FormFieldFrame>
      <FormFieldFrame htmlFor="vendor-cod-enabled">
        <CheckboxField
          id="vendor-cod-enabled"
          checked={form.codEnabled}
          onCheckedChange={handleCodEnabledChange}
          label={LABELS.vendorCodEnabled}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={LABELS.description}
        htmlFor="vendor-description"
        counter={{ value: form.description, max: 2000 }}
      >
        <Textarea
          id="vendor-description"
          rows={4}
          value={form.description}
          onChange={handleDescriptionChange}
          maxLength={2000}
        />
      </FormFieldFrame>
    </>
  );
}
