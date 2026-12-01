"use client";
import {
  Controller,
  type ControllerRenderProps,
  type UseFormReturn,
} from "react-hook-form";
import type { ComponentProps } from "react";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import {
  useCouponDateBounds,
  useCouponDateChange,
} from "../../../hooks/coupons/useCouponDateTimePicker.hook";
import type { CouponFormInput } from "../../../schemas/coupons/coupons.schema";
/** Coupon start/end date-time fields, bound to RHF. */
type DateTimeFieldName = "startDate" | "endDate";
type DateTimePickerProps = ComponentProps<typeof DateTimePicker>;

interface ControlledDateTimePickerProps extends Omit<
  DateTimePickerProps,
  "value" | "onChange"
> {
  form: UseFormReturn<CouponFormInput>;
  name: DateTimeFieldName;
}

export function ControlledDateTimePicker({
  form,
  name,
  ...pickerProps
}: ControlledDateTimePickerProps) {
  const resolvedMin = useCouponDateBounds(form, name, pickerProps);

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field }) => (
        <BoundDateTimePicker
          form={form}
          name={name}
          field={field}
          pickerProps={{ ...pickerProps, min: resolvedMin }}
        />
      )}
    />
  );
}

function BoundDateTimePicker({
  form,
  name,
  field,
  pickerProps,
}: {
  form: UseFormReturn<CouponFormInput>;
  name: DateTimeFieldName;
  field: ControllerRenderProps<CouponFormInput, DateTimeFieldName>;
  pickerProps: Omit<DateTimePickerProps, "value" | "onChange">;
}) {
  const handleChange = useCouponDateChange(form, name, field);

  return (
    <DateTimePicker
      {...pickerProps}
      value={field.value}
      onChange={handleChange}
    />
  );
}
