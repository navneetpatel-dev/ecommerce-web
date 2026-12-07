import { accountEmail } from "@/shared/schemas/creationFields.schema";
import { bankAccountFields } from "@/shared/schemas/bankAccount.schema";
import {
  newPassword,
  optionalGstin,
  optionalPincode,
} from "@/shared/schemas/creationFields.schema";
import { z } from "zod";
import { VENDOR_ENTITY_TYPE_VALUES } from "@/shared/constants/statuses";
import { phoneField } from "@/shared/schemas/phone.schema";

export const AdminCreateVendorFormSchema = z
  .object({
    ownerMode: z.enum(["NEW_USER", "EXISTING_USER"]),
    existingUserId: z.string().optional(),
    ownerName: z.string().optional(),
    ownerEmail: z.string().optional(),
    ownerPhone: z.string().optional(),
    onboardingMode: z.enum(["INVITE", "PASSWORD"]),
    ownerPassword: z.string().optional(),
    ownerEmailVerified: z.boolean(),
    ownerMustChangePassword: z.boolean(),
    businessName: z
      .string()
      .trim()
      .min(1, "Business name is required")
      .max(255, "Business name must be at most 255 characters"),
    entityType: z.enum(VENDOR_ENTITY_TYPE_VALUES),
    categoryIds: z
      .array(z.string().uuid())
      .min(1, "Select at least one category"),
    gstNumber: optionalGstin,
    state: z
      .string()
      .trim()
      .max(100, "State must be at most 100 characters")
      .optional(),
    addressLine1: z
      .string()
      .max(255, "Address must be at most 255 characters")
      .optional(),
    city: z.string().max(100, "City must be at most 100 characters").optional(),
    pincode: optionalPincode,
    description: z
      .string()
      .trim()
      .max(2000, "Description must be at most 2000 characters")
      .optional(),
    panHolderName: z
      .string()
      .trim()
      .max(120, "PAN holder name must be at most 120 characters")
      .optional(),
    ...bankAccountFields,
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
      if (
        Number.isNaN(rate) ||
        rate < 0 ||
        rate > 100 ||
        Math.abs(rate * 100 - Math.round(rate * 100)) > 1e-8
      ) {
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

    const phone = phoneField.safeParse(data.ownerPhone);
    if (!phone.success)
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["ownerPhone"],
        message: "Enter a valid phone number",
      });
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
    if (!data.ownerEmail || !accountEmail.safeParse(data.ownerEmail).success) {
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
      } else if (!newPassword.safeParse(data.ownerPassword).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["ownerPassword"],
          message: "Password must be at most 72 UTF-8 bytes",
        });
      }
    }
  });

export type AdminCreateVendorFormValues = z.infer<
  typeof AdminCreateVendorFormSchema
>;
export { toAdminCreateVendorPayload } from "./adminCreateVendor.payload";
