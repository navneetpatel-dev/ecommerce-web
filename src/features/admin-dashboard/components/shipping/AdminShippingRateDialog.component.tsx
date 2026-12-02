"use client";

import type { FormEvent } from "react";
import { Truck } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { FormFieldFrame } from "@/shared/components/forms";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormError } from "@/shared/components/forms/FormError.component";
import { LABELS } from "@/shared/constants/labels";
import { shippingRatesLabels } from "@/shared/constants/labels/shippingRates";
import type { ShippingZoneOption } from "../../hooks/shipping/useAdminShippingRatesPage";
import { useAdminVendorsList } from "../../api/analytics/admin.queries";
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
  const { data: vendorsData } = useAdminVendorsList();
  const vendors = vendorsData?.items ?? [];
  const showCurrentVendor =
    vendorId && !vendors.some((vendor) => vendor.id === vendorId);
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

  const handleVendorSelect = (value: string) =>
    onVendorIdChange(value === "all" ? "" : value);

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={Truck}
      eyebrow="Shipping configuration"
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
      <AppDialogSection
        title="Rate & eligibility"
        hint="Define zone, weight bounds, price, and estimated delivery days."
        icon={Truck}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

            <FormFieldFrame
              label={shippingRatesLabels.vendorOptional}
              htmlFor="shipping-rate-dialog-vendor"
            >
              <Select
                value={vendorId || "all"}
                onValueChange={handleVendorSelect}
              >
                <SelectTrigger id="shipping-rate-dialog-vendor">
                  <SelectValue placeholder={shippingRatesLabels.selectVendor} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {shippingRatesLabels.allVendorsDefault}
                  </SelectItem>
                  {showCurrentVendor && (
                    <SelectItem value={vendorId}>
                      {currentVendorName || vendorId}
                    </SelectItem>
                  )}
                  {vendors.map((vendor) => (
                    <SelectItem key={vendor.id} value={vendor.id}>
                      {vendor.businessName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormFieldFrame>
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
      </AppDialogSection>
    </AppDialog>
  );
}
