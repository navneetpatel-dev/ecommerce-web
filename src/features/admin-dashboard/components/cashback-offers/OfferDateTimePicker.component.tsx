"use client";
import type { UseFormReturn } from "react-hook-form";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import type { CashbackOfferFormValues } from "../../schemas/cashback-offers/cashbackOfferForm.schema";
import { useOfferDateTimePicker } from "../../hooks/cashback-offers/useOfferDateTimePicker.hook";
export function OfferDateTimePicker({
  form,
  name,
  id,
  error,
}: {
  form: UseFormReturn<CashbackOfferFormValues>;
  name: "startsAt" | "endsAt";
  id: string;
  error?: boolean;
}) {
  const { field, min, handleChange } = useOfferDateTimePicker(form, name);
  return (
    <DateTimePicker
      id={id}
      mode="datetime"
      min={min}
      value={field.value || undefined}
      onChange={handleChange}
      error={error}
    />
  );
}
