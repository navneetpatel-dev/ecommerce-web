"use client";

import { setCreationValue } from "../../../utils/shared/setCreationValue";
import { useCallback, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AdminCreateVendorFormSchema,
  type AdminCreateVendorFormValues,
} from "./adminCreateVendor.schema";

import { ADMIN_CREATE_VENDOR_DEFAULTS } from "./adminCreateVendor.defaults";
import { useAdminVendorCreationOptions } from "./useAdminVendorCreationOptions.hook";

import { useAdminCreateVendorSubmission } from "./useAdminCreateVendorSubmission.hook";

export function useAdminCreateVendorPage(onClose: () => void) {
  const form = useForm<AdminCreateVendorFormValues>({
    resolver: zodResolver(AdminCreateVendorFormSchema),
    mode: "onTouched",
    defaultValues: ADMIN_CREATE_VENDOR_DEFAULTS,
  });

  const submission = useAdminCreateVendorSubmission(form);

  const ownerMode = useWatch({ control: form.control, name: "ownerMode" });
  const onboardingMode = useWatch({
    control: form.control,
    name: "onboardingMode",
  });
  const ownerEmailVerified = useWatch({
    control: form.control,
    name: "ownerEmailVerified",
  });
  const ownerMustChangePassword = useWatch({
    control: form.control,
    name: "ownerMustChangePassword",
  });
  const entityType = useWatch({ control: form.control, name: "entityType" });
  const selectedCategoryIds = useWatch({
    control: form.control,
    name: "categoryIds",
  });
  const panHolderName = useWatch({
    control: form.control,
    name: "panHolderName",
  });
  const accountHolderName = useWatch({
    control: form.control,
    name: "accountHolderName",
  });
  const codEnabled = useWatch({ control: form.control, name: "codEnabled" });

  const nameMismatch = useMemo(() => {
    const a = (panHolderName ?? "").trim().toLowerCase();
    const b = (accountHolderName ?? "").trim().toLowerCase();
    return Boolean(a && b && a !== b);
  }, [panHolderName, accountHolderName]);

  const options = useAdminVendorCreationOptions(
    entityType,
    selectedCategoryIds,
  );

  const selectNewUserMode = useCallback(
    () => setCreationValue(form, "ownerMode", "NEW_USER"),
    [form],
  );
  const selectExistingUserMode = useCallback(
    () => setCreationValue(form, "ownerMode", "EXISTING_USER"),
    [form],
  );
  const selectInviteMode = useCallback(
    () => setCreationValue(form, "onboardingMode", "INVITE"),
    [form],
  );
  const selectPasswordMode = useCallback(
    () => setCreationValue(form, "onboardingMode", "PASSWORD"),
    [form],
  );
  const handleOwnerEmailVerifiedChange = useCallback(
    (checked: boolean) => setCreationValue(form, "ownerEmailVerified", checked),
    [form],
  );
  const handleOwnerMustChangePasswordChange = useCallback(
    (checked: boolean) =>
      setCreationValue(form, "ownerMustChangePassword", checked),
    [form],
  );
  const handleCodEnabledChange = useCallback(
    (checked: boolean) => setCreationValue(form, "codEnabled", checked),
    [form],
  );
  const handleCancel = useCallback(() => {
    form.reset();
    onClose();
  }, [form, onClose]);

  const toggleCategory = useCallback(
    (categoryId: string, checked: boolean) => {
      const current = form.getValues("categoryIds");
      const next = checked
        ? Array.from(new Set([...current, categoryId]))
        : current.filter((id: string) => id !== categoryId);
      form.setValue("categoryIds", next, {
        shouldDirty: true,
        shouldValidate: true,
      });
    },
    [form],
  );

  return {
    form,
    ...options,
    ownerMode,
    onboardingMode,
    ownerEmailVerified,
    ownerMustChangePassword,
    selectedCategoryIds,
    codEnabled,
    nameMismatch,
    rootError: submission.rootError,
    operation: submission.operation,
    recoverCreated: submission.recoverCreated,
    submitting: form.formState.isSubmitting,
    selectNewUserMode,
    selectExistingUserMode,
    selectInviteMode,
    selectPasswordMode,
    handleOwnerEmailVerifiedChange,
    handleOwnerMustChangePasswordChange,
    handleCodEnabledChange,
    toggleCategory,
    handleCancel,
    onSubmit: submission.onSubmit,
    disabledReason: submission.disabledReason,
    confirmationDescription: submission.confirmationDescription,
  };
}
