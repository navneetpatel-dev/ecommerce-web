"use client";

import { useWatch, type UseFormReturn } from "react-hook-form";
import {
  VendorRegisterSchema,
  VendorSignupSchema,
  type VendorRegisterInput,
} from "../../schemas/register/vendor.schema";
import { useVendorDocumentPreview } from "./useVendorDocumentPreview.hook";

export function useVendorRegisterForm(
  form: UseFormReturn<VendorRegisterInput>,
  isGuest = false,
) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = form;
  const values = useWatch({ control });
  const categoryIds = values.categoryIds ?? [];
  const preview = useVendorDocumentPreview(values.entityType!, categoryIds);
  const showNameWarning = Boolean(
    values.panHolderName?.trim() &&
    values.accountHolderName?.trim() &&
    values.panHolderName.trim().toLowerCase() !==
      values.accountHolderName.trim().toLowerCase(),
  );
  const schema = isGuest ? VendorSignupSchema : VendorRegisterSchema;
  const parsed = schema.safeParse(values);
  const canSubmit = parsed.success;
  const disableHint = parsed.success
    ? ""
    : (parsed.error.issues[0]?.message ?? "Complete the required fields");
  const toggleCategory = (id: string, checked: boolean) =>
    setValue(
      "categoryIds",
      checked
        ? [...new Set([...categoryIds, id])]
        : categoryIds.filter((value) => value !== id),
      { shouldDirty: true, shouldValidate: true },
    );

  const checklist = {
    accountComplete: isGuest
      ? Boolean(
          values.name?.trim() &&
          values.email?.trim() &&
          values.password &&
          values.confirmPassword === values.password,
        )
      : true,
    businessComplete: Boolean(values.businessName?.trim() && values.entityType),
    categoriesComplete: categoryIds.length > 0,
    bankComplete: Boolean(
      values.bankName?.trim() &&
      values.accountHolderName?.trim() &&
      values.accountNumber?.trim() &&
      values.ifscCode?.trim(),
    ),
  };

  return {
    register,
    handleSubmit,
    control,
    errors,
    hasEntityType: Boolean(values.entityType),
    categoryIds,
    toggleCategory,
    showNameWarning,
    canSubmit,
    disableHint,
    checklist,
    ...preview,
  };
}
