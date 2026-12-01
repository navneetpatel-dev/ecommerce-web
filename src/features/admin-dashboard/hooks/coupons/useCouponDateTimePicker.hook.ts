"use client";
import {
  useWatch,
  type UseFormReturn,
  type ControllerRenderProps,
} from "react-hook-form";
import type { ComponentProps } from "react";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import { parseValue } from "@/shared/utils/date-time-picker/utils";
import { istStartOfDay } from "@/shared/utils/formatting/istDate";
import type { CouponFormInput } from "../../schemas/coupons/coupons.schema";
type DateTimeFieldName = "startDate" | "endDate";
export function useCouponDateBounds(
  form: UseFormReturn<CouponFormInput>,
  name: DateTimeFieldName,
  pickerProps: Omit<
    ComponentProps<typeof DateTimePicker>,
    "value" | "onChange"
  >,
) {
  const startDate = useWatch({
    control: form.control,
    name: "startDate",
    disabled: name === "startDate",
  });
  const start = parseValue(startDate);
  const resolvedMin =
    pickerProps.min ??
    (name === "startDate"
      ? istStartOfDay().toISOString()
      : start
        ? new Date(start.getTime() + 1).toISOString()
        : istStartOfDay().toISOString());

  return resolvedMin;
}
export function useCouponDateChange(
  form: UseFormReturn<CouponFormInput>,
  name: DateTimeFieldName,
  field: ControllerRenderProps<CouponFormInput, DateTimeFieldName>,
) {
  const handleChange = (iso: string) => {
    field.onChange(iso);
    field.onBlur();
    if (name === "startDate" && form.getValues("endDate")) {
      void form.trigger("endDate");
    }
  };

  return handleChange;
}
