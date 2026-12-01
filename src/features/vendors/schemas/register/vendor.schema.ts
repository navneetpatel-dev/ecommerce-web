import { bankAccountFields } from "@/shared/schemas/bankAccount.schema";
import { optionalGstin } from "@/shared/schemas/creationFields.schema";
import { z } from "zod";
import { VENDOR_ENTITY_TYPE_VALUES } from "@/shared/constants/statuses";
import { LABELS } from "@/shared/constants/labels";

export const VendorRegisterSchema = z.object({
  businessName: z.string().trim().min(1, LABELS.businessName).max(255),
  ...bankAccountFields,
  entityType: z.enum(VENDOR_ENTITY_TYPE_VALUES),
  categoryIds: z.array(z.string().uuid()).min(1),
  gstNumber: optionalGstin,
  description: z.string().optional(),
  panHolderName: z.string().optional(),
  bankAccountHolderName: z.string().optional(),
});

export type VendorRegisterInput = z.infer<typeof VendorRegisterSchema>;
