"use client";

import type { ChangeEvent } from "react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";

const copy = adminCustomerControlsLabels.addresses;

export type AddressFormField =
  | "line1"
  | "line2"
  | "city"
  | "state"
  | "pincode"
  | "recipientName"
  | "recipientPhone";

export interface CustomerAddressFieldsProps {
  idPrefix: string;
  values: Record<AddressFormField, string>;
  errors?: Partial<Record<AddressFormField, string>>;
  requiredFields?: boolean;
  onChange: (
    field: AddressFormField,
  ) => (event: ChangeEvent<HTMLInputElement>) => void;
}

/** Shared address fields used by both Add and Edit customer address modals. */
export function CustomerAddressFields({
  idPrefix,
  values,
  errors,
  requiredFields = false,
  onChange,
}: CustomerAddressFieldsProps) {
  return (
    <div className={styles.form}>
      <FormFieldFrame
        label={copy.line1}
        htmlFor={`${idPrefix}-l1`}
        required={requiredFields}
        error={errors?.line1}
        counter={{ value: values.line1, max: 255 }}
      >
        <Input
          id={`${idPrefix}-l1`}
          value={values.line1}
          onChange={onChange("line1")}
          maxLength={255}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={copy.line2}
        htmlFor={`${idPrefix}-l2`}
        error={errors?.line2}
        counter={{ value: values.line2, max: 255 }}
      >
        <Input
          id={`${idPrefix}-l2`}
          value={values.line2}
          onChange={onChange("line2")}
          maxLength={255}
        />
      </FormFieldFrame>
      <div className={styles.formRow}>
        <FormFieldFrame
          label={copy.city}
          htmlFor={`${idPrefix}-city`}
          required={requiredFields}
          error={errors?.city}
          counter={{ value: values.city, max: 100 }}
        >
          <Input
            id={`${idPrefix}-city`}
            value={values.city}
            onChange={onChange("city")}
            maxLength={100}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label={copy.state}
          htmlFor={`${idPrefix}-state`}
          required={requiredFields}
          error={errors?.state}
          counter={{ value: values.state, max: 100 }}
        >
          <Input
            id={`${idPrefix}-state`}
            value={values.state}
            onChange={onChange("state")}
            maxLength={100}
          />
        </FormFieldFrame>
      </div>
      <div className={styles.formRow}>
        <FormFieldFrame
          label={copy.pincode}
          htmlFor={`${idPrefix}-pin`}
          required={requiredFields}
          error={errors?.pincode}
          counter={{ value: values.pincode, max: 6 }}
        >
          <Input
            id={`${idPrefix}-pin`}
            inputMode="numeric"
            value={values.pincode}
            onChange={onChange("pincode")}
            maxLength={6}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label={copy.recipient}
          htmlFor={`${idPrefix}-rec`}
          error={errors?.recipientName}
          counter={{ value: values.recipientName, max: 100 }}
        >
          <Input
            id={`${idPrefix}-rec`}
            value={values.recipientName}
            onChange={onChange("recipientName")}
            maxLength={100}
          />
        </FormFieldFrame>
      </div>
      <FormFieldFrame
        label={copy.recipientPhone}
        htmlFor={`${idPrefix}-phone`}
        error={errors?.recipientPhone}
        counter={{ value: values.recipientPhone, max: 20 }}
      >
        <Input
          id={`${idPrefix}-phone`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.recipientPhone}
          onChange={onChange("recipientPhone")}
          maxLength={20}
        />
      </FormFieldFrame>
    </div>
  );
}
