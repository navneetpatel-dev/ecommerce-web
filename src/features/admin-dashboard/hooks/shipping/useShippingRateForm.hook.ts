import { useCallback, useState, type FormEvent } from "react";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import {
  adminShippingApi,
  type CreateShippingRateBody,
} from "@/features/admin-dashboard/api/shipping/shipping.api";
import type { AdminShippingRateRecord } from "../../types/shipping/shippingRateRecord.types";

export function useShippingRateForm(
  onSaved: () => void,
  rate?: AdminShippingRateRecord,
) {
  const [zoneId, setZoneId] = useState(rate?.zoneId ?? "");
  const [method, setMethod] = useState<"STANDARD" | "EXPRESS">(
    rate?.method === "EXPRESS" ? "EXPRESS" : "STANDARD",
  );
  const [minWeightGrams, setMinWeightGrams] = useState(
    String(rate?.minWeightGrams ?? 0),
  );
  const [maxWeightGrams, setMaxWeightGrams] = useState(
    String(rate?.maxWeightGrams ?? ""),
  );
  const [price, setPrice] = useState(String(rate?.price ?? ""));
  const [estimatedDays, setEstimatedDays] = useState(
    String(rate?.estimatedDays ?? ""),
  );
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(
    String(rate?.freeShippingThreshold ?? ""),
  );
  const [vendorId, setVendorId] = useState(rate?.vendorId ?? "");
  const [createError, setCreateError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (
        submitting ||
        !zoneId ||
        !maxWeightGrams.trim() ||
        !price.trim() ||
        !estimatedDays.trim()
      ) {
        return;
      }
      setCreateError(null);
      setSubmitting(true);
      const body: CreateShippingRateBody = {
        zoneId,
        method,
        maxWeightGrams: Number(maxWeightGrams),
        price: Number(price),
        estimatedDays: Number(estimatedDays),
      };
      if (minWeightGrams.trim()) body.minWeightGrams = Number(minWeightGrams);
      if (freeShippingThreshold.trim()) {
        body.freeShippingThreshold = Number(freeShippingThreshold);
      }
      if (vendorId.trim()) body.vendorId = vendorId.trim();

      try {
        if (rate?.id != null) {
          await adminShippingApi.updateRate(String(rate.id), {
            ...body,
            minWeightGrams: body.minWeightGrams ?? 0,
            freeShippingThreshold: body.freeShippingThreshold ?? null,
            vendorId: body.vendorId ?? null,
          });
        } else {
          await adminShippingApi.createRate(body);
          setMaxWeightGrams("");
          setPrice("");
          setEstimatedDays("");
          setFreeShippingThreshold("");
          setVendorId("");
          setMinWeightGrams("0");
        }
        onSaved();
      } catch (err) {
        setCreateError(
          getApiErrorMessage(
            err,
            rate
              ? shippingRatesLabels.couldNotUpdateShippingRate
              : shippingRatesLabels.couldNotCreateShippingRate,
          ),
        );
      } finally {
        setSubmitting(false);
      }
    },
    [
      zoneId,
      method,
      minWeightGrams,
      maxWeightGrams,
      price,
      estimatedDays,
      freeShippingThreshold,
      vendorId,
      onSaved,
      rate,
      submitting,
    ],
  );

  return {
    zoneId,
    method,
    minWeightGrams,
    maxWeightGrams,
    price,
    estimatedDays,
    freeShippingThreshold,
    vendorId,
    createError,
    submitting,
    onZoneIdChange: setZoneId,
    onMethodChange: setMethod,
    onMinWeightGramsChange: setMinWeightGrams,
    onMaxWeightGramsChange: setMaxWeightGrams,
    onPriceChange: setPrice,
    onEstimatedDaysChange: setEstimatedDays,
    onFreeShippingThresholdChange: setFreeShippingThreshold,
    onVendorIdChange: setVendorId,
    onSubmit,
  };
}
