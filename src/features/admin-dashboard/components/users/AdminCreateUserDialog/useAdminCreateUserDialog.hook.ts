"use client";
import { describeUserCreationFooter } from "./adminCreateUser.review";

import { setCreationValue } from "../../../utils/shared/setCreationValue";
import { useCallback, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  AdminCreateUserFormSchema,
  type AdminCreateUserFormValues,
} from "./adminCreateUser.schema";
import { useAdminCreateUserSubmission } from "./useAdminCreateUserSubmission.hook";
export type { AdminCreateUserFormValues } from "./adminCreateUser.schema";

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

  const submission = useAdminCreateUserSubmission(
    form,
    onOpenChange,
    onCreated,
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

  const { reset: resetSubmission } = submission;
  const handleCancel = useCallback(() => {
    form.reset();
    resetSubmission();
    onOpenChange(false);
  }, [form, onOpenChange, resetSubmission]);

  useEffect(() => {
    if (!open) form.reset();
  }, [open, form]);

  const handleSelectInvite = useCallback(
    () => setCreationValue(form, "onboardingMode", "INVITE"),
    [form],
  );
  const handleSelectPassword = useCallback(
    () => setCreationValue(form, "onboardingMode", "PASSWORD"),
    [form],
  );
  const handleEmailVerifiedChange = useCallback(
    (checked: boolean) => setCreationValue(form, "emailVerified", checked),
    [form],
  );
  const handleMustChangePasswordChange = useCallback(
    (checked: boolean) => setCreationValue(form, "mustChangePassword", checked),
    [form],
  );
  const handleRestoreChange = useCallback(
    (checked: boolean) => setCreationValue(form, "restoreIfDeleted", checked),
    [form],
  );
  const handleAddInitialAddressChange = useCallback(
    (checked: boolean) => setCreationValue(form, "addInitialAddress", checked),
    [form],
  );
  const handleMarketingChange = useCallback(
    (checked: boolean) =>
      setCreationValue(form, "emailMarketingConsent", checked),
    [form],
  );

  return {
    form,
    onboardingMode,
    isPasswordMode: onboardingMode === "PASSWORD",
    footerNote: describeUserCreationFooter(onboardingMode, restoreIfDeleted),
    submitLabel: restoreIfDeleted ? "Restore & Onboard User" : "Create User",
    emailVerified,
    mustChangePassword,
    restoreIfDeleted,
    addInitialAddress,
    emailMarketingConsent,
    deletedAccountPrompt: submission.deletedAccountPrompt,
    rootError: submission.rootError,
    operation: submission.operation,
    recoverCreated: submission.recoverCreated,
    submitting: form.formState.isSubmitting,
    handleCancel,
    handleSelectInvite,
    handleSelectPassword,
    handleEmailVerifiedChange,
    handleMustChangePasswordChange,
    handleRestoreChange,
    handleAddInitialAddressChange,
    handleMarketingChange,
    onSubmit: submission.onSubmit,
    disabledReason: submission.disabledReason,
    confirmationDescription: submission.confirmationDescription,
    confirmationTitle: restoreIfDeleted ? "Restore user?" : "Create user?",
  };
}
