import { describe, expect, it } from "vitest";
import {
  detailLayoutTitle,
  planRecordDetailLayout,
  resolveDetailLayout,
} from "../planRecordDetailLayout";
import { buildRecordDetailFields } from "../recordDetails";
import { projectViewRecord } from "../viewDetailFields";

describe("record-specific detail layouts", () => {
  it("places zero-cost shipping in the summary and weight limits in their own section", () => {
    const layout = resolveDetailLayout("shippingRate")!;
    const record = {
      method: "Standard",
      price: 0,
      estimatedDays: 3,
      minWeightGrams: 0,
      maxWeightGrams: 500,
      vendorName: "Seller",
    };
    const plan = planRecordDetailLayout(
      layout,
      buildRecordDetailFields(record),
    );

    expect(detailLayoutTitle(layout, record)).toBe("Standard");
    expect(plan.summary.map(({ key, value }) => [key, value])).toEqual([
      ["price", 0],
      ["estimatedDays", 3],
    ]);
    expect(plan.sections.map(({ title }) => title)).toEqual([
      "Applies to",
      "Parcel weight",
    ]);
    expect(plan.remaining.map(({ key }) => key)).not.toContain("price");
  });

  it("does not use presentation fields to grant access to restricted values", () => {
    const result = projectViewRecord(
      {
        recipientEmail: "fixture@example.invalid",
        shippingAddress: { name: "Fixture" },
        purchasedAt: "2026-12-03",
        password: "fixture",
      },
      [],
      false,
      ["recipientEmail", "shippingAddress", "purchasedAt", "password"],
    );
    expect(result).toEqual({ purchasedAt: "2026-12-03" });
  });
});
