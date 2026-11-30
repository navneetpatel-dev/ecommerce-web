import { describe, expect, it } from "vitest";
import { AdminCreateVendorFormSchema } from "../../pages/vendors/AdminCreateVendorPage/adminCreateVendor.schema";
import { VENDOR_ENTITY_TYPE } from "@/shared/constants/statuses";

const BASE_STORE = {
  businessName: "Craft & Loom Studio",
  entityType: VENDOR_ENTITY_TYPE.SOLE_PROPRIETORSHIP,
  categoryIds: ["11111111-1111-4111-8111-111111111111"],
  bankName: "HDFC Bank",
  accountHolderName: "Aarav Mehta",
  accountNumber: "123456789012",
  ifscCode: "hdfc0001234",
  codEnabled: true,
};

describe("AdminCreateVendorFormSchema", () => {
  it("accepts NEW_USER in INVITE mode without password", () => {
    const res = AdminCreateVendorFormSchema.safeParse({
      ...BASE_STORE,
      ownerMode: "NEW_USER",
      ownerName: "Aarav Mehta",
      ownerEmail: "aarav@store.com",
      onboardingMode: "INVITE",
      ownerEmailVerified: false,
      ownerMustChangePassword: true,
    });
    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.ifscCode).toBe("HDFC0001234");
    }
  });

  it("requires ownerPassword when NEW_USER is in PASSWORD mode", () => {
    const res = AdminCreateVendorFormSchema.safeParse({
      ...BASE_STORE,
      ownerMode: "NEW_USER",
      ownerName: "Aarav Mehta",
      ownerEmail: "aarav@store.com",
      onboardingMode: "PASSWORD",
      ownerEmailVerified: true,
      ownerMustChangePassword: true,
    });
    expect(res.success).toBe(false);
  });

  it("requires existingUserId when ownerMode is EXISTING_USER", () => {
    const missing = AdminCreateVendorFormSchema.safeParse({
      ...BASE_STORE,
      ownerMode: "EXISTING_USER",
      onboardingMode: "INVITE",
      ownerEmailVerified: false,
      ownerMustChangePassword: true,
    });
    expect(missing.success).toBe(false);

    const valid = AdminCreateVendorFormSchema.safeParse({
      ...BASE_STORE,
      ownerMode: "EXISTING_USER",
      existingUserId: "22222222-2222-4222-8222-222222222222",
      onboardingMode: "INVITE",
      ownerEmailVerified: false,
      ownerMustChangePassword: true,
    });
    expect(valid.success).toBe(true);
  });
});
