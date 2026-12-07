import { z } from "zod";
import { LABELS } from "@/shared/constants/labels";
import {
  CouponObjectSchema,
  refineCouponValueAndDates,
} from "./couponShape.schema";

export const BulkCouponSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, LABELS.couponBatchNameRequired)
    .max(120, "Batch name must be at most 120 characters"),
  count: z
    .number({ message: LABELS.couponBulkCountInvalid })
    .int()
    .min(1, LABELS.couponBulkCountInvalid)
    .max(500, LABELS.couponBulkCountInvalid),
  prefix: z
    .string()
    .trim()
    .max(8, "Prefix must be at most 8 characters")
    .regex(/^[A-Za-z0-9-]*$/, LABELS.couponPrefixFormat)
    .optional(),
  template: CouponObjectSchema.omit({ code: true }).superRefine(
    refineCouponValueAndDates,
  ),
});

export type BulkCouponFormInput = z.infer<typeof BulkCouponSchema>;
