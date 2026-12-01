import { normalisePhoneNumber } from "@/shared/utils/validation/phoneNumber";
import type { AdminCreateVendorPayload } from "../../../api/analytics/admin.api";

import type { AdminCreateVendorFormValues } from "./adminCreateVendor.schema";

export function toAdminCreateVendorPayload(
  values: AdminCreateVendorFormValues,
): AdminCreateVendorPayload {
  const parsedCommission =
    values.commissionRate && values.commissionRate.trim() !== ""
      ? Number(values.commissionRate)
      : null;
  const phone = values.ownerPhone
    ? normalisePhoneNumber(values.ownerPhone)
    : null;

  return {
    ownerMode: values.ownerMode,
    ...(values.ownerMode === "EXISTING_USER"
      ? { existingUserId: values.existingUserId }
      : {
          owner: {
            name: values.ownerName!.trim(),
            email: values.ownerEmail!.trim(),
            phone: phone || null,
            onboardingMode: values.onboardingMode,
            ...(values.onboardingMode === "PASSWORD"
              ? {
                  password: values.ownerPassword,
                  emailVerified: values.ownerEmailVerified,
                  mustChangePassword: values.ownerMustChangePassword,
                }
              : {}),
          },
        }),
    businessName: values.businessName.trim(),
    entityType: values.entityType,
    categoryIds: values.categoryIds,
    gstNumber: values.gstNumber?.trim() || undefined,
    state: values.state?.trim() || undefined,
    addressLine1: values.addressLine1?.trim() || null,
    city: values.city?.trim() || null,
    pincode: values.pincode?.trim() || null,
    description: values.description?.trim() || undefined,
    panHolderName: values.panHolderName?.trim() || undefined,
    bankAccountHolderName: values.accountHolderName.trim(),
    bankDetails: {
      bankName: values.bankName.trim(),
      accountHolderName: values.accountHolderName.trim(),
      accountNumber: values.accountNumber.trim(),
      ifscCode: values.ifscCode.trim().toUpperCase(),
    },
    commissionRate: parsedCommission,
    codEnabled: values.codEnabled,
  };
}
