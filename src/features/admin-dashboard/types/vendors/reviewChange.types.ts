/** One pricing figure a vendor changed on a listing since it was approved. */
export interface ReviewChange {
  field:
    | "PRICE"
    | "MRP"
    | "CATEGORY"
    | "HSN"
    | "COD"
    | "VARIANT_PRICE"
    | "NEW_OPTION";
  /** The option concerned, for an option's price and a new option. */
  sku: string | null;
  before: string | number | boolean | null;
  after: string | number | boolean | null;
  /** For a category change: the GST rate on the listing's price in each. */
  beforeGstPercent?: number;
  afterGstPercent?: number;
}
