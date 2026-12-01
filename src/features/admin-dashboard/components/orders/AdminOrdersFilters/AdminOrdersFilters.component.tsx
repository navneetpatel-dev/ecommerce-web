"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { dateRangeToolbarStyles } from "@/shared/styles/forms/dateRangeToolbar.styles";
import { LABELS } from "@/shared/constants/labels";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import {
  OrderStatusOptionsList,
  ALL_STATUSES_VALUE,
} from "./OrderStatusOptionsList.component";
import { useAdminOrdersFiltersHandlers } from "../../../hooks/orders/useAdminOrdersFiltersHandlers.hook";
import { AdminSelectFilterField } from "../../shared/AdminSelectFilterField.component";
import { adminHeaderLayoutStyles as styles } from "../../../styles/shared/adminHeaderLayout.styles";

export type AdminOrdersFiltersProps = {
  search: string;
  status: string;
  paymentStatus?: string;
  paymentMethod?: string;
  createdFrom?: string;
  createdTo?: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onPaymentStatusChange?: (value: string) => void;
  onPaymentMethodChange?: (value: string) => void;
  onCreatedFromChange?: (value: string) => void;
  onCreatedToChange?: (value: string) => void;
  onClear: () => void;
};

const PAYMENT_STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "PAID", label: "Paid" },
  { value: "FAILED", label: "Failed" },
  { value: "REFUNDED", label: "Refunded" },
] as const;

const PAYMENT_METHOD_OPTIONS = [
  { value: "RAZORPAY", label: "Razorpay" },
  { value: "COD", label: "Cash on Delivery" },
  { value: "WALLET", label: "Wallet" },
] as const;

export function AdminOrdersFilters({
  search,
  status,
  paymentStatus = "",
  paymentMethod = "",
  createdFrom = "",
  createdTo = "",
  onSearchChange,
  onStatusChange,
  onPaymentStatusChange,
  onPaymentMethodChange,
  onCreatedFromChange,
  onCreatedToChange,
  onClear,
}: AdminOrdersFiltersProps) {
  const { handleStatusChange } = useAdminOrdersFiltersHandlers({
    onSearchChange,
    onStatusChange,
  });
  const responsive = useResponsiveTableFilters({
    onSearchChange,
    onClear,
  });

  const activeFilterCount =
    (status && status !== ALL_STATUSES_VALUE ? 1 : 0) +
    (paymentStatus ? 1 : 0) +
    (paymentMethod ? 1 : 0) +
    (createdFrom ? 1 : 0) +
    (createdTo ? 1 : 0);

  const searchBar = (
    <ResponsiveSearchBar
      id="admin-orders-filter-search"
      value={search}
      placeholder={LABELS.searchOrdersPlaceholder}
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className={styles.pageStack}>
      <ResponsiveFiltersPanel
        title={LABELS.orderFiltersTitle}
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={onClear}
        searchBar={searchBar}
      >
        <div className={styles.filterPanelStack}>
          <div className={styles.filterGridThree}>
            <FormFieldFrame
              label={LABELS.orderStatus}
              htmlFor="admin-orders-filter-status"
            >
              <Select
                value={status || ALL_STATUSES_VALUE}
                onValueChange={handleStatusChange}
              >
                <SelectTrigger
                  id="admin-orders-filter-status"
                  className={styles.filterSelectTrigger}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <OrderStatusOptionsList />
                </SelectContent>
              </Select>
            </FormFieldFrame>

            {onPaymentStatusChange ? (
              <AdminSelectFilterField
                id="admin-orders-filter-payment-status"
                label="Payment Status"
                value={paymentStatus}
                allLabel="All Payment Statuses"
                options={PAYMENT_STATUS_OPTIONS}
                onChange={onPaymentStatusChange}
              />
            ) : null}

            {onPaymentMethodChange ? (
              <AdminSelectFilterField
                id="admin-orders-filter-payment-method"
                label="Payment Method"
                value={paymentMethod}
                allLabel="All Methods"
                options={PAYMENT_METHOD_OPTIONS}
                onChange={onPaymentMethodChange}
              />
            ) : null}
          </div>

          {onCreatedFromChange && onCreatedToChange ? (
            <DateRangeFields
              from={createdFrom}
              to={createdTo}
              onFromChange={onCreatedFromChange}
              onToChange={onCreatedToChange}
              fromId="admin-orders-filter-from"
              toId="admin-orders-filter-to"
              className={dateRangeToolbarStyles.dateFields}
            />
          ) : null}
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
