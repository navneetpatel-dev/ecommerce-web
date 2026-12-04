"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import { vendorDashboardWidgetsLabels } from "@/shared/constants/labels/vendorDashboardWidgets";
import { PAYMENT_METHOD } from "@/shared/constants/statuses/orderStatuses";
import { CategoryPickerSelect } from "@/features/products";
import type { VendorAnalyticsSortBy } from "@/shared/api/types";
import {
  AnalyticsFilters,
  type AnalyticsFiltersProps,
} from "@/shared/components/analytics/AnalyticsFilters.component";
import { useVendorAnalyticsFilterBar } from "../../hooks/analytics/useVendorAnalyticsFilterBar.hook";

const ALL_VALUE = "__all__";

const PAYMENT_OPTIONS = [
  PAYMENT_METHOD.RAZORPAY,
  PAYMENT_METHOD.COD,
  "WALLET",
] as const;

function PaymentOptions() {
  return PAYMENT_OPTIONS.map((method) => (
    <SelectItem key={method} value={method}>
      {method}
    </SelectItem>
  ));
}

interface VendorAnalyticsFilterBarProps extends AnalyticsFiltersProps {
  activeFilterCount: number;
  onReset: () => void;
  categoryId: string;
  paymentMethod: string;
  sortBy: VendorAnalyticsSortBy;
  onCategoryChange: (value: string) => void;
  onPaymentMethodChange: (value: string) => void;
  onSortByChange: (value: VendorAnalyticsSortBy) => void;
}

export function VendorAnalyticsFilterBar({
  categoryId,
  paymentMethod,
  sortBy,
  onCategoryChange,
  onPaymentMethodChange,
  onSortByChange,
  onReset,
  activeFilterCount,
  ...filters
}: VendorAnalyticsFilterBarProps) {
  const {
    selectedCategory,
    handleCategorySelect,
    handleCategoryClear,
    handleReset,
  } = useVendorAnalyticsFilterBar({ categoryId, onCategoryChange, onReset });

  const changePayment = (value: string) =>
    onPaymentMethodChange(value === ALL_VALUE ? "" : value);
  const changeSort = (value: string) =>
    onSortByChange(value === "units" ? "units" : "revenue");

  const fields = (
    <>
      <FormFieldFrame label={LABELS.analyticsFiltersCategory}>
        <CategoryPickerSelect
          value={categoryId}
          selected={selectedCategory}
          onSelect={handleCategorySelect}
          onClear={handleCategoryClear}
          noneLabel={LABELS.analyticsFiltersAllCategories}
        />
      </FormFieldFrame>

      <FormFieldFrame label={LABELS.analyticsFiltersPaymentMethod}>
        <Select
          value={paymentMethod || ALL_VALUE}
          onValueChange={changePayment}
        >
          <SelectTrigger>
            <SelectValue placeholder={LABELS.analyticsFiltersAllPayments} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>
              {LABELS.analyticsFiltersAllPayments}
            </SelectItem>
            <PaymentOptions />
          </SelectContent>
        </Select>
      </FormFieldFrame>

      <FormFieldFrame
        label={vendorDashboardWidgetsLabels.vendorAnalyticsSortBy}
      >
        <Select value={sortBy} onValueChange={changeSort}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="revenue">
              {vendorDashboardWidgetsLabels.vendorAnalyticsSortRevenue}
            </SelectItem>
            <SelectItem value="units">
              {vendorDashboardWidgetsLabels.vendorAnalyticsSortUnits}
            </SelectItem>
          </SelectContent>
        </Select>
      </FormFieldFrame>
    </>
  );

  return (
    <AnalyticsFilters
      {...filters}
      id="vendor-analytics"
      variant="vendor"
      fields={fields}
      toolbar={{ activeFilterCount, onClear: handleReset }}
    />
  );
}
