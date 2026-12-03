export interface ShippingZoneOption {
  id: string;
  name: string;
}

export interface AdminShippingRateRecord extends Record<string, unknown> {
  id?: string | number;
  zoneId?: string;
  method?: string;
  minWeightGrams?: number;
  maxWeightGrams?: number;
  price?: number;
  estimatedDays?: number;
  freeShippingThreshold?: number | null;
  vendorId?: string | null;
  zoneName?: string;
  vendorName?: string;
}
