import { newPassword } from "@/shared/schemas/creationFields.schema";
import { z } from "zod";
import { LABELS } from "@/shared/constants/labels";
import { phoneField } from "@/shared/schemas/phone.schema";

export const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, LABELS.emailRequired)
    .max(255, "Email address must be at most 255 characters")
    .email(LABELS.invalidEmail),
  password: z
    .string()
    .min(1, LABELS.passwordRequired)
    .max(128, "Password must be at most 128 characters"),
});

export const RegisterSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, LABELS.emailRequired)
      .max(255, "Email address must be at most 255 characters")
      .email(LABELS.invalidEmail),
    password: newPassword,
    confirmPassword: z.string().min(1, "Please confirm your password"),
    name: z
      .string()
      .trim()
      .min(1, LABELS.nameRequired)
      .max(120, "Name must be at most 120 characters"),
    phone: phoneField,
    acceptTerms: z
      .boolean()
      .refine((value) => value, LABELS.agreeToTermsRequired),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const ForgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, LABELS.emailRequired)
    .max(255, "Email address must be at most 255 characters")
    .email(LABELS.invalidEmail),
});

export const ResetPasswordSchema = z
  .object({
    token: z.string(),
    newPassword,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const ChangePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required")
      .max(128, "Password must be at most 128 characters"),
    newPassword,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const VerifyEmailSchema = z.object({
  token: z
    .string()
    .trim()
    .min(1, "Verification token is required")
    .max(512, "Verification token is invalid"),
});

export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>;
export type VerifyEmailInput = z.infer<typeof VerifyEmailSchema>;
