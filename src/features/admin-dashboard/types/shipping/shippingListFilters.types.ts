export type ShippingTab = "zones" | "rates" | "redelivery" | "rto";

export type ShippingFilterValues = Record<string, string>;

export interface ShippingFilterField {
  key: string;
  label: string;
  type?: "number" | "date" | "text";
  options?: readonly (readonly [value: string, label: string])[];
  step?: string;
  maxLength?: number;
  hint?: string;
}

export interface ZoneCoverageFilters {
  search?: string;
  sort?: string;
  id?: string;
  state?: string;
  pin?: string;
  coverage?: string;
}

export interface ShipmentQueueFilters {
  excludePendingCount?: string;
  sort?: string;
  search?: string;
  carrier?: string;
  vendorId?: string;
  status?: string;
  minAttempts?: string;
  from?: string;
  to?: string;
  window?: string;
  cod?: string;
}
