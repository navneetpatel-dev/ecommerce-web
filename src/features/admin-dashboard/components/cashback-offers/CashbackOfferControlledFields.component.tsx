"use client";

import {
  Controller,
  useWatch,
  type ControllerRenderProps,
  type UseFormReturn,
} from "react-hook-form";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import {
  NumberInput,
  type NumberInputProps,
} from "@/shared/components/forms/NumberInput.component";
import { Switch } from "@/shared/components/ui/switch";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { adminCashbackOffersStyles as styles } from "../../styles/cashback-offers/adminCashbackOffers.styles";
import { CashbackCategoryMultiSelect } from "./CashbackCategoryMultiSelect.component";
import type { CashbackOfferFormValues } from "../../schemas/cashback-offers/cashbackOfferForm.schema";

type Form = UseFormReturn<CashbackOfferFormValues>;
type NumberName = "percent" | "maxCashback" | "minOrderValue";

interface OfferNumberProps extends Omit<
  NumberInputProps,
  "value" | "onChange" | "onBlur" | "form"
> {
  form: Form;
  name: NumberName;
}

/** RHF-bound number field; empty stays undefined (e.g. no cap). */
export function OfferNumberInput({
  form,
  name,
  ...inputProps
}: OfferNumberProps) {
  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field }) => (
        <BoundNumber field={field} inputProps={inputProps} />
      )}
    />
  );
}

function BoundNumber({
  field,
  inputProps,
}: {
  field: ControllerRenderProps<CashbackOfferFormValues, NumberName>;
  inputProps: Omit<NumberInputProps, "value" | "onChange" | "onBlur">;
}) {
  return (
    <NumberInput
      {...inputProps}
      value={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
    />
  );
}

export { OfferDateTimePicker } from "./OfferDateTimePicker.component";

export function OfferCategoriesField({
  form,
  error,
}: {
  form: Form;
  error?: boolean;
}) {
  return (
    <Controller
      name="categoryIds"
      control={form.control}
      render={({ field }) => (
        <CashbackCategoryMultiSelect
          value={field.value}
          onChange={field.onChange}
          error={error}
        />
      )}
    />
  );
}

export function OfferActiveSwitch({ form, id }: { form: Form; id: string }) {
  return (
    <Controller
      name="isActive"
      control={form.control}
      render={({ field }) => (
        <Switch
          id={id}
          checked={field.value}
          onCheckedChange={field.onChange}
        />
      )}
    />
  );
}

export function OfferPaymentMethodsField({ form }: { form: Form }) {
  const paymentMethods = useWatch({
    control: form.control,
    name: "paymentMethods",
  });

  return (
    <div className={styles.paymentMethods}>
      {paymentMethods.length === 0 ? (
        <p className={styles.scopeNote} role="status">
          {LABELS.cashbackOfferAllPayments}
        </p>
      ) : null}
      <div
        className={styles.checkboxRow}
        role="group"
        aria-label={LABELS.cashbackOfferPaymentMethods}
      >
        <OfferPaymentMethodField
          form={form}
          method="RAZORPAY"
          label={LABELS.cashbackOfferPayOnline}
        />
        <OfferPaymentMethodField
          form={form}
          method="COD"
          label={LABELS.cashbackOfferPayCod}
        />
      </div>
    </div>
  );
}

function OfferPaymentMethodField({
  form,
  method,
  label,
}: {
  form: Form;
  method: CashbackOfferFormValues["paymentMethods"][number];
  label: string;
}) {
  return (
    <Controller
      name="paymentMethods"
      control={form.control}
      render={({ field }) => (
        <BoundPaymentMethod field={field} method={method} label={label} />
      )}
    />
  );
}

function BoundPaymentMethod({
  field,
  method,
  label,
}: {
  field: ControllerRenderProps<CashbackOfferFormValues, "paymentMethods">;
  method: CashbackOfferFormValues["paymentMethods"][number];
  label: string;
}) {
  const handleChange = (checked: boolean) =>
    field.onChange(
      checked
        ? [...field.value.filter((value) => value !== method), method]
        : field.value.filter((value) => value !== method),
    );
  const checked = field.value.includes(method);
  const className = cn(
    styles.paymentOption,
    checked && styles.paymentOptionSelected,
  );

  return (
    <CheckboxField
      id={`cashback-offer-pay-${method}`}
      checked={checked}
      className={className}
      onCheckedChange={handleChange}
      label={label}
    />
  );
}
