import { accountEmail } from "@/shared/schemas/creationFields.schema";
import { newPassword } from "@/shared/schemas/creationFields.schema";
import { PINCODE_PATTERN } from "@/shared/constants/geo/pincode";
import { z } from "zod";
import { phoneField } from "@/shared/schemas/phone.schema";
export const AdminCreateUserFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required")
      .max(120, "Name must be at most 120 characters"),
    email: accountEmail,
    phone: phoneField,
    onboardingMode: z.enum(["INVITE", "PASSWORD"]),
    password: z.string().optional(),
    emailVerified: z.boolean(),
    mustChangePassword: z.boolean(),
    restoreIfDeleted: z.boolean(),
    addInitialAddress: z.boolean(),
    addressLine1: z.string().optional(),
    addressLine2: z.string().optional(),
    addressCity: z.string().optional(),
    addressState: z.string().optional(),
    addressPincode: z.string().optional(),
    emailMarketingConsent: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.onboardingMode === "PASSWORD") {
      if (!data.password || data.password.length < 8) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["password"],
          message: "Password must be at least 8 characters",
        });
      } else if (!newPassword.safeParse(data.password).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["password"],
          message: "Password must be at most 72 UTF-8 bytes",
        });
      }
    }
    if (data.addInitialAddress) {
      if (!data.addressLine1?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["addressLine1"],
          message: "Address line 1 is required",
        });
      } else if (data.addressLine1.trim().length > 255) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["addressLine1"],
          message: "Address line 1 must be at most 255 characters",
        });
      }
      if (data.addressLine2 && data.addressLine2.trim().length > 255) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["addressLine2"],
          message: "Address line 2 must be at most 255 characters",
        });
      }
      if (!data.addressCity?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["addressCity"],
          message: "City is required",
        });
      } else if (data.addressCity.trim().length > 100) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["addressCity"],
          message: "City must be at most 100 characters",
        });
      }
      if (!data.addressState?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["addressState"],
          message: "State is required",
        });
      } else if (data.addressState.trim().length > 100) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["addressState"],
          message: "State must be at most 100 characters",
        });
      }
      if (
        !data.addressPincode ||
        !PINCODE_PATTERN.test(data.addressPincode.trim())
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["addressPincode"],
          message: "Enter a valid 6-digit pincode",
        });
      }
    }
  });

export type AdminCreateUserFormValues = z.infer<
  typeof AdminCreateUserFormSchema
>;
