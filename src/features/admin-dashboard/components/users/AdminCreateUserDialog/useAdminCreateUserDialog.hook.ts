"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { ApiError } from "@/shared/types/apiError.types";
import { phoneField } from "@/shared/schemas/phone.schema";
import { normalisePhoneNumber } from "@/shared/utils/validation/phoneNumber";
import { useApiFormErrors } from "@/shared/hooks/forms/useApiFormErrors.hook";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminUsersApi } from "../../../api/users/users.api.hook";
import { adminUserKeys } from "../../../api/users/users.queries";

const AdminCreateUserFormSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(120),
    email: z.string().trim().email("Enter a valid email address"),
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
      } else if (data.password.length > 128) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["password"],
          message: "Password must be at most 128 characters",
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
      if (!data.addressPincode || !/^\d{6}$/.test(data.addressPincode.trim())) {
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

interface UseAdminCreateUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

export function useAdminCreateUserDialog({
  open,
  onOpenChange,
  onCreated,
}: UseAdminCreateUserDialogProps) {
  const qc = useQueryClient();
  const form = useForm<AdminCreateUserFormValues>({
    resolver: zodResolver(AdminCreateUserFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      onboardingMode: "INVITE",
      password: "",
      emailVerified: false,
      mustChangePassword: true,
      restoreIfDeleted: false,
      addInitialAddress: false,
      addressLine1: "",
      addressLine2: "",
      addressCity: "",
      addressState: "",
      addressPincode: "",
      emailMarketingConsent: false,
    },
  });

  const [submitError, setSubmitError] = useState<unknown>(null);
  const [deletedAccountPrompt, setDeletedAccountPrompt] = useState(false);
  const { formLevelError } = useApiFormErrors(
    form,
    submitError,
    "Could not create user",
  );

  const onboardingMode = useWatch({
    control: form.control,
    name: "onboardingMode",
  });
  const emailVerified = useWatch({
    control: form.control,
    name: "emailVerified",
  });
  const mustChangePassword = useWatch({
    control: form.control,
    name: "mustChangePassword",
  });
  const restoreIfDeleted = useWatch({
    control: form.control,
    name: "restoreIfDeleted",
  });
  const addInitialAddress = useWatch({
    control: form.control,
    name: "addInitialAddress",
  });
  const emailMarketingConsent = useWatch({
    control: form.control,
    name: "emailMarketingConsent",
  });

  const handleCancel = useCallback(() => {
    form.reset();
    setSubmitError(null);
    setDeletedAccountPrompt(false);
    onOpenChange(false);
  }, [form, onOpenChange]);

  useEffect(() => {
    if (!open) form.reset();
  }, [open, form]);

  const handleSelectInvite = useCallback(
    () => form.setValue("onboardingMode", "INVITE", { shouldValidate: true }),
    [form],
  );
  const handleSelectPassword = useCallback(
    () => form.setValue("onboardingMode", "PASSWORD", { shouldValidate: true }),
    [form],
  );
  const handleEmailVerifiedChange = useCallback(
    (checked: boolean) => form.setValue("emailVerified", checked),
    [form],
  );
  const handleMustChangePasswordChange = useCallback(
    (checked: boolean) => form.setValue("mustChangePassword", checked),
    [form],
  );
  const handleRestoreChange = useCallback(
    (checked: boolean) => form.setValue("restoreIfDeleted", checked),
    [form],
  );
  const handleAddInitialAddressChange = useCallback(
    (checked: boolean) => form.setValue("addInitialAddress", checked),
    [form],
  );
  const handleMarketingChange = useCallback(
    (checked: boolean) => form.setValue("emailMarketingConsent", checked),
    [form],
  );

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const phone = values.phone ? normalisePhoneNumber(values.phone) : null;
      await adminUsersApi.create({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: phone || null,
        onboardingMode: values.onboardingMode,
        ...(values.onboardingMode === "PASSWORD"
          ? {
              password: values.password,
              emailVerified: values.emailVerified,
              mustChangePassword: values.mustChangePassword,
            }
          : {}),
        restoreIfDeleted: values.restoreIfDeleted,
        ...(values.addInitialAddress
          ? {
              initialAddress: {
                line1: values.addressLine1!.trim(),
                line2: values.addressLine2?.trim() || null,
                city: values.addressCity!.trim(),
                state: values.addressState!.trim(),
                pincode: values.addressPincode!.trim(),
              },
            }
          : {}),
        emailMarketingConsent: values.emailMarketingConsent,
      });

      notifySuccess(
        values.restoreIfDeleted
          ? "Deleted account restored and onboarded"
          : values.onboardingMode === "INVITE"
            ? "User created and setup invite email sent"
            : "User created successfully",
      );
      void qc.invalidateQueries({ queryKey: adminUserKeys.all });
      setDeletedAccountPrompt(false);
      onOpenChange(false);
      onCreated();
    } catch (err) {
      if (err instanceof ApiError && err.code === "DELETED_ACCOUNT_EXISTS") {
        setDeletedAccountPrompt(true);
      }
      setSubmitError(err);
    }
  });

  return {
    form,
    onboardingMode,
    emailVerified,
    mustChangePassword,
    restoreIfDeleted,
    addInitialAddress,
    emailMarketingConsent,
    deletedAccountPrompt,
    rootError: formLevelError,
    submitting: form.formState.isSubmitting,
    handleCancel,
    handleSelectInvite,
    handleSelectPassword,
    handleEmailVerifiedChange,
    handleMustChangePasswordChange,
    handleRestoreChange,
    handleAddInitialAddressChange,
    handleMarketingChange,
    onSubmit,
  };
}
