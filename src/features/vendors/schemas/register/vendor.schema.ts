import { bankAccountFields } from "@/shared/schemas/bankAccount.schema";
import {
  newPassword,
  optionalGstin,
} from "@/shared/schemas/creationFields.schema";
import { z } from "zod";
import { VENDOR_ENTITY_TYPE_VALUES } from "@/shared/constants/statuses";
import { LABELS } from "@/shared/constants/labels";

export const VendorRegisterSchema = z.object({
  businessName: z.string().trim().min(1, LABELS.businessName).max(255),
  ...bankAccountFields,
  entityType: z.enum(VENDOR_ENTITY_TYPE_VALUES, {
    message: "Select a business entity type",
  }),
  categoryIds: z
    .array(z.string().uuid())
    .min(1, "Select at least one category"),
  gstNumber: optionalGstin,
  description: z.string().optional(),
  panHolderName: z.string().optional(),
  bankAccountHolderName: z.string().optional(),
  name: z.string().optional(),
  email: z.string().optional(),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
});

export const VendorSignupSchema = VendorRegisterSchema.extend({
  name: z.string().trim().min(1, LABELS.nameRequired).max(120),
  email: z
    .string()
    .trim()
    .min(1, LABELS.emailRequired)
    .max(255)
    .email(LABELS.invalidEmail),
  password: newPassword,
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type VendorRegisterInput = z.infer<typeof VendorRegisterSchema>;
export type VendorSignupInput = z.infer<typeof VendorSignupSchema>;
