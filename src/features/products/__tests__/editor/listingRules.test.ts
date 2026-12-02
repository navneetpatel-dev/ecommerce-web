import { describe, expect, it } from "vitest";
import { keepsLastItem } from "../../utils/product-editor/listingRules";
import { ProductListingFormSchema } from "../../schemas/listing-form/listingFormSchema";

describe("the last variant or image of a listing", () => {
  it("stays while the listing is on sale or awaiting approval", () => {
    expect(keepsLastItem("LIVE", 1)).toBe(true);
    expect(keepsLastItem("PENDING_APPROVAL", 1)).toBe(true);
  });

  it("can go from a draft, or when another remains", () => {
    expect(keepsLastItem("DRAFT", 1)).toBe(false);
    expect(keepsLastItem("LIVE", 2)).toBe(false);
  });
});

describe("the HSN code on a listing", () => {
  const hsn = (value: string) =>
    ProductListingFormSchema.shape.hsnCode.safeParse(value).success;

  it("is 4, 6 or 8 digits, or blank", () => {
    for (const value of ["", "7323", " 732393 ", "73239390"]) {
      expect(hsn(value), value).toBe(true);
    }
  });

  it("is never text", () => {
    for (const value of ["ask me", "<b>12</b> n/a", "12345", "123456789"]) {
      expect(hsn(value), value).toBe(false);
    }
  });
});

describe("stored money precision", () => {
  it("accepts whole paise and rejects values that the database would round", () => {
    for (const field of ["price", "compareAtPrice"] as const) {
      const schema = ProductListingFormSchema.shape[field];
      for (const value of ["1", "12.34", "10000000"])
        expect(schema.safeParse(value).success, value).toBe(true);
      for (const value of ["0.001", "0.99", "1.001"])
        expect(schema.safeParse(value).success, value).toBe(false);
    }
  });
});
