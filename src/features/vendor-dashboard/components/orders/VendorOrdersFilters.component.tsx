"use client";

import {
  AdminOrdersFilters,
  type AdminOrdersFiltersProps,
} from "@/features/admin-dashboard";

export function VendorOrdersFilters(props: AdminOrdersFiltersProps) {
  return (
    <AdminOrdersFilters
      {...props}
      idPrefix="vendor-orders-filter"
      searchPlaceholder="Search by order ID, item name, SKU, tracking..."
    />
  );
}
