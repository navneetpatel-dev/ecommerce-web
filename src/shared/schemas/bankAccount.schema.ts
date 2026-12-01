import { z } from "zod";
const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;
export const bankAccountFields = {
  bankName: z.string().trim().min(1, "Bank name is required").max(120),
  accountHolderName: z
    .string()
    .trim()
    .min(1, "Account holder name is required")
    .max(120),
  accountNumber: z
    .string()
    .trim()
    .regex(/^\d{9,18}$/, "Account number must be 9 to 18 digits"),
  ifscCode: z
    .string()
    .trim()
    .transform((v) => v.toUpperCase())
    .refine((v) => IFSC_REGEX.test(v), "Enter a valid 11-character IFSC code"),
};
