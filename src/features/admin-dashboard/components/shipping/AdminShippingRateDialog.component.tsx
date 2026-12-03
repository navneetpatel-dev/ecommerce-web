"use client";

import type { FormEvent } from "react";
import { Truck } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AdminVendorFilterSelect } from "../vendors/AdminVendorFilterSelect.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";
import { FormError } from "@/shared/components/forms/FormError.component";
import { LABELS } from "@/shared/constants/labels";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import type { ShippingZoneOption } from "../../hooks/shipping/useAdminShippingRatesPage";
import { ShippingRateNumberField } from "./ShippingRateNumberField.component";
import { ShippingRateScopeFields } from "./ShippingRateScopeFields.component";

export interface AdminShippingRateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  zoneId: string;
  method: "STANDARD" | "EXPRESS";
  minWeightGrams: string;
  maxWeightGrams: string;
  price: string;
  estimatedDays: string;
  freeShippingThreshold: string;
  vendorId: string;
  zones: ShippingZoneOption[];
  createError?: string | null;
  editing?: boolean;
  submitting?: boolean;
  currentVendorName?: string;
  onZoneIdChange: (value: string) => void;
  onMethodChange: (value: "STANDARD" | "EXPRESS") => void;
  onMinWeightGramsChange: (value: string) => void;
  onMaxWeightGramsChange: (value: string) => void;
  onPriceChange: (value: string) => void;
  onEstimatedDaysChange: (value: string) => void;
  onFreeShippingThresholdChange: (value: string) => void;
  onVendorIdChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
}

export function AdminShippingRateDialog({
  open,
  onOpenChange,
  zoneId,
  method,
  minWeightGrams,
  maxWeightGrams,
  price,
  estimatedDays,
  freeShippingThreshold,
  vendorId,
  zones,
  createError = null,
  editing = false,
  submitting = false,
  currentVendorName,
  onZoneIdChange,
  onMethodChange,
  onMinWeightGramsChange,
  onMaxWeightGramsChange,
  onPriceChange,
  onEstimatedDaysChange,
  onFreeShippingThresholdChange,
  onVendorIdChange,
  onSubmit,
}: AdminShippingRateDialogProps) {
  const title = editing
    ? shippingRatesLabels.editShippingRate
    : shippingRatesLabels.addShippingRate;

  const canCreate = Boolean(
    zoneId && maxWeightGrams.trim() && price.trim() && estimatedDays.trim(),
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canCreate) return;
    onSubmit(event);
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={Truck}
      title={title}
      description="Configure delivery charges, weight limits, transit speed, and free shipping rules."
      size="lg"
      onSubmit={handleSubmit}
      submitLabel={editing ? LABELS.save : title}
      submitting={submitting}
      submitDisabled={!canCreate}
      disabledReason={
        !canCreate ? "Select a zone and enter required rate details." : null
      }
    >
      <div className={styles.filterPanelStack}>
        <div className={styles.filterGridTwo}>
          <ShippingRateScopeFields
            zoneId={zoneId}
            method={method}
            zones={zones}
            onZoneIdChange={onZoneIdChange}
            onMethodChange={onMethodChange}
          />

          <ShippingRateNumberField
            label={shippingRatesLabels.minWeightGrams}
            htmlFor="shipping-rate-dialog-min-weight"
            value={minWeightGrams}
            onChange={onMinWeightGramsChange}
          />

          <ShippingRateNumberField
            label={shippingRatesLabels.maxWeightGrams}
            htmlFor="shipping-rate-dialog-max-weight"
            value={maxWeightGrams}
            onChange={onMaxWeightGramsChange}
          />

          <ShippingRateNumberField
            label={LABELS.price}
            htmlFor="shipping-rate-dialog-price"
            value={price}
            onChange={onPriceChange}
          />

          <ShippingRateNumberField
            label={shippingRatesLabels.estimatedDays}
            htmlFor="shipping-rate-dialog-estimated-days"
            value={estimatedDays}
            onChange={onEstimatedDaysChange}
          />

          <ShippingRateNumberField
            label={shippingRatesLabels.freeShippingThresholdOptional}
            htmlFor="shipping-rate-dialog-free-threshold"
            value={freeShippingThreshold}
            onChange={onFreeShippingThresholdChange}
          />

          <AdminVendorFilterSelect
            label={shippingRatesLabels.vendorOptional}
            placeholder={shippingRatesLabels.allVendorsDefault}
            value={vendorId}
            currentLabel={currentVendorName}
            onChange={onVendorIdChange}
          />
        </div>

        <FormError
          error={createError}
          fallback={
            editing
              ? shippingRatesLabels.couldNotUpdateShippingRate
              : shippingRatesLabels.couldNotCreateShippingRate
          }
        />
      </div>
    </AppDialog>
  );
}
