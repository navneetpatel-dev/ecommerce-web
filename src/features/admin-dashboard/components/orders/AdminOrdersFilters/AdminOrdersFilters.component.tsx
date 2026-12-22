"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { LABELS } from "@/shared/constants/labels";
import { SearchableFilters } from "@/shared/components/filters/SearchableFilters.component";
import {
  OrderStatusOptionsList,
  ALL_STATUSES_VALUE,
} from "./OrderStatusOptionsList.component";
import { useAdminOrdersFiltersHandlers } from "../../../hooks/orders/useAdminOrdersFiltersHandlers.hook";
import { AdminSelectFilterField } from "../../shared/AdminSelectFilterField.component";
import { adminHeaderLayoutStyles as styles } from "../../../styles/shared/adminHeaderLayout.styles";

export type AdminOrdersFiltersProps = {
  idPrefix?: string;
  searchPlaceholder?: string;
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
  idPrefix = "admin-orders-filter",
  searchPlaceholder = LABELS.searchOrdersPlaceholder,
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

  const activeFilterCount =
    (status && status !== ALL_STATUSES_VALUE ? 1 : 0) +
    (paymentStatus ? 1 : 0) +
    (paymentMethod ? 1 : 0) +
    (createdFrom ? 1 : 0) +
    (createdTo ? 1 : 0);

  return (
    <div className={styles.pageStack}>
      <SearchableFilters
        id={`${idPrefix}-search`}
        search={search}
        placeholder={searchPlaceholder}
        title={LABELS.orderFiltersTitle}
        onSearchChange={onSearchChange}
        onClear={onClear}
        activeFilterCount={activeFilterCount}
      >
        <div className={styles.filterPanelStack}>
          <div className={styles.filterGridThree}>
            {onCreatedFromChange && onCreatedToChange ? (
              <DateRangeFields
                from={createdFrom}
                to={createdTo}
                onFromChange={onCreatedFromChange}
                onToChange={onCreatedToChange}
                fromId={`${idPrefix}-from`}
                toId={`${idPrefix}-to`}
                layout="inline"
              />
            ) : null}

            <FormFieldFrame
              label={LABELS.orderStatus}
              htmlFor={`${idPrefix}-status`}
            >
              <Select
                value={status || ALL_STATUSES_VALUE}
                onValueChange={handleStatusChange}
              >
                <SelectTrigger
                  id={`${idPrefix}-status`}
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
                id={`${idPrefix}-payment-status`}
                label="Payment Status"
                value={paymentStatus}
                allLabel="All Payment Statuses"
                options={PAYMENT_STATUS_OPTIONS}
                onChange={onPaymentStatusChange}
              />
            ) : null}

            {onPaymentMethodChange ? (
              <AdminSelectFilterField
                id={`${idPrefix}-payment-method`}
                label="Payment Method"
                value={paymentMethod}
                allLabel="All Methods"
                options={PAYMENT_METHOD_OPTIONS}
                onChange={onPaymentMethodChange}
              />
            ) : null}
          </div>
        </div>
      </SearchableFilters>
    </div>
  );
}
