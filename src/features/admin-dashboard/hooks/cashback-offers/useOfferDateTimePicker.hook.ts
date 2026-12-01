"use client";
import { useController, useWatch, type UseFormReturn } from "react-hook-form";
import { parseValue } from "@/shared/utils/date-time-picker/utils";
import { istStartOfDay } from "@/shared/utils/formatting/istDate";
import type { CashbackOfferFormValues } from "../../schemas/cashback-offers/cashbackOfferForm.schema";
export function useOfferDateTimePicker(
  form: UseFormReturn<CashbackOfferFormValues>,
  name: "startsAt" | "endsAt",
) {
  const { field } = useController({ name, control: form.control });
  const startsAt = useWatch({
    control: form.control,
    name: "startsAt",
    disabled: name === "startsAt",
  });
  const start = parseValue(startsAt);
  const min =
    name === "startsAt"
      ? istStartOfDay().toISOString()
      : start
        ? new Date(start.getTime() + 1).toISOString()
        : undefined;

  const handleChange = (iso: string) => {
    field.onChange(iso);
    field.onBlur();
    if (name === "startsAt" && form.getValues("endsAt")) {
      void form.trigger("endsAt");
    }
  };
  return { field, min, handleChange };
}
