"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import type { WorkspaceFilterDrawerState } from "@/shared/components/filters/WorkspaceFilterControls.component";
import { LABELS } from "@/shared/constants/labels";
import {
  ORDER_STATUS,
  PAYMENT_METHOD,
} from "@/shared/constants/statuses/orderStatuses";
import { vendorDashboardWidgetsLabels as vendorLabels } from "@/shared/constants/labels/vendorDashboardWidgets";
import type { AnalyticsPortal } from "@/shared/api/types";
import { CategoryPickerSelect } from "@/features/products";
import {
  AnalyticsFilters,
  type AnalyticsFiltersProps,
} from "@/shared/components/analytics/AnalyticsFilters.component";
import { AdminVendorFilterSelect } from "../vendors/AdminVendorFilterSelect.component";
import {
  ALL_ANALYTICS_FILTER_VALUES,
  useAdminAnalyticsFilterBar,
} from "../../hooks/analytics/useAdminAnalyticsFilterBar.hook";
const PAYMENT_OPTIONS = [
  PAYMENT_METHOD.RAZORPAY,
  PAYMENT_METHOD.COD,
  "WALLET",
] as const;

const ORDER_STATUS_LIST = Object.values(ORDER_STATUS);

function OrderStatusOptions() {
  return ORDER_STATUS_LIST.map((status) => (
    <SelectItem key={status} value={status}>
      {status}
    </SelectItem>
  ));
}

function PaymentOptions() {
  return PAYMENT_OPTIONS.map((method) => (
    <SelectItem key={method} value={method}>
      {method}
    </SelectItem>
  ));
}

interface AdminAnalyticsFilterBarProps extends AnalyticsFiltersProps {
  portal: AnalyticsPortal;
  drawer: WorkspaceFilterDrawerState;
  sortBy: string;
  onSortChange: (value: string) => void;
  vendorId: string;
  categoryId: string;
  orderStatus: string;
  paymentMethod: string;
  onVendorChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onOrderStatusChange: (value: string) => void;
  onPaymentMethodChange: (value: string) => void;
}

export function AdminAnalyticsFilterBar({
  portal,
  drawer,
  sortBy,
  onSortChange,
  vendorId,
  categoryId,
  orderStatus,
  paymentMethod,
  onVendorChange,
  onCategoryChange,
  onOrderStatusChange,
  onPaymentMethodChange,
  ...filters
}: AdminAnalyticsFilterBarProps) {
  const {
    selectedCategory,
    handleCategorySelect,
    handleCategoryClear,
    handleOrderStatusChange,
    handlePaymentMethodChange,
  } = useAdminAnalyticsFilterBar({
    categoryId,
    onCategoryChange,
    onOrderStatusChange,
    onPaymentMethodChange,
  });

  const fields = (
    <>
      {portal === "platform" && (
        <AdminVendorFilterSelect value={vendorId} onChange={onVendorChange} />
      )}

      <FormFieldFrame label={LABELS.analyticsFiltersCategory}>
        <CategoryPickerSelect
          value={categoryId}
          selected={selectedCategory}
          onSelect={handleCategorySelect}
          onClear={handleCategoryClear}
          noneLabel={LABELS.analyticsFiltersAllCategories}
        />
      </FormFieldFrame>

      <FormFieldFrame label={LABELS.analyticsFiltersOrderStatus}>
        <Select
          value={orderStatus || ALL_ANALYTICS_FILTER_VALUES}
          onValueChange={handleOrderStatusChange}
        >
          <SelectTrigger>
            <SelectValue placeholder={LABELS.analyticsFiltersAllStatuses} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_ANALYTICS_FILTER_VALUES}>
              {LABELS.analyticsFiltersAllStatuses}
            </SelectItem>
            <OrderStatusOptions />
          </SelectContent>
        </Select>
      </FormFieldFrame>

      <FormFieldFrame label={LABELS.analyticsFiltersPaymentMethod}>
        <Select
          value={paymentMethod || ALL_ANALYTICS_FILTER_VALUES}
          onValueChange={handlePaymentMethodChange}
        >
          <SelectTrigger>
            <SelectValue placeholder={LABELS.analyticsFiltersAllPayments} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_ANALYTICS_FILTER_VALUES}>
              {LABELS.analyticsFiltersAllPayments}
            </SelectItem>
            <PaymentOptions />
          </SelectContent>
        </Select>
      </FormFieldFrame>
      <FormFieldFrame label={vendorLabels.vendorAnalyticsSortBy}>
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="revenue">
              {vendorLabels.vendorAnalyticsSortRevenue}
            </SelectItem>
            <SelectItem value="units">
              {vendorLabels.vendorAnalyticsSortUnits}
            </SelectItem>
          </SelectContent>
        </Select>
      </FormFieldFrame>
    </>
  );

  return (
    <AnalyticsFilters
      {...filters}
      id="analytics"
      drawer={drawer}
      variant={portal === "platform" ? "admin" : "vendorWorkspace"}
      fields={fields}
    />
  );
}
