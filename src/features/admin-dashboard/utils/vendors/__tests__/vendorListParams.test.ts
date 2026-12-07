import { describe, expect, it } from "vitest";
import { vendorListParams } from "../vendorListParams";

const empty = {
  status: "",
  entityType: "",
  kycVerified: "",
  codEnabled: "",
  payoutFrequency: "",
  createdFrom: "",
  createdTo: "",
};

describe("vendorListParams", () => {
  it("leaves out everything that is empty", () => {
    expect(
      Object.values(vendorListParams(empty, "", "")).every(
        (value) => value === undefined,
      ),
    ).toBe(true);
  });

  it("sends the filters that are set, so the list and the CSV export match", () => {
    const params = vendorListParams(
      { ...empty, status: "SUSPENDED", kycVerified: "true" },
      "acme",
      "Karnataka",
    );
    expect(params).toMatchObject({
      search: "acme",
      status: "SUSPENDED",
      kycVerified: "true",
      state: "Karnataka",
    });
  });
});
