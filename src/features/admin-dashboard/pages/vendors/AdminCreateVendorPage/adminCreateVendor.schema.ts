import { z } from "zod";
import { VENDOR_ENTITY_TYPE_VALUES } from "@/shared/constants/statuses";
import { phoneField } from "@/shared/schemas/phone.schema";

const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;

export const AdminCreateVendorFormSchema = z
  .object({
    ownerMode: z.enum(["NEW_USER", "EXISTING_USER"]),
    existingUserId: z.string().optional(),
    ownerName: z.string().optional(),
    ownerEmail: z.string().optional(),
    ownerPhone: phoneField,
    onboardingMode: z.enum(["INVITE", "PASSWORD"]),
    ownerPassword: z.string().optional(),
    ownerEmailVerified: z.boolean(),
    ownerMustChangePassword: z.boolean(),
    businessName: z.string().trim().min(1, "Business name is required"),
    entityType: z.enum(VENDOR_ENTITY_TYPE_VALUES),
    categoryIds: z
      .array(z.string().uuid())
      .min(1, "Select at least one category"),
    gstNumber: z.string().optional(),
    state: z.string().optional(),
    addressLine1: z
      .string()
      .max(255, "Address must be at most 255 characters")
      .optional(),
    city: z.string().max(100, "City must be at most 100 characters").optional(),
    pincode: z
      .string()
      .max(12, "Pincode must be at most 12 characters")
      .optional(),
    description: z.string().optional(),
    panHolderName: z.string().optional(),
    bankName: z.string().trim().min(1, "Bank name is required"),
    accountHolderName: z
      .string()
      .trim()
      .min(1, "Account holder name is required"),
    accountNumber: z
      .string()
      .trim()
      .regex(/^\d{9,18}$/, "Account number must be 9 to 18 digits"),
    ifscCode: z
      .string()
      .trim()
      .transform((v) => v.toUpperCase())
      .refine(
        (v) => IFSC_REGEX.test(v),
        "Enter a valid 11-character IFSC code",
      ),
    commissionRate: z.string().optional(),
    codEnabled: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (
      data.state &&
      data.state.trim().length > 0 &&
      data.state.trim().length < 2
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["state"],
        message: "State must be at least 2 characters",
      });
    }
    if (data.commissionRate && data.commissionRate.trim() !== "") {
      const rate = Number(data.commissionRate);
      if (Number.isNaN(rate) || rate < 0 || rate > 100) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["commissionRate"],
          message: "Commission rate must be between 0 and 100",
        });
      }
    }

    if (data.ownerMode === "EXISTING_USER") {
      if (!data.existingUserId) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["existingUserId"],
          message: "Select an existing customer account",
        });
      }
      return;
    }

    if (!data.ownerName || !data.ownerName.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["ownerName"],
        message: "Owner name is required",
      });
    } else if (data.ownerName.trim().length > 120) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["ownerName"],
        message: "Owner name must be at most 120 characters",
      });
    }
    if (
      !data.ownerEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.ownerEmail.trim())
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["ownerEmail"],
        message: "Valid owner email is required",
      });
    }
    if (data.onboardingMode === "PASSWORD") {
      if (!data.ownerPassword || data.ownerPassword.length < 8) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["ownerPassword"],
          message: "Password must be at least 8 characters",
        });
      } else if (data.ownerPassword.length > 128) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["ownerPassword"],
          message: "Password must be at most 128 characters",
        });
      }
    }
  });

import { normalisePhoneNumber } from "@/shared/utils/validation/phoneNumber";
import type { AdminCreateVendorPayload } from "../../../api/analytics/admin.api";

export type AdminCreateVendorFormValues = z.infer<
  typeof AdminCreateVendorFormSchema
>;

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
